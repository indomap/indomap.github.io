import json
import os
import unittest
import tempfile
from contextlib import chdir
from pathlib import Path
from unittest.mock import patch

import osm_publish as bot
from osm_health import report


class Publish(unittest.TestCase):
    def setUp(self):
        self.enterContext(patch.dict(os.environ, GITHUB_SHA="base", MODE="sync",
                                     SEQUENCE="123", SAFE="true", GITHUB_REPOSITORY="test/map"))
        self.enterContext(patch.object(bot, "note"))
        self.compare = bot.identical
        self.enterContext(patch.object(bot, "identical", return_value=True))
        self.pr = dict(headRefName="osm/sync-123", number=10, url="url", headRefOid="head",
                       baseRefName="main", baseRefOid="base", state="OPEN", isDraft=False,
                       isCrossRepository=False, author={"login": "app/github-actions"},
                       reviewDecision="", reviews=[], reviewRequests=[])
        self.main = "base"
        self.calls = []

    def command(self, *args):
        self.calls.append(args)
        if args[:3] == ("gh", "pr", "list"):
            return json.dumps([self.pr])
        if args[:3] == ("gh", "pr", "view"):
            return json.dumps(self.pr)
        if args[:2] == ("git", "rev-parse"):
            return "head"
        if "PUT" in args:
            return "true"
        if args[:2] == ("gh", "api"):
            return self.main
        return ""

    def attempt(self):
        with patch.object(bot, "run", self.command):
            bot.publish()
        self.assertFalse(any("push" in cmd or "create" in cmd for cmd in self.calls))
        return any("PUT" in cmd for cmd in self.calls)

    def test_resume(self):
        self.assertTrue(self.attempt())
        self.assertEqual(self.calls[-1], ("gh", "workflow", "run", "pages.yml", "--ref", "main"))

    def test_main_advanced(self):
        self.main = "changed"
        self.assertFalse(self.attempt())

    def test_manual_review(self):
        for change in [dict(isDraft=True), dict(headRefOid="changed"), dict(baseRefOid="changed"),
                       dict(reviews=[{}]), dict(reviewRequests=[{}]), dict(reviewDecision="CHANGES_REQUESTED"),
                       dict(headRefName="osm/rollback-123")]:
            with self.subTest(change=change), patch.dict(self.pr, change):
                self.assertFalse(self.attempt())

    def test_changed_data(self):
        bot.identical.return_value = False
        self.assertFalse(self.attempt())

    def test_new_pr(self):
        for mode, safe, draft in [("sync", "true", False), ("sync", "false", True),
                                  ("rollback", "true", True)]:
            with self.subTest(mode=mode, safe=safe), tempfile.TemporaryDirectory() as tmp, chdir(tmp), patch.dict(
                os.environ, MODE=mode, SAFE=safe, GITHUB_SERVER_URL="https://github.com",
                GITHUB_RUN_ID="11", GITHUB_RUN_ATTEMPT="1"
            ):
                Path("raw/osm-daily").mkdir(parents=True)
                self.calls.clear()

                def new(*args):
                    if args[:3] == ("gh", "pr", "list"):
                        return "[]"
                    if args[:3] == ("gh", "pr", "create"):
                        self.assertEqual("--draft" in args, draft)
                        return "https://github.com/test/map/pull/10"
                    return self.command(*args)

                with patch.object(bot, "run", new):
                    bot.publish()
                self.assertTrue(any("[skip ci]" in cmd for cmd in self.calls))
                self.assertEqual(any("PUT" in cmd for cmd in self.calls), not draft)

    def test_retry_compares_real_git_trees(self):
        with tempfile.TemporaryDirectory() as tmp, chdir(tmp):
            bot.run("git", "init", "-q")
            bot.run("git", "config", "user.name", "test")
            bot.run("git", "config", "user.email", "test@example.org")
            bot.run("git", "commit", "--allow-empty", "-qm", "base")
            base = bot.run("git", "rev-parse", "HEAD")
            Path("src").mkdir()
            history = Path(bot.HISTORY)
            history.write_text('[{"run":"11","sequence":123}]')
            Path("tile").write_text("a")
            bot.run("git", "add", ".")
            bot.run("git", "commit", "-qm", "pending")
            head = bot.run("git", "rev-parse", "HEAD")
            history.write_text('[{"run":"12","sequence":123}]')
            bot.run("git", "add", ".")
            self.assertTrue(self.compare(head, base))
            history.write_text('[{"run":"12","sequence":124}]')
            self.assertFalse(self.compare(head, base))
            history.write_text('[{"run":"12","sequence":123}]')
            Path("tile").write_text("b")
            bot.run("git", "add", ".")
            self.assertFalse(self.compare(head, base))

    def test_only_generated_data_is_eligible(self):
        valid = {"regions/province/city/map/tiles/42.bin.gz", bot.HISTORY}
        bot.validate_paths(valid, valid)
        for path in ["regions/city/code.js", "regions/unlisted.bin.gz", "tools/code.bin.gz"]:
            with self.assertRaises(ValueError):
                bot.validate_paths([path], valid if "unlisted" in path else {path})

    def test_dashboard(self):
        self.assertIn("| failure | 12 | 15 | 3 | 0 |", report("failure", 12, 15, [], []))
        self.assertIn("| success | 12 | — | — | — |", report("success", 12, None, None, None))


if __name__ == "__main__":
    unittest.main()
