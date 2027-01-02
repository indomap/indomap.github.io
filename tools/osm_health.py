"""Write sync lag and recent workflow outcomes even when a daily step failed."""
import base64
import json
import os
import subprocess
from pathlib import Path
from osm_feed import state


def report(result, cursor, latest, runs, pending):
    lag = latest - cursor if latest is not None else None
    lines = [
        "## Kesehatan OSM Indonesia",
        "",
        "| Job | Urutan main | Geofabrik | Tertinggal | PR bot terbuka |",
        "| --- | ---: | ---: | ---: | ---: |",
        f"| {result} | {cursor} | {latest if latest is not None else '—'} | "
        f"{lag if lag is not None else '—'} | {len(pending) if pending is not None else '—'} |",
        "",
    ]
    for pr in pending or []:
        lines.append(f"- [PR #{pr['number']}]({pr['html_url']}) · {pr['created_at'][:10]}")
    if lag is not None and lag > 1:
        lines.append("Jalankan sync berurutan setelah meninjau PR yang tertunda.")
    if runs:
        lines.extend(["", "| Waktu UTC | Hasil sebelumnya |", "| --- | --- |"])
        for row in runs:
            lines.append(f"| [{row['created_at'][:16]}]({row['html_url']}) | {row['conclusion']} |")
    return "\n".join(lines) + "\n"


def main():
    env = os.environ
    repo = "repos/" + env["GITHUB_REPOSITORY"]
    def api(path):
        return json.loads(subprocess.check_output(["gh", "api", repo + path], timeout=25))

    runs = pending = latest = None
    # Use the remote cursor after merge, never the proposed local working tree.
    cursor = json.loads(subprocess.check_output(
        ["git", "show", env["GITHUB_SHA"] + ":src/osm-history.json"]
    ))
    feed = Path(env["RUNNER_TEMP"]) / "osm-state.txt"
    if feed.exists():
        try:
            latest, _ = state(feed.read_bytes())
        except (ValueError, KeyError):
            pass
    try:
        cursor = json.loads(base64.b64decode(api("/contents/src/osm-history.json?ref=main")["content"]))
        runs = api("/actions/workflows/osm-daily.yml/runs?status=completed&per_page=7")["workflow_runs"]
        pending = [pr for pr in api("/pulls?state=open&base=main&per_page=100")
                   if pr["user"]["login"] == "github-actions[bot]"
                   and pr["head"]["ref"].startswith(("osm/sync-", "osm/rollback-"))]
    except (subprocess.SubprocessError, ValueError, KeyError):
        print("::warning::Laporan GitHub tidak lengkap. Urutan memakai data terakhir yang tersedia.")
    md = report(env["RESULT"], cursor[0]["sequence"] if cursor else 0, latest, runs, pending)
    folder = Path("raw/osm-daily")
    folder.mkdir(parents=True, exist_ok=True)
    (folder / "health.md").write_text(md, encoding="utf8")
    with open(env["GITHUB_STEP_SUMMARY"], "a", encoding="utf8") as stream:
        stream.write(md)


if __name__ == "__main__":
    main()
