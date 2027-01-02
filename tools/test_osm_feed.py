"""Network recovery tests, without contacting Geofabrik."""

import os
import ssl
import subprocess
import tempfile
import unittest
from io import BytesIO
from pathlib import Path
from unittest.mock import call, patch
from urllib.error import HTTPError, URLError

import osm_feed as feed


class Network(unittest.TestCase):
    def setUp(self):
        self.sleep = self.enterContext(patch.object(feed.time, "sleep"))
        self.which = self.enterContext(
            patch.object(feed.shutil, "which", return_value="curl")
        )
        self.open = self.enterContext(patch.object(feed, "urlopen"))
        self.curl = self.enterContext(patch.object(feed.subprocess, "run"))
        self.open.side_effect = URLError(OSError(101, "Network is unreachable"))
        self.curl.return_value = subprocess.CompletedProcess([], 0, b"data200", b"")

    def test_ipv4_after_unreachable(self):
        self.assertEqual(feed.fetch("state.txt"), b"data")
        self.sleep.assert_called_once_with(5)
        args = self.curl.call_args.args[0]
        self.assertIn("--ipv4", args)
        self.assertNotIn("--insecure", args)
        self.assertEqual(args[-1], feed.FEED + "state.txt")

    def test_bounded_outage(self):
        self.curl.return_value = subprocess.CompletedProcess(
            [], 7, b"", b"Cannot connect"
        )
        with tempfile.TemporaryDirectory() as folder:
            summary = Path(folder) / "summary"
            with (
                patch.dict(os.environ, GITHUB_STEP_SUMMARY=str(summary)),
                self.assertRaises(feed.Unavailable),
            ):
                feed.fetch("000/005/017.osc.gz")
            self.assertIn("nomor urutan tetap", summary.read_text(encoding="utf8"))
        self.assertEqual(self.sleep.call_args_list, [call(5), call(15), call(45), call(120)])
        self.assertEqual((self.open.call_count, self.curl.call_count), (3, 2))

    def test_transient_http(self):
        for code in (429, 503):
            self.open.side_effect = HTTPError(feed.FEED, code, "temporary", {}, None)
            self.assertEqual(feed.fetch("state.txt"), b"data")

    def test_retry_after_is_bounded(self):
        self.open.side_effect = HTTPError(feed.FEED, 429, "wait", {"Retry-After": "3600"}, None)
        self.assertEqual(feed.fetch("state.txt"), b"data")
        self.sleep.assert_called_once_with(300)

    def test_permanent_failure(self):
        for error in (
            HTTPError(feed.FEED, 404, "missing", {}, None),
            URLError(ssl.SSLCertVerificationError()),
        ):
            self.open.side_effect = error
            with self.assertRaises(type(error)):
                feed.fetch("state.txt")
        self.sleep.assert_not_called()
        self.curl.assert_not_called()

    def test_ipv4_permanent_error(self):
        self.curl.return_value = subprocess.CompletedProcess(
            [], 0, b"not found404", b""
        )
        with self.assertRaisesRegex(RuntimeError, "404"):
            feed.fetch("state.txt")
        self.assertEqual(self.curl.call_count, 1)

    def test_truncated_and_no_curl(self):
        self.which.return_value = None
        short, valid = BytesIO(b"ab"), BytesIO(b"abc")
        short.headers = valid.headers = {"Content-Length": "3"}
        self.open.side_effect = [short, valid]
        self.assertEqual(feed.fetch("state.txt"), b"abc")
        self.curl.assert_not_called()

    def test_bad_state(self):
        with self.assertRaises(ValueError):
            feed.state(b"timestamp=2027-01-01T00:00:00Z\nsequenceNumber=-1")


if __name__ == "__main__":
    unittest.main()
