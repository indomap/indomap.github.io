"""Compare INDOMAP building layers with Overture using the same ADM2 boundaries."""

import gzip
import io
import json
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import fetch_overture as src
import numpy as np
import pyarrow.parquet as pq
import shapely as sh

ROOT = Path("raw/national") / src.REL
ROOT.mkdir(parents=True, exist_ok=True)
cities = sorted(Path("regions").glob("*/*/city.json"))
info = [json.loads(p.read_bytes()) for p in cities]


def boundaries():
    features = json.loads(Path("raw/adm2.json").read_bytes())["features"]
    lookup = {f["properties"]["shapeName"]: f["geometry"] for f in features}
    return np.array([sh.geometry.shape(lookup[c["adm2"]]).buffer(0) for c in info])


def manifest():
    # Read only the footer of each parquet fragment.
    def one(pair):
        key, size = pair
        path = ROOT / (Path(key).stem + ".json")
        if not path.exists():
            file = pq.ParquetFile(
                io.BufferedReader(src.HF(f"{src.B}/{key}", size), buffer_size=65536)
            )
            md = file.metadata
            cols = {md.schema.column(i).path: i for i in range(md.num_columns)}
            result = []
            for i in range(md.num_row_groups):
                g = md.row_group(i)
                columns = [
                    g.column(cols["bbox." + s])
                    for s in ("xmin", "ymin", "xmax", "ymax")
                ]
                a, b, c, d = [col.statistics for col in columns]
                if a.min > 142 or b.min > 7 or c.max < 94 or d.max < -12:
                    continue
                start = min(
                    min(
                        col.dictionary_page_offset or col.data_page_offset,
                        col.data_page_offset,
                    )
                    for col in columns
                )
                end = max(
                    min(
                        col.dictionary_page_offset or col.data_page_offset,
                        col.data_page_offset,
                    )
                    + col.total_compressed_size
                    for col in columns
                )
                result.append([i, [a.min, b.min, c.max, d.max], g.num_rows, start, end])
            path.write_text(json.dumps(result))
        return [(key, size, *row) for row in json.loads(path.read_bytes())]

    keys = src.keys(src.REL + "/theme=buildings/type=building/")
    assert keys
    with ThreadPoolExecutor(12) as pool:
        groups = [row for rows in pool.map(one, keys) for row in rows]
    tree = sh.STRtree(boundaries())
    groups = [
        row
        for row in groups
        if len(tree.query(sh.box(*row[3]), predicate="intersects"))
    ]
    (ROOT / "groups.json").write_text(json.dumps(groups))
    print(
        len(keys),
        len(groups),
        sum(r[4] for r in groups),
        sum(r[6] - r[5] for r in groups),
    )


def header(path):
    with gzip.open(path) as f:
        return json.loads(f.read(int.from_bytes(f.read(4), "little")))


def unpack(path):
    raw = gzip.decompress(path.read_bytes())
    end = 4 + int.from_bytes(raw[:4], "little")
    return json.loads(raw[4:end]), raw[end:]


def tile_points(job):
    path, count = job
    m, body = unpack(path)
    assert count == m["count"] and len(body) >= 12 * count
    if m.get("planes"):
        body = (
            np.frombuffer(body[-12 * count :], dtype="u1")
            .reshape(12, count)
            .T.copy()
            .tobytes()
        )
    a = np.frombuffer(body[-12 * count :], dtype="<i2").reshape(-1, 6)
    return (a[:, :2] * 0.5 + [m["x"], m["y"]]).astype("<f4").tobytes()


def current():
    from map_paths import datasets, folders

    index = {t["id"]: t for _, f in datasets("metro") for t in header(f)["tiles"]}
    paths = json.loads(Path("src/map-files.json").read_bytes())
    lookup = {
        k: Path(folder) / (k + ".bin.gz")
        for folder, names in paths.items()
        if "/tiles/" in folder
        for k in names.split()
    }
    for prefix, folder in folders().items():
        for p in (folder / "tiles").glob("*.bin.gz"):
            lookup[prefix + p.name[:-7]] = p
    assert set(index) <= lookup.keys()
    jobs = [(lookup[k], t["count"]) for k, t in index.items() if t["count"]]
    with ThreadPoolExecutor(6) as pool, (ROOT / "main.xy").open("wb") as out:
        for start in range(0, len(jobs), 1000):
            out.writelines(pool.map(tile_points, jobs[start : start + 1000]))
    print("main", len(index), sum(t["count"] for t in index.values()), flush=True)
    with (ROOT / "small.xy").open("wb") as out:
        for folder, names in paths.items():
            if "/small-houses/" not in folder:
                continue
            for name in names.split():
                m, body = unpack(Path(folder) / (name + ".bin.gz"))
                data = np.frombuffer(body, dtype="u1").reshape(7, -1)
                offset = 0
                for key, count in m["tiles"].items():
                    high, low, x, y = data[:4, offset : offset + count].astype(int)
                    cells = (256 * high + low).cumsum()
                    west, south = index[key]["bounds"][:2]
                    xy = np.column_stack(
                        [
                            west + cells % 64 * 64 + x * 0.5,
                            south + cells // 64 * 64 + y * 0.5,
                        ]
                    )
                    out.write(xy.astype("<f4").tobytes())
                    offset += count
                assert offset == data.shape[1]
        print("small", out.tell() // 8)


def download():
    from collections import defaultdict
    from functools import lru_cache
    from threading import local

    import requests

    files = {p.name: p for p in Path("raw").glob("*/" + src.REL + "/*.parquet")}
    jobs = defaultdict(list)
    for key, size, i, _, _, start, end in json.loads(
        (ROOT / "groups.json").read_bytes()
    ):
        name = Path(key).stem + f"-{i}"
        path = ROOT / (name + ".xy")
        if not path.exists():
            jobs[key].append((path, files.get(name + ".parquet"), size, i, start, end))
    state = local()

    @lru_cache(None)
    def metadata(key, size):
        return pq.read_metadata(
            io.BufferedReader(src.HF(f"{src.B}/{key}", size), buffer_size=65536)
        )

    def fetch(job):
        key, (path, cached, size, i, start, end) = job
        if cached:
            g = sh.from_wkb(
                pq.read_table(cached, columns=["geometry"])["geometry"].to_numpy()
            )
            b = sh.bounds(g)
            xy = (b[:, :2] + b[:, 2:]) * 0.5
        else:
            md = metadata(key, size)
            if not hasattr(state, "session"):
                state.session = requests.Session()
            for attempt in range(5):
                try:
                    r = state.session.get(
                        f"{src.B}/{key}",
                        headers={"Range": f"bytes={start}-{end - 1}"},
                        timeout=90,
                    )
                    r.raise_for_status()
                    assert len(r.content) == end - start
                    break
                except (requests.RequestException, AssertionError):
                    if attempt == 4:
                        raise

            class Segment(src.HF):
                def readinto(self, buf):
                    pos = self.pos - start
                    assert 0 <= pos < len(r.content)
                    chunk = r.content[pos : pos + len(buf)]
                    buf[: len(chunk)] = chunk
                    self.pos += len(chunk)
                    return len(chunk)

            f = pq.ParquetFile(Segment(key, size), metadata=md)
            b = f.read_row_group(i, columns=["bbox"], use_threads=False)[
                "bbox"
            ].combine_chunks()
            xy = np.column_stack(
                [
                    (b.field(a).to_numpy().astype(float) + b.field(c).to_numpy()) * 0.5
                    for a, c in [("xmin", "xmax"), ("ymin", "ymax")]
                ]
            )
        if not len(xy):
            raise ValueError(path)
        tmp = path.with_suffix(".tmp")
        (
            (xy - [106.83514670871315, -6.181184035345233])
            * [110672.82753326274, 110540]
        ).astype("<f4").tofile(tmp)
        tmp.replace(path)

    from itertools import zip_longest

    ordered = [
        item
        for batch in zip_longest(
            *[[(key, j) for j in rows] for key, rows in jobs.items()]
        )
        for item in batch
        if item
    ]
    with ThreadPoolExecutor(12) as pool:
        for i, _ in enumerate(pool.map(fetch, ordered)):
            if i % 250 == 0:
                print(i, len(ordered), flush=True)


def locate(files, layer):
    batches = (np.memmap(f, mode="r", dtype="<f4").reshape(-1, 2) for f in files)
    locate_rows(batches, ROOT / layer)


def locate_rows(batches, folder):
    # Assign both sources by center, not by the owner of a border tile.
    polys = sh.transform(
        boundaries(),
        lambda p: (
            (p - [106.83514670871315, -6.181184035345233])
            * [110672.82753326274, 110540]
        ),
    )
    sh.prepare(polys)
    tree = sh.STRtree(polys)
    bounds = sh.bounds(polys)
    folder.mkdir(exist_ok=True)
    counts = np.zeros(len(cities) + 1, dtype=int)
    handles = {}
    try:
        for data in batches:
            for offset in range(0, len(data), 50000):
                points = data[offset : offset + 50000]
                x, y = points[:, :2].T
                used = np.zeros(len(points), bool)
                for i in sorted(tree.query(sh.box(x.min(), y.min(), x.max(), y.max()))):
                    a, b, c, d = bounds[i]
                    loc = np.flatnonzero(
                        (x >= a) & (y >= b) & (x <= c) & (y <= d) & ~used
                    )
                    if not len(loc):
                        continue
                    ix = loc[sh.contains_xy(polys[i], x[loc], y[loc])]
                    if not len(ix):
                        continue
                    used[ix] = True
                    if i not in handles:
                        handles[i] = (folder / f"{i}.xy").open("wb")
                    handles[i].write(points[ix].tobytes())
                    counts[i] += len(ix)
                counts[-1] += (~used).sum()
    finally:
        for handle in handles.values():
            handle.close()
    # A city that became empty must not retain points from an earlier run.
    for i in range(len(cities)):
        if i not in handles:
            (folder / f"{i}.xy").unlink(missing_ok=True)
    print(folder.name, counts.sum(), counts[-1], flush=True)
    (folder / "counts.json").write_text(json.dumps(counts.tolist()))


def production():
    for layer in ("main", "small"):
        locate([ROOT / (layer + ".xy")], layer)


def core():
    from walkways import core as jakarta

    g = [p for p, _ in jakarta()[0] if not p.is_empty]
    centers = sh.get_coordinates(sh.centroid(g))
    centers[:, 1] *= -1
    centers.astype("<f4").tofile(ROOT / "core.xy")
    locate([ROOT / "core.xy"], "core")


def reference():
    paths = []
    for key, _, i, _, count, _, _ in json.loads((ROOT / "groups.json").read_bytes()):
        path = ROOT / (Path(key).stem + f"-{i}.xy")
        if path.stat().st_size != count * 8:
            raise ValueError(path)
        paths.append(path)
    assert len(set(paths)) == len(paths)
    locate(paths, "overture")


# Classify the builder, not the provenance of an individual building.
OVERTURE_VIEWS = {
    "surabaya",
    "madiun",
    "jatengbarat",
    "lombok",
    "bawean",
    "priangan",
    "timor",
    "sukabumi",
    "bali",
    "flores",
    "malang",
    "sumba",
    "jember",
    "madura",
    "muria",
    "karimunjawa",
    "semarang",
    "jogjasolo",
    "kangean",
    "banten",
    "ujungtimur",
    "sumbawa",
    "alor",
}


def route(city):

    if city["adm2"] == "Maluku Tenggara Barat":
        return "OSM + Google (Saumlaki)"
    if city["adm2"] == "Kota Jakarta Pusat":
        return "Overture inti"
    views = set(city["coverage"])
    if views & {"metro", "all", "bandung", "cirebon", "bangkabelitung"}:
        return "OpenFreeMap / khusus"
    if views and views <= OVERTURE_VIEWS:
        return "Overture regional"
    return "OSM regional"


def report():
    import csv

    from scipy.spatial import cKDTree

    layers = ["main", "small", "core", "overture"]
    counts = {k: json.loads((ROOT / k / "counts.json").read_bytes()) for k in layers}

    def points(k, i):
        if not counts[k][i]:
            return np.empty((0, 2))
        return np.fromfile(ROOT / k / f"{i}.xy", dtype="<f4").reshape(counts[k][i], 2)

    records = []
    for i, (city, path) in enumerate(zip(info, cities)):
        built = np.vstack([points(k, i) for k in layers[:3]])
        ref = points("overture", i)
        dist = cKDTree(built).query(ref, distance_upper_bound=51)[0]
        row = {
            "province": path.parents[1].name,
            "city": city["name"],
            "slug": path.parent.name,
            "views": "|".join(city["coverage"]),
            "pipeline": route(city),
            "small_files": int((path.parent / "map/small-houses").is_dir()),
            **{k: counts[k][i] for k in layers},
            "indomap": len(built),
        }
        row.update({f"gap_{m}m": int((dist > m).sum()) for m in (5, 10, 20, 50)})
        records.append(row)

    def write(name, rows):
        for row in rows:
            assert row["indomap"] == row["main"] + row["small"] + row["core"]
            assert (
                row["overture"]
                >= row["gap_5m"]
                >= row["gap_10m"]
                >= row["gap_20m"]
                >= row["gap_50m"]
                >= 0
            )
            row["gap_20m_pct"] = (
                round(100 * row["gap_20m"] / row["overture"], 2)
                if row["overture"]
                else None
            )
        with (ROOT / (name + ".csv")).open("w", newline="", encoding="utf-8") as f:
            writer = csv.DictWriter(f, fieldnames=list(rows[0]), lineterminator="\n")
            writer.writeheader()
            writer.writerows(sorted(rows, key=lambda row: -row["gap_20m"]))

    write("cities", records)
    provinces = []
    for name in sorted({r["province"] for r in records}):
        rows = [r for r in records if r["province"] == name]
        provinces.append(
            dict(
                province=name,
                cities=len(rows),
                **{key: sum(r[key] for r in rows) for key in list(rows[0])[5:]},
            )
        )
    write("provinces", provinces)


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser()
    parser.add_argument("--fetch", action="store_true")
    parser.add_argument(
        "--report-only",
        action="store_true",
        help="Reuse the ADM2 point files from a completed run",
    )
    args = parser.parse_args()
    if args.report_only:
        report()
        raise SystemExit
    if args.fetch:
        manifest()
        download()
    current()
    production()
    core()
    reference()
    report()
