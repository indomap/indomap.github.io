"""Publish only validated daily batches. Never replace an existing PR branch."""
import json
import os
import re
import subprocess
from pathlib import Path

BRANCH = re.compile(r"osm/(sync|rollback)-(\d+)(?:-\d+-\d+)?")
HISTORY = "src/osm-history.json"
BOT_LOGINS = {"app/github-actions", "github-actions[bot]"}


def run(*args):
    return subprocess.check_output(args, text=True, encoding="utf8").strip()


def note(message):
    print(message)
    with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf8") as stream:
        print(message, file=stream)


def eligible(pr, branch, base):
    return (
        pr["headRefName"] == branch
        and pr["baseRefName"] == "main"
        and pr["baseRefOid"] == base
        and pr["state"] == "OPEN"
        and not pr["isDraft"]
        and not pr["isCrossRepository"]
        and pr["author"]["login"] in BOT_LOGINS
        and not pr["reviewDecision"]
        and not pr["reviews"]
        and not pr["reviewRequests"]
    )


def identical(head, base):
    # A retry has a different Actions run number. All other content must match.
    if run("git", "show", "-s", "--format=%P", head) != base:
        return False
    if run("git", "diff", "--cached", "--name-only", head, "--", ".", ":!" + HISTORY):
        return False
    prior = json.loads(run("git", "show", head + ":" + HISTORY))
    current = json.loads(Path(HISTORY).read_bytes())
    prior[0]["run"] = current[0]["run"]
    return prior == current


def validate_paths(changes, outputs):
    for path in changes:
        known = path in {HISTORY, "data/java.bin.gz", "osm/daily.json.gz"}
        regional = path.startswith("regions/") and path.endswith(".bin.gz")
        if path not in outputs or not (known or regional):
            raise ValueError("Unexpected staged file: " + path)


def publish():
    env = os.environ
    base, mode, sequence = env["GITHUB_SHA"], env["MODE"], env["SEQUENCE"]
    repo = "repos/" + env["GITHUB_REPOSITORY"]
    branch = f"osm/{mode}-{sequence}"
    if mode not in {"sync", "rollback"} or not sequence.isascii() or not sequence.isdecimal():
        raise ValueError("Unexpected daily branch")
    safe = mode == "sync" and env["SAFE"] == "true"
    changed = run("git", "diff", "--cached", "--name-only", "--no-renames", "-z", base)
    if changed:
        review = json.loads(Path("raw/osm-daily/review.json").read_bytes())
        validate_paths(changed.rstrip("\0").split("\0"), set(review["files"]))
    run("gh", "auth", "setup-git")
    # Only daily bot branches in this repository can block the queue.
    pending = json.loads(run("gh", "pr", "list", "--base", "main", "--state", "open",
                             "--limit", "100", "--json", "author,headRefName,isCrossRepository,url,number"))
    pending = [p for p in pending if not p["isCrossRepository"]
               and p["author"]["login"] in BOT_LOGINS and BRANCH.fullmatch(p["headRefName"])]
    if pending:
        for pr in pending:
            note("PR OSM terbuka: " + pr["url"])
        selected = pending[0]
        match = BRANCH.fullmatch(selected["headRefName"])
        if len(pending) != 1 or not safe or match.groups() != (mode, sequence):
            note("Tinjau PR yang tertunda sebelum melanjutkan sinkronisasi.")
            return
        branch = selected["headRefName"]
        number = str(selected["number"])
        run("git", "fetch", "--depth=2", "origin", "refs/heads/" + branch)
        head = run("git", "rev-parse", "FETCH_HEAD")
        if not identical(head, base):
            note("Isi atau basis PR telah berubah. Perlu tinjauan manual.")
            return
    else:
        run("git", "config", "user.name", "github-actions[bot]")
        run("git", "config", "user.email", "41898282+github-actions[bot]@users.noreply.github.com")
        run("git", "switch", "-c", branch)
        run("git", "commit", "-m", f"OSM Indonesia {mode} {sequence}", "-m", "[skip ci]")
        head = run("git", "rev-parse", "HEAD")
        if run("git", "ls-remote", "--heads", "origin", "refs/heads/" + branch):
            branch += "-" + env["GITHUB_RUN_ID"] + "-" + env["GITHUB_RUN_ATTEMPT"]
        run("git", "push", "origin", "HEAD:refs/heads/" + branch)
        summary = Path("raw/osm-daily/summary.md")
        with summary.open("a", encoding="utf8") as stream:
            print(f"\n[Laporan dan pratinjau]({env['GITHUB_SERVER_URL']}/{env['GITHUB_REPOSITORY']}/actions/runs/{env['GITHUB_RUN_ID']})", file=stream)
        url = run("gh", "pr", "create", "--base", "main", "--head", branch,
                  "--title", f"OSM Indonesia · {mode} {sequence}", "--body-file", str(summary),
                  *([] if safe else ["--draft"]))
        note(url)
        if not safe:
            return
        number = url.rsplit("/", 1)[-1]

    fields = "headRefName,headRefOid,baseRefName,baseRefOid,isDraft,state,isCrossRepository,author,reviewDecision,reviews,reviewRequests"
    current = json.loads(run("gh", "pr", "view", number, "--json", fields))
    if not eligible(current, branch, base) or current["headRefOid"] != head:
        note("PR berubah atau menunggu tinjauan. Merge otomatis dihentikan.")
        return
    if run("gh", "api", repo + "/commits/main", "--jq", ".sha") != base:
        note("Main berubah selama validasi. Perlu tinjauan manual.")
        return
    merged = run("gh", "api", "--method", "PUT", repo + "/pulls/" + number + "/merge",
                 "-f", "sha=" + head, "-f", "merge_method=merge", "--jq", ".merged")
    if merged != "true":
        raise RuntimeError("GitHub did not merge the validated PR")
    note("Merge berhasil. Memulai publikasi Pages.")
    run("gh", "workflow", "run", "pages.yml", "--ref", "main")


if __name__ == "__main__":
    publish()
