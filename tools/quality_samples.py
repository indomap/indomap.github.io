"""Select a reproducible tile with many unmatched references in six districts."""

import csv
import sys

import numpy as np
from quality_gaps import ROOT, audit, classify, distances, points

SAMPLES = (
    "regency-bogor",
    "regency-buleleng",
    "makassar",
    "regency-yahukimo",
    "regency-kampar",
    "regency-kubu-raya",
)


def tiles(xy):
    lon, lat = (
        xy.astype(float) / [110672.82753326274, 110540]
        + [106.83514670871315, -6.181184035345233]
    ).T
    return np.floor(
        np.column_stack(
            [(lon + 180) / 360, (1 - np.arcsinh(np.tan(np.radians(lat))) / np.pi) / 2]
        )
        * 2**18
    ).astype(int)


def rows():
    from collections import Counter

    for slug in SAMPLES:
        i = next(i for i, city in enumerate(audit.cities) if city.parent.name == slug)
        mapped, ref, distance = distances(i)
        ids = tiles(ref)
        (x, y), count = Counter(map(tuple, ids[distance > 50])).most_common(1)[0]
        mask = (ids == [x, y]).all(axis=1)
        attrs = points(ROOT / "attributes", i, 4)
        assert np.array_equal(attrs[:, :2], ref)
        far = mask & (distance > 50)
        area = attrs[far, 2]
        reasons = classify(area, attrs[far, 3], distance[far])
        yield {
            "slug": slug,
            "x": x,
            "y": y,
            "mapped": (tiles(mapped) == [x, y]).all(axis=1).sum(),
            "reference": mask.sum(),
            "outside50": count,
            "below36": (area < 36).sum(),
            "median_m2": round(float(np.median(area)), 1),
            "source": reasons["source"],
            "score": reasons["score"],
            "other": reasons["other"],
            "far25": reasons["far25"],
            "far16": reasons["far16"],
            "imagery": f"https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/18/{y}/{x}",
        }


if __name__ == "__main__":
    results = list(rows())
    writer = csv.DictWriter(sys.stdout, results[0], lineterminator="\n")
    writer.writeheader()
    writer.writerows(results)
