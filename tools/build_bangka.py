"""Bangka and Belitung lie outside the Geofabrik Sumatra extract."""

import json
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import build_city
import build_metro as metro
import shapely as sh
from build_sumatra import ROOT
from region_tiles import meters, scenery


def build(job):
    t, clip = job
    path = metro.CACHE / ("{}-{}-{}.pbf".format(*t))
    item, blocks = scenery(t, clip, path.read_bytes(), keep_links=True)
    places = [list(p) for p in metro.tile_places([path]) if clip.covers(sh.Point(p[1], -p[2]))]
    if places:
        item["places"] = places
    entry = metro.pack(f"bangkabelitung{t.x}-{t.y}", item, blocks)
    return entry, build_city.read(path)


if __name__ == "__main__":
    features = json.loads(Path("raw/adm1.json").read_bytes())["features"]
    land = meters(
        sh.geometry.shape(
            next(f["geometry"] for f in features if f["properties"]["shapeName"] == "Bangka-Belitung Islands")
        ).buffer(0)
    )
    jobs = list(metro.tile_list(land))
    metro.CACHE.mkdir(parents=True, exist_ok=True)
    metro.download(jobs)
    entries, poi = [], []
    with ProcessPoolExecutor(4) as pool:
        for entry, rows in pool.map(build, jobs, chunksize=10):
            entries.append(entry)
            poi.extend(rows)
    print(len(entries), sum(t["count"] for t in entries), len(poi))
    (ROOT / "bangka.json").write_text(json.dumps({"bangkabelitung": entries}))
    (ROOT / "bangka-places.json").write_text(json.dumps(poi))
