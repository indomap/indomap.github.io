"""Place regional OSM amenities with the normal road and building clearance checks."""

import gzip
import json
import pickle
from collections import defaultdict
from concurrent.futures import ProcessPoolExecutor

import build_city as city
import build_metro as metro
import build_village as village
import shapely as sh
from osm_region import EXTRACT
from build_sumatra import ROOT, tile


def install(job):
    region, entry, path, rows, schools = job
    name, box = entry["id"], entry["bounds"]
    x, y, u, v = box
    ox, oy = round((x + u) / 2), round((y + v) / 2)
    _, found, _ = city.build((region, [(True, path, {})], [sh.box(*box)], rows, [], []))
    packed = [ox, oy, [], [], [], []]
    lots = []
    for i, kind in enumerate(("fuel", "shops", "markets", "dining")):
        for a, b, t, *rest in found.get(kind, []):
            size = (
                city.fuel.PLOTS[rest[1]]
                if i == 0
                else city.SHOP
                if i == 1
                else city.MARKET
                if i == 2
                else city.dining.SIZES[rest[1]]
                if rest[1] < 3
                else None
            )
            if size:
                lots.append(village.oriented(a, b, t, *size))
            packed[2 + i].extend([round((a - ox) * 10), round((b - oy) * 10), round(t * 1000), *rest])
    rural = None
    if schools:
        _, _, rural, _ = village.tile((region, name, path, box, schools, [], lots, [], {}))
    return region, name, packed, rural


def publish(region, kind, table):
    data = {"tiles": table}
    if kind == "city":
        keys = sorted(
            {k for row in table.values() for i, size in [(2, 7), (3, 4), (5, 6)] for k in row[i][3::size]}
        )
        for row in table.values():
            for i, size in [(2, 7), (3, 4), (5, 6)]:
                row[i][3::size] = [keys.index(k) for k in row[i][3::size]]
        data["keys"] = keys
    path = metro.maps.dataset(kind + "-" + region)
    path.write_bytes(gzip.compress(json.dumps(data, separators=(",", ":")).encode(), mtime=0))
    metro.maps.publish(path)


if __name__ == "__main__":
    index = json.loads((ROOT / "index.json").read_bytes())
    pois = [(x, y, k, n) for k, n, x, y in pickle.loads((ROOT / "places.pkl").read_bytes())]
    if EXTRACT == "sumatra":
        index.update(json.loads((ROOT / "bangka.json").read_bytes()))
        pois.extend(json.loads((ROOT / "bangka-places.json").read_bytes()))
        city.KINDS = {"school", "place_of_worship", "university", "college"}
        for t in index["bangkabelitung"]:
            pois.extend(city.read(metro.CACHE / (t["id"].removeprefix("bangkabelitung") + "-14.pbf")))
    pois.extend(json.loads((ROOT / "nodes.json").read_bytes()))
    city.OSM, city.OVERTURE = ROOT / "osm.json", ROOT / "extra.json"
    city.OSM.write_text(json.dumps(pois))
    city.OVERTURE.write_text("[]")
    urban = defaultdict(lambda: ([], [], [], []))
    rural = defaultdict(list)
    for i, rows in enumerate(city.sources()):
        for r in rows:
            urban[tile(*((r["x"], r["y"]) if not i else r[:2]))][i].append(r)
    for lon, lat, k, n in pois:
        kind = (
            "sekolah" if k == "school" else village.kind_of(n, None, 1) if k == "place_of_worship" else None
        )
        if kind in ("sekolah", "masjid", "musala"):
            a, b = city.project(lon, lat)
            rural[tile(a, b)].append((kind, a, b))
    jobs = []
    for region, entries in index.items():
        for e in entries:
            name = e["id"]
            t = tuple(map(int, name[len(region) :].split("-")))
            if t in urban or t in rural:
                jobs.append((region, e, metro.maps.tile("metro", name), urban[t], rural[t]))
    print(len(jobs))
    stores, villages = defaultdict(dict), defaultdict(dict)
    with ProcessPoolExecutor(4) as pool:
        for i, (region, name, row, v) in enumerate(pool.map(install, jobs, chunksize=12)):
            if any(row[2:]):
                stores[region][name] = row
            if v and (v[2] or v[3]):
                villages[region][name] = v
            if i % 500 == 0:
                print(i)
    for k in index:
        print(k, len(stores[k]), len(villages[k]))
        publish(k, "city", stores[k])
        publish(k, "village", villages[k])
