"""Join footprint size and pilot filters to the exact national reference rows."""

import argparse
import io
import json
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import audit_national as audit
import numpy as np
import pyarrow as pa
import pyarrow.compute as pc
import shapely as sh
from quality_centers import ROOT
from region_tiles import meters


def attributes(path):
    xy = np.fromfile(audit.ROOT / (path.stem + ".xy"), "<f4").reshape(-1, 2)
    table = audit.pq.read_table(
        path, columns=["geometry", "sources"], use_threads=False
    )
    geom = meters(sh.from_wkb(table["geometry"].to_numpy()))
    size = sh.area(geom)
    source = pc.list_element(table["sources"], 0)
    dataset = pc.struct_field(source, "dataset")
    confidence = pc.struct_field(source, "confidence").to_numpy()
    allowed = pc.is_in(
        dataset, value_set=pa.array(["Google Open Buildings", "Microsoft ML Buildings"])
    ).to_numpy()
    # Mutually exclusive rejection codes. Areas are classified separately.
    reason = np.select([~allowed, confidence < 0.8, ~sh.is_valid(geom)], [1, 2, 3], 0)
    ids = np.flatnonzero((size >= 16) & (size <= 2500) & (reason == 0))
    if len(ids):
        rect = sh.oriented_envelope(geom[ids])
        corners = sh.get_coordinates(rect).reshape(-1, 5, 2)
        sides = np.linalg.norm(np.diff(corners[:, :3], axis=1), axis=2)
        ratio = size[ids] / sides.prod(axis=1)
        dims = sides * np.sqrt(ratio[:, None])
        bad = (ratio < 0.6) | (dims.min(axis=1) < 3.5) | (dims.max(axis=1) > 65)
        reason[ids[bad]] = 4
    return np.column_stack([xy, size, reason]).astype("<f4")


def prepare():
    """Fetch only missing groups without running the production map writer."""
    if not (audit.ROOT / "groups.json").exists():
        audit.manifest()
    audit.download()
    audit.reference()
    cache = ROOT / "groups"
    cache.mkdir(exist_ok=True)
    existing = {p.name for p in audit.ROOT.glob("*/*.parquet")}

    def fetch(group):
        key, size, i, *_ = group
        path = cache / (Path(key).stem + f"-{i}.parquet")
        if path.name in existing or path.exists():
            return
        with io.BufferedReader(
            audit.src.HF(f"{audit.src.B}/{key}", size), buffer_size=65536
        ) as stream:
            table = audit.pq.ParquetFile(stream).read_row_group(
                i, columns=["geometry", "sources"]
            )
        tmp = path.with_suffix(".tmp")
        audit.pq.write_table(table, tmp)
        tmp.replace(path)

    with ThreadPoolExecutor(6) as pool:
        list(pool.map(fetch, json.loads((audit.ROOT / "groups.json").read_bytes())))


def batches():
    files = {f.stem: f for f in audit.ROOT.glob("*/*.parquet")}
    files.update({f.stem: f for f in (ROOT / "groups").glob("*.parquet")})
    groups = json.loads((audit.ROOT / "groups.json").read_bytes())
    paths = [files[Path(k).stem + f"-{i}"] for k, _, i, *_ in groups]
    with ThreadPoolExecutor(3) as pool:
        for start in range(0, len(paths), 30):
            yield from pool.map(attributes, paths[start : start + 30])
            print(start, len(paths), flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--fetch", action="store_true")
    ROOT.mkdir(exist_ok=True)
    if parser.parse_args().fetch:
        prepare()
    audit.locate_rows(batches(), ROOT / "attributes")
