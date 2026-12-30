import csv
import gzip
import json
import math
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import mercantile
import numpy as np
import shapely as sh

ROOT = Path("raw/audit")
ROOT.mkdir(exist_ok=True)
CENTERS = {
    "Jakarta": (106.82715, -6.17539, "java"),
    "Surabaya": (112.7403, -7.2458, "java"),
    "Saumlaki": (131.297, -7.981, "tanimbar-261229"),
    "Kupang": (123.607, -10.16, "nusa-tenggara"),
    "Jayapura": (140.718, -2.536, "papua"),
}


def scale(x, y):
    return np.array([111320 * math.cos(math.radians(y)), 110574])


def window(x, y):
    dx, dy = 1000 / scale(x, y)
    return sh.box(x - dx, y - dy, x + dx, y + dy)


areas = {city: window(x, y) for city, (x, y, _) in CENTERS.items()}


def overture():
    import io

    import fetch_overture as src
    import pyarrow.parquet as pq

    def fetch(pair):
        key, size = pair
        stream = src.HF(f"{src.B}/{key}", size)
        file = pq.ParquetFile(io.BufferedReader(stream, buffer_size=65536))
        md = file.metadata
        cols = {md.schema.column(i).path: i for i in range(md.num_columns)}
        paths = []
        for i in range(md.num_row_groups):
            group = md.row_group(i)
            a, b, c, d = [
                group.column(cols["bbox." + s]).statistics
                for s in ("xmin", "ymin", "xmax", "ymax")
            ]
            if not any(
                area.intersects(sh.box(a.min, b.min, c.max, d.max))
                for area in areas.values()
            ):
                continue
            path = ROOT / (Path(key).stem + f"-{i}.parquet")
            if not path.exists():
                table = file.read_row_group(i, columns=["geometry", "sources"])
                pq.write_table(table, path)
            paths.append(path.name)
        return paths

    keys = src.keys(f"{src.REL}/theme=buildings/type=building/")
    assert keys
    with ThreadPoolExecutor(12) as pool:
        files = [name for group in pool.map(fetch, keys) for name in group]
    (ROOT / "overture.json").write_text(json.dumps(files))
    print(len(keys), len(files))


def osm():
    import osmium

    for source in sorted({v[2] for v in CENTERS.values()}, reverse=True):
        path = Path("raw") / (source + ".osm.pbf")
        out = ROOT / (source + ".ndjson")
        if out.exists():
            continue
        windows = [
            area.buffer(0.003).bounds
            for city, area in areas.items()
            if CENTERS[city][2] == source
        ]
        fp = (
            osmium.FileProcessor(str(path))
            .with_locations("sparse_mem_array")
            .with_filter(osmium.filter.EntityFilter(osmium.osm.WAY))
            .with_filter(osmium.filter.KeyFilter("building"))
        )
        with out.with_suffix(".tmp").open("w") as f:
            for way in fp:
                if (
                    len(way.nodes) < 4
                    or not way.is_closed()
                    or way.tags.get("building") == "no"
                ):
                    continue
                first = way.nodes[0]
                if not first.location.valid():
                    continue
                x, y = first.lon, first.lat
                if any(a <= x <= c and b <= y <= d for a, b, c, d in windows):
                    print(
                        json.dumps(
                            [(n.lon, n.lat) for n in way.nodes if n.location.valid()]
                        ),
                        file=f,
                    )
        out.with_suffix(".tmp").replace(out)
        print(source, out.stat().st_size, flush=True)


def google_parquet(city):
    import io

    import fetch_overture as src
    import pyarrow.parquet as pq
    import requests

    area = areas[city]
    keys = [mercantile.quadkey(t) for t in mercantile.tiles(*area.bounds, 12)]
    prefix = keys[0][:6]
    url = f"https://data.source.coop/cholmes/google-open-buildings/geoparquet-by-country/country_iso=ID/ID_{prefix}.parquet"
    response = requests.head(url, timeout=30)
    response.raise_for_status()
    size = int(response.headers["Content-Length"])
    f = pq.ParquetFile(io.BufferedReader(src.HF(url, size), buffer_size=65536))

    def group(i):
        s = f.metadata.row_group(i).column(f.schema.names.index("quadkey")).statistics
        if not any(s.min <= k <= s.max for k in keys):
            return
        path = ROOT / f"{city}-{i}.pq"
        if not path.exists():
            table = f.read_row_group(i, columns=["geometry", "confidence"])
            pq.write_table(table, path)
        return path.name

    paths = list(filter(None, map(group, range(f.metadata.num_row_groups))))
    (ROOT / (city + ".json")).write_text(json.dumps(paths))
    print(city, len(paths), flush=True)


def project(city, geoms):
    x, y, _ = CENTERS[city]
    g = sh.transform(
        np.array(geoms, dtype=object), lambda p: (p - [x, y]) * scale(x, y)
    )
    g = g[sh.contains(sh.box(-1000, -1000, 1000, 1000), sh.centroid(g))]
    return g[sh.is_valid(g) & (sh.area(g) >= 30)]


def parquet(city, manifest):
    import pyarrow.parquet as pq

    for name in json.loads((ROOT / manifest).read_text()):
        t = pq.read_table(ROOT / name)
        g = sh.from_wkb(t["geometry"].to_numpy())
        idx = np.flatnonzero(sh.contains(areas[city], sh.centroid(g)))
        if len(idx):
            yield g[idx], t.take(idx)


def google(city):
    if city in ("Jakarta", "Surabaya"):
        for g, t in parquet(city, city + ".json"):
            yield from zip(g, t["confidence"].to_numpy())
    else:
        token = thresholds()[city][0]
        path = (
            ROOT / (token + ".gz")
            if city != "Saumlaki"
            else Path("raw/tanimbar-google.gz")
        )
        a, b, c, d = areas[city].buffer(0.001).bounds
        with gzip.open(path, "rt") as f:
            next(f)
            for line in f:
                y, x, _ = line.split(",", 2)
                if a < float(x) < c and b < float(y) < d:
                    row = next(csv.reader([line]))
                    yield sh.from_wkt(row[4]), float(row[3])


def thresholds():
    with open("raw/audit-google.csv") as f:
        return {
            city: (r["s2_token"], float(r["confidence_threshold_90%_precision"]))
            for r in csv.DictReader(f)
            for city, area in areas.items()
            if sh.from_wkt(r["geometry"]).covers(area)
        }


def microsoft(city):
    (key,) = [mercantile.quadkey(t) for t in mercantile.tiles(*areas[city].bounds, 9)]
    path = (
        ROOT / (key + ".gz") if city != "Saumlaki" else Path("raw/tanimbar-houses.gz")
    )
    a, b, c, d = areas[city].buffer(0.003).bounds
    with gzip.open(path) as f:
        for line in f:
            coords = json.loads(line)["geometry"]["coordinates"]
            x, y = coords[0][0]
            if a < x < c and b < y < d:
                yield sh.Polygon(coords[0], coords[1:])


def compare(ref, other):
    # One-to-one greedy pairing by descending intersection over union.
    i, j = sh.STRtree(other).query(ref, predicate="intersects")
    intersection = sh.area(sh.intersection(ref[i], other[j]))
    iou = intersection / (sh.area(ref)[i] + sh.area(other)[j] - intersection)
    used = set()
    scores = {}
    for k in np.argsort(-iou):
        if iou[k] < 0.5:
            break
        if i[k] not in scores and j[k] not in used:
            scores[i[k]] = iou[k]
            used.add(j[k])
    return len(scores), round(
        float(np.median(list(scores.values()))), 3
    ) if scores else None


def audit(city):
    source = CENTERS[city][2]
    with (ROOT / (source + ".ndjson")).open() as f:
        ref = project(city, [sh.Polygon(json.loads(l)) for l in f])
    by_source = defaultdict(list)
    for g, t in parquet(city, "overture.json"):
        for geom, s in zip(g, t["sources"].to_pylist()):
            by_source[s[0]["dataset"]].append(geom)
    origins = {k: project(city, v) for k, v in by_source.items()}
    ov = np.concatenate(list(origins.values()))
    geom, scores = zip(*google(city))
    g = np.array(geom)
    s = np.array(scores)
    threshold = thresholds()[city][1]
    sources = {
        "OSM": ref,
        "Overture": ov,
        "GoogleAll": project(city, g),
        "Google80": project(city, g[s >= 0.8]),
        "GoogleLocal": project(city, g[s >= threshold]),
        "Microsoft": project(city, list(microsoft(city))),
    }
    result = {
        "city": city,
        "threshold": threshold,
        "origins": {k: len(v) for k, v in origins.items()},
        "sources": {},
    }
    for key, shapes in sources.items():
        hits, median = compare(ref, shapes)
        isolated = len(shapes) - len(
            np.unique(sh.STRtree(ov).query(shapes, predicate="intersects")[0])
        )
        result["sources"][key] = {
            "count": len(shapes),
            "pairs": hits,
            "median": median,
            "disjoint": isolated,
        }
    return result


def download(url, path):
    import requests

    if path.exists():
        return
    tmp = path.with_suffix(".download")
    with requests.get(url, stream=True, timeout=180) as response:
        response.raise_for_status()
        with tmp.open("wb") as f:
            for chunk in response.iter_content(1024 * 1024):
                f.write(chunk)
    tmp.replace(path)


def prepare():
    # Use the same downloads as build_tanimbar when available.
    google_root = "https://storage.googleapis.com/open-buildings-data/v3/"
    download(
        google_root + "score_thresholds_s2_level_4.csv", Path("raw/audit-google.csv")
    )
    index = Path("raw/tanimbar-buildings.csv")
    download(
        "https://minedbuildings.z5.web.core.windows.net/global-buildings/dataset-links.csv",
        index,
    )
    with index.open() as f:
        ms = {
            row["QuadKey"]: row["Url"]
            for row in csv.DictReader(f)
            if row["Location"] == "Indonesia"
        }
    for city, area in areas.items():
        (key,) = [mercantile.quadkey(t) for t in mercantile.tiles(*area.bounds, 9)]
        download(
            ms[key],
            ROOT / (key + ".gz")
            if city != "Saumlaki"
            else Path("raw/tanimbar-houses.gz"),
        )
        if city in ("Jakarta", "Surabaya"):
            google_parquet(city)
        else:
            token = thresholds()[city][0]
            download(
                google_root + f"polygons_s2_level_4_gzip/{token}_buildings.csv.gz",
                ROOT / (token + ".gz")
                if city != "Saumlaki"
                else Path("raw/tanimbar-google.gz"),
            )
    overture()
    osm()


def report():
    results = [audit(city) for city in CENTERS]
    with (ROOT / "report.csv").open("w", newline="") as f:
        writer = csv.writer(f, lineterminator="\n")
        writer.writerow(
            [
                "city",
                "lon",
                "lat",
                "source",
                "confidence_min",
                "footprints",
                "pairs_osm",
                "median_iou_paired",
                "no_intersection_overture",
                "origin_osm",
                "origin_google",
                "origin_microsoft",
            ]
        )
        for result in results:
            city = result["city"]
            for key, metrics in result["sources"].items():
                origins = result["origins"] if key == "Overture" else {}
                confidence = {
                    "GoogleAll": 0.65,
                    "Google80": 0.8,
                    "GoogleLocal": result["threshold"],
                }.get(key)
                writer.writerow(
                    [
                        city,
                        *CENTERS[city][:2],
                        key,
                        confidence,
                        metrics["count"],
                        metrics["pairs"],
                        metrics["median"],
                        metrics["disjoint"],
                        *[
                            origins.get(k, 0) if origins else None
                            for k in (
                                "OpenStreetMap",
                                "Google Open Buildings",
                                "Microsoft ML Buildings",
                            )
                        ],
                    ]
                )


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(
        description="Audit building footprints in five Indonesian city samples."
    )
    parser.add_argument(
        "--prepare",
        action="store_true",
        help="Download and cache source extracts before the audit.",
    )
    if parser.parse_args().prepare:
        prepare()
    report()
