"""Attribute the >20 m gap by ADM2 and estimate the effect of smaller footprints."""

import csv
import json
from pathlib import Path

import audit_national as audit
import numpy as np
from quality_centers import ROOT
from scipy.spatial import cKDTree


def points(folder, i, width=2):
    path = folder / f"{i}.xy"
    if not path.exists():
        return np.empty((0, width), dtype="<f4")
    return np.fromfile(path, "<f4").reshape(-1, width)


def distances(i):
    mapped = np.vstack([points(ROOT / k, i) for k in ("main", "small", "core")])
    reference = points(audit.ROOT / "overture", i)
    dist = cKDTree(mapped).query(reference, distance_upper_bound=51)[0]
    return mapped, reference, dist


def classify(size, reason, distance):
    gap = distance > 20
    # Area takes precedence. For eligible areas the first rejected filter wins.
    categories = [
        ("lt16", size < 16),
        ("m16_25", (size >= 16) & (size < 25)),
        ("m25_36", (size >= 25) & (size < 36)),
        ("gt2500", size > 2500),
    ]
    standard = (size >= 36) & (size <= 2500)
    categories.extend(
        (name, standard & (reason == code))
        for code, name in enumerate(["other", "source", "score", "invalid", "shape"])
    )
    result = {name: int(np.count_nonzero(gap & mask)) for name, mask in categories}
    assert sum(result.values()) == np.count_nonzero(gap)
    for threshold in (25, 16):
        eligible = (size >= threshold) & (size < 36) & (reason == 0)
        result[f"eligible{threshold}"] = int(np.count_nonzero(eligible))
        result[f"gap{threshold}"] = int(np.count_nonzero(eligible & gap))
        result[f"far{threshold}"] = int(np.count_nonzero(eligible & (distance > 50)))
    return result


def rows():
    counts = json.loads((ROOT / "attributes/counts.json").read_bytes())
    for i, f in enumerate(audit.cities):
        mapped, reference, dist = distances(i)
        attrs = points(ROOT / "attributes", i, 4)
        assert counts[i] == len(reference) and np.array_equal(reference, attrs[:, :2])
        yield dict(
            province=f.parents[1].name,
            slug=f.parent.name,
            mapped=len(mapped),
            reference=len(reference),
            outside20=int((dist > 20).sum()),
            outside50=int((dist > 50).sum()),
            **classify(*attrs[:, 2:].T, dist),
        )


if __name__ == "__main__":
    with Path("docs/quality-gaps.csv").open("w", encoding="utf8", newline="") as report:
        for i, row in enumerate(rows()):
            if not i:
                writer = csv.DictWriter(report, fieldnames=row, lineterminator="\n")
                writer.writeheader()
            writer.writerow(row)
            if i % 25 == 0:
                print(i, row["slug"], flush=True)
