"""Add Overture buildings to existing regional tiles."""

import gzip
import io
import json
import struct
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor
from functools import lru_cache
from pathlib import Path

import audit_national as audit
import fetch_overture as src
import numpy as np
import pyarrow.parquet as pq
import shapely as sh
from build_infrastructure import WIDTH
from build_metro import overview_mask
from build_small_houses import rectangles
from build_sumatra import tile
from map_paths import folders
from region_tiles import meters

PILOTS = {
    "regency-lampung-tengah": "lampung",
    "medan": "northsumatra",
    "pekanbaru": "riau",
}
SUMATRA = {
    "aceh": "aceh",
    "north-sumatra": "northsumatra",
    "west-sumatra": "westsumatra",
    "south-sumatra": "southsumatra",
    "jambi": "jambi",
    "bengkulu": "bengkulu",
    "riau-islands": "riauislands",
    "bangka-belitung-islands": "bangkabelitung",
}
KALIMANTAN = {
    f"{side}-kalimantan": f"{side}kalimantan"
    for side in ("west", "central", "south", "east", "north")
}
SULAWESI = {
    f"{side}-sulawesi": f"{side}sulawesi"
    for side in ("west", "central", "south", "southeast", "north")
}
SULAWESI["gorontalo"] = "gorontalo"
MALUKU_PAPUA = {
    province: province.replace("-", "")
    for province in (
        "maluku", "north-maluku", "papua", "central-papua",
        "highland-papua", "south-papua", "west-papua", "southwest-papua",
    )
}
BALI_NUSA_TENGGARA = {"bali": "bali", "west-nusa-tenggara": None, "east-nusa-tenggara": None}
JAVA = dict.fromkeys((
    "special-capital-region-of-jakarta", "banten", "west-java",
    "central-java", "special-region-of-yogyakarta", "east-java",
), "java")
CACHE = audit.ROOT / "pilot"
CACHE.mkdir(exist_ok=True)
boundaries = lru_cache(maxsize=1)(audit.boundaries)


def fetch():
    if not (audit.ROOT / "groups.json").exists():
        audit.manifest()
    shape = sh.union_all(
        [g for p, g in zip(audit.cities, boundaries()) if p.parent.name in PILOTS]
    )
    sh.prepare(shape)

    def one(row):
        key, size, i, box, *_ = row
        if not shape.intersects(sh.box(*box)):
            return
        path = CACHE / (Path(key).stem + f"-{i}.parquet")
        if not path.exists():
            file = pq.ParquetFile(
                io.BufferedReader(src.HF(f"{src.B}/{key}", size), buffer_size=65536)
            )
            table = file.read_row_group(
                i, columns=["geometry", "sources", "height", "num_floors"]
            )
            tmp = path.with_suffix(".tmp")
            pq.write_table(table, tmp)
            tmp.replace(path)
        return path.name

    with ThreadPoolExecutor(10) as pool:
        files = list(
            filter(
                None,
                pool.map(one, json.loads((audit.ROOT / "groups.json").read_bytes())),
            )
        )
    (CACHE / "manifest.json").write_text(json.dumps(files))
    print(len(files))


def candidate_files():
    """Scale oriented boxes to approximate the area of each detected footprint."""
    land = meters(
        sh.union_all(
            [
                g
                for p, g in zip(audit.cities, boundaries())
                if p.parent.name in PILOTS
            ]
        )
    )
    sh.prepare(land)
    for name in json.loads((CACHE / "manifest.json").read_bytes()):
        dest = (CACHE / name).with_suffix(".npy")
        if dest.exists():
            continue
        table = pq.read_table(CACHE / name)
        g = meters(sh.from_wkb(table["geometry"].to_numpy()))
        size = sh.area(g)
        keep = np.flatnonzero(
            (size >= 36)
            & (size <= 2500)
            & sh.contains(land, sh.centroid(g))
            & sh.is_valid(g)
        )
        sources = table["sources"].take(keep).to_pylist()
        # The base already contains OSM. Microsoft has no scores in this release.
        # Give its rows the lowest accepted priority, below scored Google rows.
        score = np.array(
            [
                s[0]["confidence"] if s[0]["confidence"] is not None else 0.8
                for s in sources
            ]
        )
        valid = (score >= 0.8) & np.array(
            [
                s[0]["dataset"] in ("Google Open Buildings", "Microsoft ML Buildings")
                for s in sources
            ],
            bool,
        )
        keep = keep[valid]
        if not len(keep):
            np.save(dest, np.empty((0, 7)))
            continue
        rect = sh.oriented_envelope(g[keep])
        pts = sh.get_coordinates(rect).reshape(-1, 5, 2)
        sides = np.diff(pts[:, :3], axis=1)
        dims = np.linalg.norm(sides, axis=2)
        ratio = size[keep] / dims.prod(axis=1)
        w, d = (dims * np.sqrt(ratio[:, None])).T
        a = np.arctan2(sides[:, 0, 1], sides[:, 0, 0])
        x, y = pts[:, :4].mean(axis=1).T
        h = table["height"].take(keep).to_numpy()
        floors = table["num_floors"].take(keep).to_numpy()
        h = np.where(
            h > 0,
            h,
            np.where(
                floors > 0,
                3.4 * floors,
                np.where(size[keep] < 240, 4, 7) + (x * 0.73 + y * 0.27) % 1 * 3,
            ),
        )
        rows = np.column_stack([x, y, w, d, a, h, score[valid]])
        np.save(
            dest,
            rows[(ratio >= 0.6) & (np.minimum(w, d) >= 3.5) & (np.maximum(w, d) <= 65)],
        )
    files = [
        (CACHE / name).with_suffix(".npy")
        for name in json.loads((CACHE / "manifest.json").read_bytes())
    ]
    return files


def city_batches(files):
    """Read only intersecting groups for Java, preserving source order on ties."""
    extents = []
    for path in files:
        points = np.load(path)[:, :2]
        if len(points):
            extents.append((path, *points.min(axis=0), *points.max(axis=0)))
    for i, city in enumerate(audit.cities):
        slug = city.parent.name
        if slug not in PILOTS:
            continue
        x, y, u, v = meters(boundaries()[i]).bounds
        parts = [np.empty((0, 7))]
        for path, left, bottom, right, top in extents:
            if right < x or top < y or left > u or bottom > v:
                continue
            rows = np.load(path)
            a, b = rows[:, :2].T
            parts.append(rows[(a >= x) & (a <= u) & (b >= y) & (b <= v)])
        yield slug, np.vstack(parts)


def write(path, m, body, pad=False):
    header = json.dumps(m, separators=(",", ":")).encode()
    if pad:
        header += b" " * (len(header) % 2)
    data = struct.pack("<I", len(header)) + header + body
    path.write_bytes(gzip.compress(data, compresslevel=6, mtime=0))


def boxes(blocks, m):
    x, y, w, d, a, _ = blocks.astype(float).T
    return rectangles(m["x"] + x / 2, m["y"] + y / 2, w / 8, d / 8, a / 1000)


@lru_cache(maxsize=1)
def small_tiles(region):
    """Index the separate rural houses by tile, including those in adjacent cities."""
    result = {}
    for folder, names in json.loads(Path("src/map-files.json").read_bytes()).items():
        if "/small-houses/" not in folder:
            continue
        for name in names.split():
            if region == "java":
                if Path(folder).parts[1] not in JAVA:
                    continue
            elif not name.startswith(region + "-"):
                continue
            meta, body = audit.unpack(Path(folder) / (name + ".bin.gz"))
            columns = np.frombuffer(body, "u1").reshape(7, -1)
            offset = 0
            for key, count in meta["tiles"].items():
                result[key] = columns[:, offset : offset + count]
                offset += count
            assert offset == columns.shape[1]
    return result


def small_boxes(data, bounds):
    """Decode cell deltas and dimensions as in src/small-houses.js."""
    high, low, x, y, turn, w, d = data.astype(int)
    cells = (256 * high + low).cumsum()
    return rectangles(
        bounds[0] + cells % 64 * 64 + x / 2,
        bounds[1] + cells // 64 * 64 + y / 2,
        w / 8, d / 8, (turn + 0.5) * np.pi / 128,
    )


def obstacles(path, small=None):
    m, b = audit.unpack(path)
    n = m["count"]
    assert not m.get("packedRoads") and not m.get("planes") and len(b) == 12 * n
    old = np.frombuffer(b, "<i2").reshape(-1, 6)
    houses = boxes(old, m)
    if small is not None:
        houses = np.concatenate((houses, small_boxes(small, m["bounds"])))
    edges = []
    for kind, line in m["roads"]:
        if len(line) >= 4:
            width = WIDTH[kind] if kind < 7 else 9
            edges.append(
                sh.LineString(np.reshape(line, (-1, 2))).buffer(
                    width / 2 + 0.3, quad_segs=3
                )
            )
    for ring in m["water"]:
        if len(ring) >= 6:
            edges.append(sh.Polygon(np.reshape(ring, (-1, 2))).buffer(0))
    return houses, edges


def supplement(m, rows, nearby, stats):
    x, y, w, d, a, h, score = rows.T
    packed = np.rint(
        np.column_stack(
            [
                (x - m["x"]) * 2,
                (y - m["y"]) * 2,
                w * 4,
                d * 4,
                a * 1000,
                np.clip(h, 3, 100) * 10,
            ]
        )
    ).astype("<i2")
    order = np.argsort(-score, kind="stable")
    packed = packed[order]
    shapes = boxes(packed, m)
    good = sh.contains(sh.box(*m["bounds"]), shapes)
    stats["edge"] += int((~good).sum())
    for key, blockers in nearby:
        if not len(blockers):
            continue
        ids = np.flatnonzero(good)
        hits = sh.STRtree(blockers).query(shapes[ids], predicate="intersects")[0]
        bad = ids[np.unique(hits)]
        good[bad] = False
        stats[key] += len(bad)
    # Resolve collisions on the final quantized boxes, with the best score first.
    i, j = sh.STRtree(shapes).query(shapes, predicate="intersects")
    for left, right in sorted(zip(i[i < j], j[i < j])):
        if good[left] and good[right]:
            good[right] = False
            stats["other"] += 1
    return packed[good]


@lru_cache(maxsize=1)
def tile_paths(region):
    paths = {
        k: Path(folder) / (k + ".bin.gz")
        for folder, names in json.loads(Path("src/map-files.json").read_bytes()).items()
        if "/tiles/" in folder
        for k in names.split()
        if k.startswith(region)
    }
    if not region:
        for prefix, folder in folders().items():
            for path in (folder / "tiles").glob("*.bin.gz"):
                paths[prefix + path.name[:-7]] = path
    return paths


def java_layers(city):
    layers = sorted((city / "layers").glob("metro*.bin.gz"))
    overview = city / "map/overview.bin.gz"
    if overview.exists():
        layers.append(overview)
    return layers


def layer_entries(layer, meta):
    if layer.name == "overview.bin.gz":
        return meta["tiles"]
    return [entry for _, entry in meta["tiles"]]


@lru_cache(maxsize=1)
def java_index():
    """Legacy IDs include numbered DKI tiles and unrelated prefixes in one view."""
    from walkways import core

    bounds = {}
    for city in audit.cities:
        if city.parents[1].name in JAVA:
            for layer in java_layers(city.parent):
                for entry in layer_entries(layer, audit.header(layer)):
                    bounds[entry["id"]] = sh.box(*entry["bounds"])
    # These overlays carry paths, trees and ponds instead of building blocks.
    # Guard their extent even when a regular tile covers the same ground.
    parks = ("ancol", "pik1", "pik2", "ragunan", "tmii", "scientia", "aviary", "kebun")
    protected = sh.union_all([core(boundary_only=True), *(bounds[k] for k in parks)])
    return list(bounds), sh.STRtree(list(bounds.values())), protected


def java_groups(entries, rows):
    # Restrict assignment to the owning city. Prefer the smaller clipped tile
    # in overlaps and keep the original candidate order within each group.
    keys = sorted(entries)
    tree = sh.STRtree([sh.box(*entries[k]["bounds"]) for k in keys])
    ids, indexes = tree.query(sh.points(rows[:, :2]), predicate="within")
    areas = sh.area(tree.geometries)
    order = np.lexsort((indexes, areas[indexes], ids))
    first = order[np.unique(ids[order], return_index=True)[1]]
    groups = defaultdict(list)
    for i in first:
        groups[keys[indexes[i]]].append(ids[i])
    return groups


def build_city(slug, region, all_rows, *, check=False, changed=None):
    idx = next(i for i, p in enumerate(audit.cities) if p.parent.name == slug)
    city = audit.cities[idx].parent
    land = meters(boundaries()[idx])
    sh.prepare(land)
    rows = all_rows[sh.contains_xy(land, *all_rows[:, :2].T)]
    java = region == "java"
    layers = java_layers(city) if java else [
        city / "layers" / f"metro-{region}.bin.gz"
    ]
    sources = {path: audit.unpack(path) for path in layers}
    entries = {e["id"]: e for layer, (meta, _) in sources.items() for e in layer_entries(layer, meta)}
    paths = tile_paths("" if java else region)
    small = small_tiles(region)

    @lru_cache(48)
    def load(key):
        return obstacles(paths[key], small.get(key))

    stats = Counter(candidates=len(rows), before=sum(t["count"] for t in entries.values()))
    if java:
        keys, tree, protected = java_index()
        groups = java_groups(entries, rows)
        stats["outside_tiles"] = len(rows) - sum(map(len, groups.values()))
    else:
        groups = defaultdict(list)
        for i, (x, y) in enumerate(rows[:, :2]):
            groups[tile(x, y)].append(i)
    additions = {}
    for group, ids in sorted(groups.items()):
        if java:
            key = group
        else:
            i, j = group
            key = f"{region}{i}-{j}"
            if key not in entries:
                stats["outside_tiles"] += len(ids)
                continue
        m, b = audit.unpack(paths[key])
        assert len(b) == entries[key]["count"] * 12
        old, edges = load(key)
        adjacent = []
        clip = sh.box(*m["bounds"])
        if java:
            neighbors = [keys[n] for n in tree.query(clip.buffer(50))]
            if clip.intersects(protected):
                adjacent.append(protected)
        else:
            neighbors = [
                f"{region}{u}-{v}" for u in range(i - 1, i + 2) for v in range(j - 1, j + 2)
            ]
        for neighbor in neighbors:
            if neighbor == key or neighbor not in paths:
                continue
            houses, ways = load(neighbor)
            adjacent.extend(houses[sh.intersects(clip, houses)])
            if ways:
                adjacent.extend(np.asarray(ways)[sh.intersects(clip, ways)])
            if neighbor in additions:
                adjacent.extend(boxes(additions[neighbor], audit.header(paths[neighbor])))
        more = supplement(
            m,
            rows[ids],
            [("old", old), ("roads_water", edges), ("neighbor", adjacent)],
            stats,
        )
        if not len(more):
            continue
        stats["added"] += len(more)
        additions[key] = more
    load.cache_clear()
    stats["tiles"] = len(additions)
    if check and additions:
        raise ValueError(f"{slug}: {stats['added']} buildings still missing")
    for key, more in additions.items():
        path = paths[key]
        m, b = audit.unpack(path)
        stats["old_bytes"] += path.stat().st_size
        m["count"] += len(more)
        entries[key]["count"] = m["count"]
        write(path, m, b + more.tobytes(), True)
        stats["new_bytes"] += path.stat().st_size
    for layer, (meta, body) in sources.items():
        modified = additions.keys() & {e["id"] for e in layer_entries(layer, meta)}
        if not modified:
            continue
        if layer.name == "overview.bin.gz":
            mask = overview_mask(meta, meta["grid"], paths.get)
            pixels = np.frombuffer(body, "u1").reshape(mask.shape).copy()
            np.maximum(pixels[:, :, 0], mask[:, :, 0], out=pixels[:, :, 0])
            write(layer, meta, pixels.tobytes())
            continue
        if java:
            # The Jakarta overview stores its two channels in separate planes.
            # Update all affected views together after the tile pass.
            write(layer, meta, body)
            if changed is not None:
                changed[layer.name].update(modified)
            continue
        # Only raise the built-up channel. Preserve water and transport.
        grid = audit.header(Path("src/views") / layer.name)["grid"]
        mask = overview_mask({"tiles": list(entries.values())}, grid, paths.get)
        result = bytearray(body)
        start = 0
        for x, y, w, h in meta["blocks"]:
            pixels = np.frombuffer(result, "u1", count=w * h * 2, offset=start).reshape(
                h, w, 2
            )
            pixels[:, :, 0] = np.maximum(pixels[:, :, 0], mask[y : y + h, x : x + w, 0])
            start += w * h * 2
        assert start == len(body)
        write(layer, meta, result)
    print(slug, dict(stats), flush=True)
    return stats


def update_java_overviews(changed):
    """Raise density from modified tiles, preserving existing roads and water."""
    from PIL import Image, ImageFilter

    paths = tile_paths("")
    for name, keys in changed.items():
        view = audit.header(Path("src/views") / name)
        w, h, x0, y0, step = view["grid"]
        counts = np.zeros((h, w), dtype=np.uint16)
        for key in keys:
            m, body = audit.unpack(paths[key])
            if m.get("island"):
                continue
            blocks = np.frombuffer(body, "<i2").reshape(-1, 6)
            x = ((m["x"] + blocks[:, 0] / 2 - x0) / step).astype(int)
            y = ((m["y"] + blocks[:, 1] / 2 - y0) / step).astype(int)
            inside = (x >= 0) & (x < w) & (y >= 0) & (y < h)
            np.add.at(counts, (y[inside], x[inside]), 1)
        density = Image.fromarray(np.minimum(counts * 65, 255).astype("u1"))
        values = np.asarray(density.filter(ImageFilter.GaussianBlur(1.7))) // 8 * 8
        # build-map-layers copies each source block as a span of the encoded
        # byte raster. In metro.bin.gz density occupies its first half.
        if view.get("planes"):
            values = values.reshape(h // 2, w * 2)
        for layer in Path("regions").glob(f"*/*/layers/{name}"):
            meta, body = audit.unpack(layer)
            result = bytearray(body)
            start = 0
            for x, y, width, height in meta["blocks"]:
                pixels = np.frombuffer(result, "u1", width * height * 2, start).reshape(height, -1)
                start += pixels.size
                if view.get("planes"):
                    patch = values[y:y + height, 2 * x:2 * (x + width)]
                    pixels = pixels[:len(patch)]
                else:
                    patch = values[y:y + height, x:x + width]
                    pixels = pixels[:, ::2]
                np.maximum(pixels, patch, out=pixels)
            assert start == len(body)
            if result != body:
                write(layer, meta, result)


def island_region(city):
    """NTB and NTT have multiple island views. Ignore empty border layers."""
    layers = [
        layer for layer in (city / "layers").glob("metro-*.bin.gz")
        if audit.header(layer)["tiles"]
    ]
    if len(layers) != 1:
        raise ValueError(f"{city}: expected one populated metro layer, found {layers}")
    return layers[0].name.removeprefix("metro-").removesuffix(".bin.gz")


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser()
    parser.add_argument("--fetch", action="store_true")
    area = parser.add_mutually_exclusive_group()
    areas = {
        "lampung-riau": {"lampung": "lampung", "riau": "riau"},
        "sumatra": SUMATRA,
        "kalimantan": KALIMANTAN,
        "sulawesi": SULAWESI,
        "maluku-papua": MALUKU_PAPUA,
        "bali-nusa-tenggara": BALI_NUSA_TENGGARA,
        "java": JAVA,
    }
    for flag, name, description in [
        ("--provinces", "lampung-riau", "Lampung and Riau"),
        ("--sumatra", "sumatra", "the other eight Sumatra provinces"),
        ("--kalimantan", "kalimantan", "all five Kalimantan provinces"),
        ("--sulawesi", "sulawesi", "all six Sulawesi provinces"),
        ("--maluku-papua", "maluku-papua", "all eight Maluku and Papua provinces"),
        ("--bali-nusa-tenggara", "bali-nusa-tenggara", "Bali, NTB and NTT"),
        ("--java", "java", "all six Java provinces"),
    ]:
        area.add_argument(
            flag, dest="area", action="store_const", const=name, help="Process " + description
        )
    parser.add_argument(
        "--check",
        action="store_true",
        help="Verify that a second pass would add no buildings",
    )
    args = parser.parse_args()
    if args.area:
        regions = areas[args.area]
        PILOTS = {
            path.parent.name: regions[path.parents[1].name] or island_region(path.parent)
            for path in audit.cities
            if path.parents[1].name in regions
        }
        CACHE = audit.ROOT / args.area
        CACHE.mkdir(exist_ok=True)
    if args.fetch:
        fetch()
    files = candidate_files()
    if args.area == "java":
        batches = city_batches(files)
    else:
        rows = np.vstack([np.load(path) for path in files])
        batches = ((slug, rows) for slug in PILOTS)
    changed = defaultdict(set)
    result = {
        slug: build_city(slug, PILOTS[slug], batch, check=args.check, changed=changed)
        for slug, batch in batches
    }
    if not args.check:
        update_java_overviews(changed)
        (CACHE / "results.json").write_text(json.dumps(result, indent=2))
