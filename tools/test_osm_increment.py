import tempfile
import unittest
from pathlib import Path

from osm_increment import (
    KX,
    KY,
    X,
    Y,
    bounds,
    changes,
    issue_ids,
    pack,
    plan,
    read,
    tile,
)


def osm(coords, tags, number=1):
    nodes = "".join(
        f'<node id="{i}" lon="{x / KX + X}" lat="{y / KY + Y}"/>'
        for i, (x, y) in enumerate(coords)
    )
    refs = "".join(f'<nd ref="{i}"/>' for i in range(len(coords)))
    return f'<osmChange><create>{nodes}<way id="{number}">{refs}{tags}</way></create></osmChange>'.encode()


class Increment(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root = Path(folder.name)
        self.city = self.root / "maluku/tanimbar"
        (self.city / "map/tiles").mkdir(parents=True)
        (self.city / "layers").mkdir()
        self.key = tile(2706649, -185728)
        self.layer = self.city / "layers/metro-maluku.bin.gz"
        self.rows = []
        self.path = self.add_tile(*self.key)
        self.review = set()

    def add_tile(self, i, j):
        name = f"maluku{i}-{j}"
        box = bounds(i, j)
        x, y = round((box[0] + box[2]) / 2), round((box[1] + box[3]) / 2)
        path = self.city / f"map/tiles/{name}.bin.gz"
        path.write_bytes(
            pack({"x": x, "y": y, "bounds": box, "roads": [], "count": 0}, b"", True)
        )
        self.rows.append(
            [len(self.rows), {"id": name, "bounds": box, "count": 0, "roads": 0}]
        )
        self.layer.write_bytes(pack({"tiles": self.rows}, b"grid"))
        return path

    def run_plan(self, doc):
        return plan(changes([doc], self.review), self.review, self.root)

    def test_building_is_idempotent(self):
        poly = [
            (2706640, -185728),
            (2706650, -185728),
            (2706650, -185738),
            (2706640, -185738),
            (2706640, -185728),
        ]
        doc = osm(poly, '<tag k="building" v="yes"/>')
        out, report = self.run_plan(doc)
        self.assertEqual(set(out), {self.path, self.layer})
        self.assertEqual(read(self.path)[0]["count"], 0)
        self.assertIn("Sesudah", report[0][3])
        for path, data in out.items():
            path.write_bytes(data)
        self.assertEqual(len(read(self.path)[1]), 12)
        self.assertEqual(read(self.layer)[0]["tiles"][0][1]["count"], 1)
        self.assertEqual(read(self.layer)[1], b"grid")
        self.assertEqual(self.run_plan(doc)[0], {})
        self.assertFalse(self.review)

    def test_road_crosses_shared_boundary(self):
        i, j = self.key
        other = self.add_tile(i + 1, j)
        edge = bounds(i, j)[2]
        doc = osm(
            [(edge - 70, -185728), (edge + 90, -185728)],
            '<tag k="highway" v="residential"/>',
        )
        out, _ = self.run_plan(doc)
        for path, data in out.items():
            path.write_bytes(data)
        self.assertEqual(
            read(self.path)[0]["roads"][0][1][-2:], read(other)[0]["roads"][0][1][:2]
        )
        self.assertEqual([e["roads"] for _, e in read(self.layer)[0]["tiles"]], [1, 1])
        self.assertEqual(self.run_plan(doc)[0], {})

    def test_missing_neighbour_withholds_whole_road(self):
        edge = bounds(*self.key)[2]
        doc = osm(
            [(edge - 70, -185728), (edge + 90, -185728)],
            '<tag k="highway" v="residential"/>',
        )
        self.assertEqual(self.run_plan(doc)[0], {})
        self.assertTrue(self.review)

    def test_ambiguous_ownership_does_not_write(self):
        copy = self.city / "map/tiles/east" / self.path.name
        copy.parent.mkdir()
        copy.write_bytes(self.path.read_bytes())
        doc = osm(
            [(2706640, -185728), (2706650, -185728)],
            '<tag k="highway" v="residential"/>',
        )
        self.assertEqual(self.run_plan(doc)[0], {})
        self.assertTrue(self.review)

    def test_deletion_and_missing_refs_require_review(self):
        doc = b'<osmChange><delete><way id="4"/></delete><create><way id="5"><nd ref="26"/></way></create></osmChange>'
        self.assertEqual(self.run_plan(doc)[0], {})
        self.assertEqual(len(self.review), 2)

    def test_issue_body_only_accepts_explicit_numbers(self):
        self.assertEqual(issue_ids("title\nOSM changesets: 1, 2\r\n"), ["1", "2"])
        for invalid in ["9", "OSM changesets: 1; echo", "OSM changesets: ../local.osc"]:
            with self.assertRaises(ValueError):
                issue_ids(invalid)


if __name__ == "__main__":
    unittest.main()
