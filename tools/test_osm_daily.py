import gzip
import json
import subprocess
import tempfile
import unittest
import xml.etree.ElementTree as ET
from contextlib import chdir
from pathlib import Path
from unittest.mock import patch

import osm_daily as daily
import shapely as sh
import test_osm_increment as fixture

X, Y = 2706640, -185728
POLY = [(X, Y), (X + 10, Y), (X + 10, Y - 10), (X, Y - 10), (X, Y)]
BUILDING = '<tag k="building" v="yes"/>'


def doc(coords=POLY, tags=BUILDING, number=1):
    xml = ET.fromstring(fixture.osm(coords, tags, number))
    for el in xml[0]:
        el.set("version", "1")
    return xml


class Daily(unittest.TestCase):
    def setUp(self):
        f = self.f = fixture.Increment()
        f.setUp()
        self.addCleanup(f.doCleanups)
        (f.city / "city.json").write_text('{"name":"Tanimbar"}')
        self.ledger = {}
        self.protected = sh.STRtree([])

    def apply(self, xml):
        result = daily.process(xml, self.ledger, self.protected, self.f.root)
        for path, data in result[0].items():
            path.write_bytes(data)
        return result

    def test_repeat_move_and_delete(self):
        out, stats, cities, held, accepted = self.apply(doc())
        self.assertEqual(
            (stats, cities, held, accepted),
            ({"buildings": 1, "tiles": 1}, ["Tanimbar"], {}, ["w1"]),
        )
        self.assertFalse(self.apply(doc())[0])
        move = doc([(X, Y), (X + 15, Y)], "")
        move[0].tag = "modify"
        move[0][:] = [move[0][1]]
        move[0][0].set("version", "2")
        self.assertEqual(self.apply(move)[1]["modified"], 1)
        self.assertNotEqual(self.f.path.read_bytes(), out[self.f.path])
        delete = ET.fromstring(
            '<osmChange><delete><way id="1" version="2"/></delete></osmChange>'
        )
        self.assertEqual(self.apply(delete)[1]["deleted"], 1)
        self.assertEqual(fixture.read(self.f.path)[1], b"")
        self.assertEqual(self.ledger, {})
        self.assertIn("w1", self.apply(delete)[3])

    def test_protection_and_drift(self):
        self.protected = sh.STRtree([sh.Point(X + 5, Y - 5)])
        self.assertEqual(self.apply(doc())[3]["w1"], "protected model")
        self.assertFalse(self.ledger)
        self.protected = sh.STRtree([])
        initial = self.f.path.read_bytes()
        layer = self.f.layer.read_bytes()
        self.apply(doc())
        self.f.path.write_bytes(initial)
        self.f.layer.write_bytes(layer)
        delete = ET.fromstring(
            '<osmChange><delete><way id="1" version="2"/></delete></osmChange>'
        )
        self.assertEqual(self.apply(delete)[3]["w1"], "source geometry drift")
        self.assertIn("w1", self.ledger)

    def test_overlap_and_old_objects(self):
        self.apply(doc())
        other = doc(number=2)
        self.assertIn("overlapping", self.apply(other)[3]["w2"])
        other[0].tag = "modify"
        self.assertEqual(self.apply(other)[3]["w2"], "unindexed modification")

    def test_rejected_move_freezes_old_geometry(self):
        self.apply(doc())
        for dx, reason in [
            (200, "large displacement"),
            (2, "previous unresolved change"),
        ]:
            moved = doc([(x + dx, y) for x, y in POLY])
            moved[0].tag = "modify"
            for el in moved[0]:
                el.set("version", "2")
            result = self.apply(moved)
            self.assertEqual(result[3]["w1"], reason)
            self.assertFalse(result[0])

    def test_rail_corridor(self):
        meta, body = fixture.read(self.f.path)
        meta["roads"] = [[7, [X, Y + 5, X + 30, Y + 5]]]
        self.f.path.write_bytes(fixture.pack(meta, body, True))
        self.assertEqual(self.apply(doc())[3]["w1"], "major transport corridor")

    def test_road_label(self):
        result = self.apply(
            doc(
                POLY[:2],
                '<tag k="highway" v="residential"/><tag k="name" v="Jalan Uji"/>',
            )
        )
        self.assertEqual(result[4], ["w1"])
        meta = fixture.read(self.f.path)[0]
        self.assertEqual(meta["places"][0][0], "Jalan Uji")
        self.assertEqual(len(meta["roads"]), 1)

    def test_national_road_count_and_deletion(self):
        national = self.f.root / "java.bin.gz"
        national.write_bytes(
            fixture.pack(
                {"regions": [{"id": "maluku", "count": 1, "roads": 4}]}, b"grid"
            )
        )
        road = doc(POLY[:2], '<tag k="highway" v="residential"/>')
        delete = ET.fromstring(
            '<osmChange><delete><way id="1" version="2"/></delete></osmChange>'
        )
        for xml, expected in [(road, 5), (delete, 4)]:
            outputs, *_ = daily.process(
                xml, self.ledger, self.protected, self.f.root, national=national
            )
            for path, data in outputs.items():
                path.write_bytes(data)
            self.assertEqual(fixture.read(national)[0]["regions"][0]["roads"], expected)

    def test_missing_neighbour_is_atomic(self):
        right = fixture.bounds(*self.f.key)[2]
        result = self.apply(
            doc(
                [(right - 25, Y), (right + 25, Y)], '<tag k="highway" v="residential"/>'
            )
        )
        self.assertFalse(result[0])
        self.assertIn("w1", result[3])
        self.assertFalse(self.ledger)

    def test_water(self):
        self.assertEqual(
            self.apply(doc(tags='<tag k="natural" v="water"/>'))[1]["water"], 1
        )
        self.assertEqual(len(fixture.read(self.f.path)[0]["water"]), 1)

    def test_facility(self):
        xml = doc()
        node = xml[0][0]
        xml[0][:] = [node]
        ET.SubElement(node, "tag", k="amenity", v="clinic")
        ET.SubElement(node, "tag", k="name", v="Klinik Uji")
        self.assertEqual(self.apply(xml)[1]["places"], 1)
        self.assertEqual(fixture.read(self.f.path)[0]["places"][0][3], "health")

    def test_cursor_and_cache(self):
        feed = gzip.compress(ET.tostring(doc()))

        def fetch(name):
            if name.endswith(".gz"):
                return feed
            n = 9 if name == "state.txt" else 7
            return f"sequenceNumber={n}\ntimestamp=2026-12-31T00:00:00Z".encode()

        with (
            patch.object(daily, "CACHE", self.f.root),
            patch.object(daily, "fetch", side_effect=fetch) as get,
        ):
            self.assertIsNone(daily.next_diff(9))
            self.assertEqual(daily.next_diff(6)[0], 7)
            self.assertEqual(daily.next_diff(6)[2], feed)
            self.assertEqual(
                sum(call.args[0].endswith(".gz") for call in get.call_args_list), 1
            )
            with self.assertRaises(ValueError):
                daily.next_diff(7)
            with self.assertRaises(ValueError):
                daily.next_diff(10)
        with self.assertRaises(ValueError):
            daily.parse(gzip.compress(b"<osm/>"))

    def test_preflight_and_corrupt_cache(self):
        state = self.f.root / "state.txt"
        state.write_bytes(b"sequenceNumber=7\ntimestamp=2027-01-01T00:00:00Z")
        path = self.f.root / "7.osc.gz"
        path.write_bytes(b"truncated")
        data = gzip.compress(ET.tostring(doc()))
        with (
            patch.object(daily, "CACHE", self.f.root),
            patch.object(daily, "fetch", side_effect=[state.read_bytes(), data]) as get,
        ):
            self.assertEqual(daily.next_diff(6, state)[2], data)
            self.assertEqual(get.call_count, 2)
            self.assertEqual(path.read_bytes(), data)

    def test_unavailable_feed_does_not_publish(self):
        from osm_feed import Unavailable

        with (
            chdir(self.f.root),
            patch.dict(daily.os.environ, GITHUB_OUTPUT="step.txt"),
            patch.object(daily, "fetch", side_effect=Unavailable("offline")),
        ):
            daily.HISTORY.parent.mkdir()
            daily.HISTORY.write_bytes(b'[{"sequence":7}]')
            daily.STATE.parent.mkdir()
            snapshot = daily.encode_state(7, {}, [])
            daily.STATE.write_bytes(snapshot)
            with self.assertRaises(Unavailable):
                daily.run(apply=True)
            self.assertEqual(daily.STATE.read_bytes(), snapshot)
            self.assertEqual(daily.HISTORY.read_bytes(), b'[{"sequence":7}]')
            self.assertFalse(Path("step.txt").exists())

    def test_preview_apply_repeat(self):
        feed = (7, "2026-12-31T21:24:20Z", gzip.compress(ET.tostring(doc())))
        with (
            chdir(self.f.root),
            patch.object(daily, "protected_areas", return_value=self.protected),
            patch.object(
                daily, "next_diff", side_effect=[feed, feed, None]
            ) as next_diff,
            patch.dict(daily.os.environ, GITHUB_OUTPUT="step.txt", GITHUB_RUN_ID="42"),
        ):
            Path("regions").mkdir()
            Path("maluku").rename("regions/maluku")
            daily.NATIONAL.parent.mkdir()
            daily.NATIONAL.write_bytes(
                fixture.pack(
                    {
                        "regions": [
                            {
                                "id": "maluku",
                                "count": 14,
                                "roads": 9,
                                "landPacked": ["abc"],
                            }
                        ]
                    },
                    b"grid",
                )
            )
            daily.HISTORY.parent.mkdir()
            daily.HISTORY.write_bytes(b"[]")
            daily.run()
            self.assertEqual(fixture.read(daily.NATIONAL)[0]["regions"][0]["count"], 14)
            self.assertFalse(daily.STATE.exists())
            self.assertFalse(Path("step.txt").exists())
            self.assertEqual(daily.HISTORY.read_bytes(), b"[]")
            preview = (daily.OUT / "index.html").read_text(encoding="utf8")
            self.assertIn("Sebelum", preview)
            self.assertIn("Sesudah", preview)
            self.assertIn("Cari kota atau petak", preview)
            self.assertIn("bentuk baru", preview)
            daily.run(apply=True)
            self.assertEqual(
                fixture.read(daily.NATIONAL),
                (
                    {
                        "regions": [
                            {
                                "id": "maluku",
                                "count": 15,
                                "roads": 9,
                                "landPacked": ["abc"],
                            }
                        ]
                    },
                    b"grid",
                ),
            )
            self.assertIn(
                "data/java.bin.gz",
                json.loads(gzip.decompress(daily.STATE.read_bytes()))["paths"],
            )
            self.assertEqual(Path("step.txt").read_text(), "sequence=7\nauto=true\n")
            history = json.loads(daily.HISTORY.read_bytes())
            self.assertEqual(history[0]["run"], "42")
            self.assertEqual(history[0]["buildings"], 1)
            scene = history[0]["comparison"][0]
            self.assertFalse(scene[3])
            self.assertEqual(scene[4][0][0], "blocks")
            self.assertEqual(json.loads(daily.history_bytes(history)), history)
            saved = daily.STATE.read_bytes()
            daily.run(apply=True)
            next_diff.assert_called_with(7, None)
            self.assertEqual(saved, daily.STATE.read_bytes())
            self.assertFalse((daily.OUT / "index.html").exists())
            self.assertEqual(json.loads(daily.HISTORY.read_bytes()), history)

    def test_gates(self):
        self.assertTrue(daily.automatic(False, {"tiles": 1}, ["w1"]))
        for undo, stats, ids in [
            (True, {"tiles": 1}, []),
            (False, {"tiles": 201}, []),
            (False, {"tiles": 1, "deleted": 1}, []),
            (False, {"tiles": 2}, range(501)),
        ]:
            self.assertFalse(daily.automatic(undo, stats, ids))

    def test_rollback_preserves_cursor_and_refuses_later_edit(self):
        def git(*args):
            subprocess.run(
                [
                    "git",
                    "-c",
                    "user.name=Test",
                    "-c",
                    "user.email=test@example.org",
                    "-c",
                    "commit.gpgsign=false",
                    *args,
                ],
                check=True,
            )

        with (
            tempfile.TemporaryDirectory() as folder,
            chdir(folder),
            patch.dict(daily.os.environ, OSM_REV=""),
        ):
            git("init", "-q")
            path = Path("regions/tile.bin.gz")
            path.parent.mkdir()
            path.write_bytes(b"before")
            daily.NATIONAL.parent.mkdir()
            daily.NATIONAL.write_bytes(b"old index")
            git("add", ".")
            git("commit", "-qm", "initial")
            path.write_bytes(b"after")
            daily.NATIONAL.write_bytes(b"new index")
            daily.STATE.parent.mkdir()
            daily.STATE.write_bytes(
                daily.encode_state(7, {"w1": {}}, [path, daily.NATIONAL])
            )
            saved = json.loads(gzip.decompress(daily.STATE.read_bytes()))
            git("add", ".")
            git("commit", "-qm", "daily")
            restored = daily.rollback(saved)
            self.assertEqual(restored[path], b"before")
            self.assertEqual(restored[daily.NATIONAL], b"old index")
            self.assertEqual(
                json.loads(gzip.decompress(restored[daily.STATE])),
                {"sequence": 7, "objects": {}, "paths": []},
            )
            path.write_bytes(b"hand edited")
            with self.assertRaises(ValueError):
                daily.rollback(saved)


if __name__ == "__main__":
    unittest.main()
