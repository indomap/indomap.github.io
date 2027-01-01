"""Plan, restore and organize INDOMAP sources without replacing legacy files."""

import argparse
import json
import os
import re
import tempfile
from pathlib import Path
from urllib.request import Request, urlopen

from raw_manifest import digest

ROOT = Path(__file__).resolve().parents[1]
KINDS = ("osm", "boundaries", "dem", "cover", "gtfs")


def select(manifest, region, kinds):
    if manifest["schema"] != 1:
        raise ValueError("Unknown manifest schema")
    groups = manifest["regions"]
    group = next((k for k, v in groups.items() if region in v), region)
    if group != "all" and group not in groups:
        raise ValueError(f"Unknown region: {region}")
    selected = []
    seen = set()
    for row in manifest["files"]:
        name = row["path"]
        if (
            not re.fullmatch(r"[A-Za-z0-9_./-]+", name)
            or name.startswith("/")
            or any(
                piece in ("", ".", "..") or piece.endswith(".")
                for piece in name.split("/")
            )
            or name.split("/")[0] in ("sources", "experiments", "cache")
            or name.lower() in seen
        ):
            raise ValueError(f"Unsafe or duplicate path: {name}")
        seen.add(name.lower())
        if (
            row["kind"] not in KINDS
            or not row["version"]
            or not row["url"].startswith("https://")
            or not re.fullmatch("[a-f0-9]{64}", row["sha256"])
            or row["bytes"] <= 0
            or not row["regions"]
            or not set(row["regions"]) <= groups.keys()
        ):
            raise ValueError(f"Invalid source: {name}")
        if (group == "all" or group in row["regions"]) and (
            not kinds or row["kind"] in kinds
        ):
            selected.append(row)
    if not selected:
        raise ValueError("No matching datasets")
    return selected


def location(root, name):
    path = root / name
    if path.resolve() != root.resolve() / name:
        raise ValueError(f"Unexpected redirect: {path}")
    return path


def verify(path, row):
    if path.stat().st_size != row["bytes"] or digest(path) != row["sha256"]:
        raise ValueError(f"Size or SHA-256 mismatch: {path}")


def link(source, target):
    target.parent.mkdir(parents=True, exist_ok=True)
    # Atomic no-clobber operation, including concurrent runs.
    try:
        os.link(source, target)
    except FileExistsError:
        if not source.samefile(target):
            raise


def download(root, target, row):
    staging = location(root, "cache/downloads")
    staging.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=staging) as folder:
        temp = Path(folder) / "download.part"
        req = Request(row["url"], headers={"User-Agent": "INDOMAP raw data restore"})
        with urlopen(req, timeout=90) as response, temp.open("xb") as out:
            while chunk := response.read(1024 * 1024):
                if out.tell() + len(chunk) > row["bytes"]:
                    raise ValueError(f"Oversized download: {target}")
                out.write(chunk)
        verify(temp, row)
        link(temp, target)


def restore(root, row, action):
    legacy = location(root, row["path"])
    source = location(root, "sources/" + row["path"])
    present = [p for p in (legacy, source) if p.exists()]
    if action == "plan":
        return "present" if legacy.exists() else "relink" if present else "download"
    if present:
        verify(present[0], row)
        if len(present) == 2 and not source.samefile(legacy):
            verify(source, row)
    if action == "verify":
        if not legacy.exists():
            raise FileNotFoundError(str(legacy))
        return "verified"
    status = "available"
    if not present:
        if action != "fetch":
            return "missing"
        download(root, source, row)
        status = "downloaded"
    elif not source.exists():
        link(legacy, source)
        status = "organized"
    if not legacy.exists():
        link(source, legacy)
        if present:
            status = "restored"
    return status


def organize_local(root):
    # Only classify known outputs. Never guess provenance from file size.
    categories = {
        "cache": ("*/release/*/*.parquet", "osm-feed/*.osc.gz", "*.pkl", "*.pickle"),
        "experiments": (
            "before-*.png",
            "after-*.png",
            "bench-*.png",
            "*.log",
            "osm-daily/*",
            "osm-review/*",
        ),
    }
    for group, patterns in categories.items():
        count = skipped = 0
        for pattern in patterns:
            for path in root.glob(pattern):
                rel = path.relative_to(root)
                if (
                    rel.parts[0] in ("sources", "cache", "experiments")
                    or not path.is_file()
                ):
                    continue
                source = location(root, rel.as_posix())
                target = location(root, group + "/local/" + rel.as_posix())
                if target.exists() and not source.samefile(target):
                    skipped += 1
                    continue
                link(source, target)
                count += 1
        print(f"{group}: {count} linked, {skipped} conflicts left unchanged")


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("action", choices=["plan", "fetch", "verify", "organize"])
    cli.add_argument("region", help="Extract, province folder, or all")
    cli.add_argument("--kind", choices=KINDS, action="append")
    cli.add_argument("--root", type=Path, default=ROOT / "raw")
    args = cli.parse_args()
    root = args.root.resolve()
    manifest = json.loads((ROOT / "raw-manifest.json").read_bytes())
    try:
        rows = select(manifest, args.region, args.kind)
    except ValueError as error:
        cli.error(str(error))
    if args.action == "organize" and (args.region != "all" or args.kind):
        cli.error("Use organize all to categorize the complete local folder")
    totals = {}
    failures = 0
    for row in rows:
        try:
            status = restore(root, row, args.action)
        except (OSError, ValueError) as error:
            print(row["path"], error)
            failures += 1
            continue
        totals[status] = totals.get(status, 0) + 1
        if args.action == "plan" or status == "missing":
            print(status, row["path"], row["bytes"])
    if args.action == "organize":
        organize_local(root)
    print(
        f"{len(rows)} files, {sum(r['bytes'] for r in rows):,} bytes, {totals}, errors: {failures}"
    )
    return int(bool(failures))


if __name__ == "__main__":
    raise SystemExit(main())
