"""Reconcile all regional enrichment reports with the pre-pilot ADM2 audit."""

import csv
import sys
from collections import Counter, defaultdict
from pathlib import Path


def read(area):
    with Path(f"docs/overture-{area}.csv").open(
        encoding="utf-8-sig", newline=""
    ) as file:
        yield from csv.DictReader(file)


def summarize():
    baseline = {(r["province"], r["slug"]): r for r in read("kota")}
    totals = defaultdict(Counter)
    for area in (
        "lampung-riau",
        "sumatra",
        "kalimantan",
        "sulawesi",
        "maluku-papua",
        "bali-nusa-tenggara",
        "java",
    ):
        for r in read(area):
            key = r["province"], r["slug"]
            original = baseline.pop(key)
            if original["overture"] != r["overture"]:
                raise ValueError(f"Reference count changed for {key}")
            # The first three pilots already contributed to regional 'before' counts.
            before, after = int(original["indomap"]), int(r["after"])
            if after != int(r["before"]) + int(r["added"]) or after < before:
                raise ValueError(f"Inconsistent building counts for {key}")
            counts = totals[r["province"]]
            counts.update(
                cities=1,
                before=before,
                after=after,
                added=after - before,
                overture=int(r["overture"]),
            )
            for radius in (20, 50):
                gap = int(original[f"gap_{radius}m"])
                remaining = int(r[f"after{radius}"])
                if not 0 <= remaining <= gap:
                    raise ValueError(f"Inconsistent gap at {radius} m for {key}")
                counts[f"before{radius}"] += gap
                counts[f"after{radius}"] += remaining
    if (
        baseline
        or len(totals) != 38
        or sum(c["cities"] for c in totals.values()) != 514
    ):
        raise ValueError("Incomplete ADM2 coverage")
    return totals


if __name__ == "__main__":
    totals = summarize()
    columns = [
        "province",
        "cities",
        "before",
        "added",
        "after",
        "overture",
        "before20",
        "after20",
        "before50",
        "after50",
    ]
    output = csv.DictWriter(sys.stdout, fieldnames=columns, lineterminator="\n")
    output.writeheader()
    for province, counts in sorted(totals.items()):
        output.writerow(dict(province=province, **counts))
