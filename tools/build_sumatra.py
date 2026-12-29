"""Build regional z14 scenery from the output of extract_sumatra.py."""

import itertools
import json
import math
import pickle
import struct
import sys
from collections import defaultdict
from concurrent.futures import ProcessPoolExecutor
from functools import cache
from pathlib import Path

import build_metro as metro
import mercantile
import shapely as sh
from region_tiles import meters, parts, points

from osm_region import EXTRACT, IDS, ROOT

BUCKETS = ROOT / "buckets"
X, Y, KX, KY = 106.83514670871315, -6.181184035345233, 110672.82753326274, 110540


def rows(path):
    with path.open("rb") as f:
        while True:
            try:
                yield pickle.load(f)
            except EOFError:
                return


@cache
def bounds(i, j):
    w, s, e, n = mercantile.bounds(i, j, 14)
    return tuple(map(round, ((w - X) * KX, (s - Y) * KY, (e - X) * KX, (n - Y) * KY)))


def tile(x, y):
    return int((x / KX + X + 180) * 16384 / 360), int(
        (1 - math.asinh(math.tan(math.radians(y / KY + Y))) / math.pi) * 8192
    )


def partition(path):
    buckets = defaultdict(list)
    for kind, coords, height in rows(path):
        xs, ys = zip(*coords)
        a, b, c, d = min(xs), min(ys), max(xs), max(ys)
        if kind == 9:
            if len(coords) < 4 or c - a < 2 or d - b < 2:
                continue
            i, j = tile((a + c) / 2, (b + d) / 2)
            buckets[i // 16, j // 16].append((i, j, kind, coords, height))
            continue
        if kind == 6 and c - a + d - b < 35:
            continue
        i0, j0 = tile(a, d)
        i1, j1 = tile(c, b)
        if i0 == i1 and j0 == j1 and len(coords) < 5:
            buckets[i0 // 16, j0 // 16].append((i0, j0, kind, coords, 0))
            continue
        poly = kind > 9
        if poly and len(coords) < 4:
            continue
        geo = (sh.Polygon(coords) if poly else sh.LineString(coords)).simplify(3)
        for i in range(i0, i1 + 1):
            for j in range(j0, j1 + 1):
                cut = sh.clip_by_rect(geo, *bounds(i, j))
                for g in parts(cut, "Polygon" if poly else "LineString"):
                    if g.area < 280 if poly else g.length < 2:
                        continue
                    pts = list((g.exterior if poly else g).coords)
                    buckets[i // 16, j // 16].append((i, j, kind, pts, 0))
    for (i, j), records in buckets.items():
        folder = BUCKETS / f"{i}-{j}"
        folder.mkdir(exist_ok=True)
        (folder / path.name).write_bytes(pickle.dumps(records))


if __name__ == "__main__" and "partition" in sys.argv:
    BUCKETS.mkdir(exist_ok=True)
    with ProcessPoolExecutor(4) as pool:
        for i, _ in enumerate(pool.map(partition, sorted(ROOT.glob("*.dat")))):
            if i % 10 == 0:
                print(i)


def footprint(coords, height, x, y):
    # Project the footprint along its longest wall. Keep the packed layout of region_tiles.
    edges = [(u - a, v - b) for (a, b), (u, v) in itertools.pairwise(coords)]
    dx, dy = max(edges, key=lambda p: p[0] ** 2 + p[1] ** 2)
    length = math.hypot(dx, dy)
    if length < 2:
        return b""
    c, s = dx / length, dy / length
    us = [a * c + b * s for a, b in coords]
    vs = [b * c - a * s for a, b in coords]
    w, d = max(us) - min(us), max(vs) - min(vs)
    if min(w, d) < 2 or max(w, d) > 350 or w * d < 30:
        return b""
    u, v = min(us) + w / 2, min(vs) + d / 2
    a, b = u * c - v * s, v * c + u * s
    if height <= 0:
        height = (4 if w * d < 240 else 7 if w * d < 1300 else 12) + (a * 0.73 + b * 0.27) % 1 * 3
    return struct.pack(
        "<6h",
        round((a - x) * 2),
        round((b - y) * 2),
        round(w * 4),
        round(d * 4),
        round(math.atan2(dy, dx) * 1000),
        round(min(400, max(3, height)) * 10),
    )


@cache
def sources():
    from city_layers import cities, owner

    ids = {p: json.loads((p / "city.json").read_bytes())["coverage"][0] for p in cities.values()}
    places = defaultdict(list)
    for kind, name, lon, lat in pickle.loads((ROOT / "places.pkl").read_bytes()):
        x, y = round((lon - X) * KX), round((lat - Y) * KY)
        places[tile(x, y)].append((kind, name, x, y))
    return owner, ids, places


def scenery(folder):
    owner, ids, places = sources()
    tiles = defaultdict(list)
    for f in sorted(folder.glob("*.dat")):
        for i, j, kind, coords, h in pickle.loads(f.read_bytes()):
            tiles[i, j].append((kind, coords, h))
    entries = []
    for (i, j), features in sorted(tiles.items()):
        box = bounds(i, j)
        x, y = (box[0] + box[2]) // 2, (box[1] + box[3]) // 2
        # Geofabrik includes complete OSM ways crossing into Papua New Guinea.
        if EXTRACT == "papua" and box[0] > (141.022 - X) * KX:
            continue
        city = owner(x, y)
        region = ids[city]
        if region not in IDS:
            continue
        name = f"{region}{i}-{j}"
        blocks = bytearray()
        item = {"x": x, "y": y, "bounds": box, "roads": [], "green": [], "water": []}
        for k, p, h in features:
            if k == 9:
                blocks.extend(footprint(p, h, x, y))
            elif k >= 10:
                item["water" if k == 10 else "green"].append(points(p))
            else:
                line = points(p)
                if len(set(zip(line[::2], line[1::2]))) >= 2:
                    item["roads"].append([k, line])
        labels = []
        for k, label, a, b in places[i, j]:
            category = {
                "town": "city",
                "city": "city",
                "village": "city",
                "hospital": "health",
                "hotel": "hotel",
                "university": "campus",
                "marketplace": "market",
                "museum": "culture",
                "attraction": "culture",
            }.get(k)
            if category and label:
                labels.append([label, a, -b, category, 3 if k == "village" else 2])
        if labels:
            item["places"] = labels
        if not (blocks or item["roads"] or item["green"] or item["water"] or labels):
            continue
        item["count"] = len(blocks) // 12
        metro.maps.catalog()["tiles", name] = metro.maps.city_tile(city, name)
        entries.append((region, metro.pack(name, item, blocks)))
    return entries


if __name__ == "__main__" and "tiles" in sys.argv:
    index = defaultdict(list)
    with ProcessPoolExecutor(4) as pool:
        for i, batch in enumerate(pool.map(scenery, sorted(BUCKETS.iterdir()))):
            for region, entry in batch:
                index[region].append(entry)
            if i % 25 == 0:
                print(i)
    (ROOT / "index.json").write_text(json.dumps(index))
    for k, v in index.items():
        print(k, len(v), sum(t["count"] for t in v))


def derawan_islands():
    """Recover small islands omitted from the simplified administrative coast."""
    import rasterio
    from rasterio.features import shapes

    with rasterio.open("raw/tutupan/N00E117.tif") as src:
        window = src.window(118.23, 2.06, 118.75, 2.33)
        land = src.read(1, window=window) != 80
        for geom, _ in shapes(land.astype("uint8"), mask=land, transform=src.window_transform(window)):
            polygon = sh.geometry.shape(geom).buffer(0)
            if polygon.area > 0.000003:
                yield polygon


def piaynemo():
    """Keep the small karst islets beside the lookout, lost in the ADM2 shoreline."""
    import rasterio
    from rasterio.features import shapes

    with rasterio.open("raw/tutupan/S03E129.tif") as src:
        window = src.window(130.249, -0.586, 130.279, -0.545).round_offsets().round_lengths()
        dry = src.read(1, window=window) != 80
        for geom, _ in shapes(dry.astype("uint8"), mask=dry, transform=src.window_transform(window)):
            for part in parts(meters(sh.geometry.shape(geom)).buffer(0)):
                if part.area > 1000:
                    yield part.simplify(6)


def waterfront(land, region):
    if region == "southwestpapua":
        lookout = meters(sh.Point(130.2705962, -0.5641724))
        return sh.union_all([g for g in parts(land) if not g.contains(lookout)] + list(piaynemo()))

    if region != "southsulawesi":
        return land
    # The administrative coast predates the mosque and the adjacent park.
    # Include the perimeter paths after simplifying the mainland.
    path = Path("regions/south-sulawesi/makassar/waterfront.geojson")
    plots = json.loads(path.read_bytes())["features"]
    apron = sh.union_all([meters(sh.geometry.shape(f["geometry"])) for f in plots])
    return land.union(apron.buffer(18).simplify(3))


def overviews():
    from build_region import grid_of
    from city_layers import features

    index = json.loads((ROOT / "index.json").read_bytes())
    if EXTRACT == "sumatra":
        index.update(json.loads((ROOT / "bangka.json").read_bytes()))
    provinces = {
        f["properties"]["shapeName"].lower().replace(" ", "-"): sh.geometry.shape(f["geometry"]).buffer(0)
        for f in json.loads(Path("raw/adm1.json").read_bytes())["features"]
    }
    if EXTRACT == "kalimantan":
        provinces["east-kalimantan"] = sh.union_all([provinces["east-kalimantan"], *derawan_islands()])
    for view in json.loads(Path("src/regions.json").read_bytes()):
        k = view["id"]
        if k not in index:
            continue
        if EXTRACT == "papua":
            # ADM1 predates the split into six provinces.
            land = meters(sh.union_all([features[a].buffer(0) for a in view["districts"]]))
        else:
            land = meters(provinces[next(Path("regions").glob("*/view-" + k + ".json")).parent.name])
        areas = {
            label: metro.rings(meters(features[a]).simplify(60)) for a, label in view["districts"].items()
        }
        entries = index[k]
        # Edge tiles can extend beyond the administrative coastline.
        boxes = [land.bounds] + [t["bounds"] for t in entries]
        frame = sh.box(*(f(row) for f, row in zip((min, min, max, max), zip(*boxes))))
        print(k, len(entries), frame.bounds)
        metro.OUT = Path("assets/metro-" + k)
        metro.overview(
            {"areas": areas, "land": metro.rings(waterfront(land.simplify(30), k)), "tiles": entries},
            grid_of(frame, view["cell"]),
            "metro-" + k,
        )


if __name__ == "__main__" and "overview" in sys.argv:
    overviews()
