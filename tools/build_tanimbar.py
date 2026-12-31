"""Rebuild detailed tiles around Saumlaki from a Maluku PBF and Google Open Buildings v3."""

import csv
import gzip
import json
import struct
import sys
from collections import defaultdict
from pathlib import Path
from tempfile import TemporaryDirectory

import shapely as sh
from build_metro import overview_mask
from build_sumatra import (
    KX,
    KY,
    X,
    Y,
    bounds,
    footprint,
    meters,
    parts,
    points,
    rows,
    tile,
)
from extract_sumatra import Extract
from shapely.affinity import rotate

CITY = Path("regions/maluku/regency-kepulauan-tanimbar")
LAYER = CITY / "layers/metro-maluku.bin.gz"
AREA = {(i, j) for i in range(14166, 14172) for j in range(8550, 8558)}


def path_for(name):
    return CITY / "map/tiles" / (name + ".bin.gz")


def read(path):
    raw = gzip.decompress(path.read_bytes())
    end = 4 + int.from_bytes(raw[:4], "little")
    return json.loads(raw[4:end]), raw[end:]


def write(path, meta, body):
    header = json.dumps(meta, separators=(",", ":")).encode()
    if path != LAYER:
        header += b" " * (len(header) % 2)
    path.write_bytes(
        gzip.compress(
            struct.pack("<I", len(header)) + header + body, compresslevel=6, mtime=0
        )
    )


def osm(pbf):
    with TemporaryDirectory() as folder:
        extract = Extract(Path(folder), residential=True)
        try:
            extract.apply_file(pbf, locations=True, idx="sparse_mem_array")
        finally:
            for f in extract.files.values():
                f.close()
        for path in sorted(Path(folder).glob("*.dat")):
            yield from rows(path)


def build(pbf, buildings, only=None):
    layer, body = read(LAYER)
    entries = {entry["id"]: entry for _, entry in layer["tiles"]}
    # New tiles go at the end of the province-wide index. Never renumber other cities.
    next_id = sum(
        len(read(p)[0]["tiles"])
        for p in CITY.parent.glob("*/layers/metro-maluku.bin.gz")
    )
    tiles, blocks = {}, defaultdict(bytearray)
    for key in sorted(AREA):
        box = bounds(*key)
        name = f"maluku{key[0]}-{key[1]}"
        item = {
            "x": (box[0] + box[2]) // 2,
            "y": (box[1] + box[3]) // 2,
            "bounds": box,
            "roads": [],
            "green": [],
            "water": [],
            "places": [],
        }
        if name in entries:
            item["places"] = read(path_for(name))[0].get("places", [])
        tiles[key] = item

    places = json.loads((CITY / "city.json").read_bytes())["places"]
    for code, kind, rank in [
        ("pmSaumlaki", "city", 2),
        ("pmIlngei", "city", 3),
        ("pmPermukimanIlngei", "city", 3),
        ("pmDanauLorulun", "landmark", 2),
        ("pmRsudSaumlaki", "health", 2),
    ]:
        name, lon, lat, _ = places[code]
        x, y = round((lon - X) * KX), round((lat - Y) * KY)
        # A corrected location can move a label across tile boundaries.
        for item in tiles.values():
            labels = item["places"]
            labels[:] = [row for row in labels if row[0] != name]
        tiles[tile(x, y)]["places"].append([name, x, -y, kind, rank])

    obstacles = []

    def add_house(coords, height, supplemental=False):
        west, south, east, north = sh.Polygon(coords).bounds
        key = tile((west + east) / 2, (south + north) / 2)
        if key not in tiles:
            return
        t = tiles[key]
        packed = footprint(coords, height, t["x"], t["y"])
        if not packed:
            return
        dx, dy, w, d, a, _ = struct.unpack("<6h", packed)
        x, y = t["x"] + dx / 2, t["y"] + dy / 2
        box = rotate(
            sh.box(x - w / 8, y - d / 8, x + w / 8, y + d / 8),
            a / 1000,
            use_radians=True,
        )
        if supplemental:
            if len(tree.query(box, predicate="intersects")):
                return
            # Check neighbours across tile edges, preferring higher confidence detections.
            left, bottom, right, top = box.bounds
            cells = [
                (i, j)
                for i in range(int(left // 30), int(right // 30) + 1)
                for j in range(int(bottom // 30), int(top // 30) + 1)
            ]
            if any(box.intersects(b) for cell in cells for b in accepted[cell]):
                return
            for cell in cells:
                accepted[cell].append(box)
        else:
            obstacles.append(box)
        blocks[key].extend(packed)

    settlements = []
    for kind, coords, height in osm(pbf):
        xs, ys = zip(*coords)
        i0, j0 = tile(min(xs), max(ys))
        i1, j1 = tile(max(xs), min(ys))
        if i1 < 14166 or i0 > 14171 or j1 < 8550 or j0 > 8557:
            continue
        if kind == 9:
            if len(coords) >= 4:
                add_house(coords, height)
            continue
        if kind > 9 and len(coords) < 4:
            continue
        if kind == 12:
            settlements.append(points(coords))
            continue
        geo = (sh.Polygon(coords) if kind > 9 else sh.LineString(coords)).simplify(0.5)
        if kind <= 10:
            obstacles.append(geo if kind == 10 else geo.buffer(4 if kind < 5 else 2))
        for i in range(i0, i1 + 1):
            for j in range(j0, j1 + 1):
                if (i, j) not in tiles:
                    continue
                t = tiles[i, j]
                cut = sh.clip_by_rect(geo, *t["bounds"])
                if kind > 9:
                    for part in parts(cut):
                        t["water" if kind == 10 else "green"].append(
                            points(part.exterior.coords)
                        )
                else:
                    for line in parts(cut, "LineString"):
                        if line.length >= 2:
                            t["roads"].append([kind, points(line.coords)])

    tree = sh.STRtree(obstacles)
    accepted = defaultdict(list)
    with gzip.open(buildings, "rt") as f:
        candidates = [
            (float(r["confidence"]), r["geometry"])
            for r in csv.DictReader(f)
            if float(r["confidence"]) >= 0.8
            and float(r["area_in_meters"]) >= 30
            and tile((float(r["longitude"]) - X) * KX, (float(r["latitude"]) - Y) * KY)
            in AREA
        ]
    for _, wkt in sorted(candidates, reverse=True):
        rect = meters(sh.from_wkt(wkt)).minimum_rotated_rectangle
        if rect.geom_type == "Polygon":
            add_house(list(rect.exterior.coords), 0, True)

    for key, t in tiles.items():
        if only is not None and key != only:
            continue
        name = f"maluku{key[0]}-{key[1]}"
        if name not in entries:
            if not (
                blocks[key] or t["roads"] or t["places"] or t["water"] or t["green"]
            ):
                continue
            entries[name] = {"id": name, "bounds": t["bounds"]}
            layer["tiles"].append([next_id, entries[name]])
            next_id += 1
        t["count"] = len(blocks[key]) // 12
        entries[name].update(count=t["count"], roads=sum(k < 7 for k, _ in t["roads"]))
        write(path_for(name), t, blocks[key])

    # Replace just the affected portion of the settlement and water mask.
    grid = read(Path("src/views") / LAYER.name)[0]["grid"]
    mask = overview_mask(
        {"tiles": list(entries.values())}, grid, path_for, settlements=settlements
    )
    _, _, x0, y0, cell = grid
    west, south, east, north = sh.union_all(
        [sh.box(*t["bounds"]) for t in tiles.values()]
    ).bounds
    result = bytearray(body)
    offset = 0
    for x, y, w, h in layer["blocks"]:
        for j in range(y, y + h):
            if south - 5 * cell <= y0 + j * cell <= north + 5 * cell:
                a, b = (
                    max(x, int((west - x0) / cell) - 5),
                    min(x + w, int((east - x0) / cell) + 6),
                )
                if a < b:
                    result[offset + 2 * (a - x) : offset + 2 * (b - x)] = mask[
                        j, a:b
                    ].tobytes()
            offset += 2 * w
    write(LAYER, layer, result)
    print(
        sum(len(b) // 12 for b in blocks.values()),
        "buildings,",
        len(settlements),
        "settlements",
    )


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pbf")
    parser.add_argument("buildings")
    parser.add_argument("--tile", nargs=2, type=int, metavar=("X", "Y"))
    args = parser.parse_args()
    if args.tile and tuple(args.tile) not in AREA:
        parser.error("Tile outside the Saumlaki area")
    build(args.pbf, args.buildings, tuple(args.tile) if args.tile else None)
