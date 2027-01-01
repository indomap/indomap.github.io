import hashlib
import io
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import raw_data as data


class RawData(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root = Path(folder.name)
        self.row = {
            "kind": "osm",
            "path": "demo.osm.pbf",
            "version": "v1",
            "url": "https://example.org/test",
            "regions": ["java"],
            "bytes": 3,
            "sha256": hashlib.sha256(b"abc").hexdigest(),
        }

    def test_manifest_and_provinces(self):
        manifest = json.loads((data.ROOT / "raw-manifest.json").read_bytes())
        rows = data.select(manifest, "all", None)
        provinces = [p for group in manifest["regions"].values() for p in group]
        self.assertCountEqual(
            provinces,
            [
                p.name
                for p in (data.ROOT / "regions").iterdir()
                if (p / "province.json").exists()
            ],
        )
        self.assertEqual({row["kind"] for row in rows}, set(data.KINDS))
        for p in provinces:
            self.assertEqual(len(data.select(manifest, p, ["osm"])), 1)
        self.assertEqual(
            data.select(manifest, "east-java", ["osm"])[0]["path"], "java.osm.pbf"
        )
        with self.assertRaises(ValueError):
            data.select(manifest, "unknown", None)

    def test_elevation_buckets(self):
        manifest = json.loads((data.ROOT / "raw-manifest.json").read_bytes())
        for row in data.select(manifest, "all", ["dem"]):
            resolution = 90 if "_COG_30_" in row["path"] else 30
            self.assertIn(f"copernicus-dem-{resolution}m.", row["url"])
            self.assertTrue(row["version"].startswith(f"GLO-{resolution}-"))

    def test_bad_paths(self):
        for name in ("../x", "/x", "a/../x", "cache/x", "a\\b", "C:/a"):
            with self.assertRaises(ValueError):
                data.select(
                    {
                        "schema": 1,
                        "regions": {"java": []},
                        "files": [{**self.row, "path": name}],
                    },
                    "all",
                    None,
                )

    def test_restore_and_repeat(self):
        with patch.object(data, "urlopen", return_value=io.BytesIO(b"abc")) as request:
            self.assertEqual(data.restore(self.root, self.row, "plan"), "download")
            request.assert_not_called()
            for action in ("fetch", "fetch", "verify"):
                data.restore(self.root, self.row, action)
            path = self.root / self.row["path"]
            self.assertTrue(path.samefile(self.root / "sources" / path.name))
            path.unlink()
            self.assertEqual(data.restore(self.root, self.row, "fetch"), "restored")
            self.assertEqual(path.read_bytes(), b"abc")
            request.assert_called_once()

    def test_download_rejected(self):
        for content in (b"ab", b"bad", b"abcd"):
            with (
                patch.object(data, "urlopen", return_value=io.BytesIO(content)),
                self.assertRaises(ValueError),
            ):
                data.restore(self.root, self.row, "fetch")
            self.assertFalse((self.root / self.row["path"]).exists())
            self.assertFalse((self.root / "sources" / self.row["path"]).exists())
            self.assertFalse(list(self.root.rglob("*.part")))

    def test_existing_edit_never_overwritten(self):
        path = self.root / self.row["path"]
        path.write_bytes(b"abc")
        data.restore(self.root, self.row, "organize")
        path.unlink()
        path.write_bytes(b"bad")
        with self.assertRaises(ValueError):
            data.restore(self.root, self.row, "fetch")
        self.assertEqual(path.read_bytes(), b"bad")
        self.assertEqual((self.root / "sources" / path.name).read_bytes(), b"abc")

    def test_classify_known_files_only(self):
        for name in ("before-test.png", "test.pkl", "unknown.txt"):
            (self.root / name).write_bytes(b"abc")
        data.organize_local(self.root)
        data.organize_local(self.root)
        for group, name in [("experiments", "before-test.png"), ("cache", "test.pkl")]:
            self.assertTrue(
                (self.root / group / "local" / name).samefile(self.root / name)
            )
        self.assertEqual(len(list(self.root.rglob("unknown.txt"))), 1)


if __name__ == "__main__":
    unittest.main()
