"""Apply one contiguous Geofabrik Indonesia diff, with a reversible OSM identity ledger."""

import argparse
import gzip
import json
import os
import re
import struct
import subprocess
import xml.etree.ElementTree as ET
import zlib
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from datetime import UTC, datetime
from pathlib import Path

import shapely as sh
from osm_feed import fetch, state
from osm_increment import (
    KX,
    KY,
    ROADS,
    X,
    Y,
    bounds,
    find_tiles,
    footprint,
    index_entry,
    pack,
    parts,
    points,
    read,
    rectangle,
    tile,
)
from squeeze import pack as pack_overview

STATE = Path("osm/daily.json.gz")
NATIONAL = Path("data/java.bin.gz")
HISTORY = Path("src/osm-history.json")
CACHE = Path("raw/osm-feed")
OUT = Path("raw/osm-daily")
KINDS = {
    "school": "campus",
    "university": "campus",
    "hospital": "health",
    "clinic": "health",
    "pharmacy": "health",
    "marketplace": "market",
    "fuel": "fuel",
    "bus_station": "transit",
    "townhall": "office",
    "library": "culture",
    "college": "campus",
    "police": "office",
}
WORKERS = 4


class Review(Exception):
    """The source cannot be safely reconciled with this tile."""


def next_diff(last, preflight=None):
    latest, _ = state(preflight.read_bytes() if preflight else fetch("state.txt"))
    if last > latest:
        raise ValueError("Feed is behind local cursor")
    if latest == last:
        return None
    number = last + 1 if last else latest
    digits = f"{number:09d}"
    name = "/".join([digits[:3], digits[3:6], digits[6:]])
    actual, stamp = state(fetch(name + ".state.txt"))
    if actual != number:
        raise ValueError("Unexpected sequence")
    CACHE.mkdir(parents=True, exist_ok=True)
    path = CACHE / f"{number}.osc.gz"
    if path.exists():
        try:
            parse(path.read_bytes())
        except (gzip.BadGzipFile, EOFError, zlib.error, ET.ParseError, ValueError):
            path.unlink()
    if not path.exists():
        data = fetch(name + ".osc.gz")
        parse(data)
        pending = path.with_suffix(".part")
        pending.write_bytes(data)
        pending.replace(path)
    for previous in CACHE.glob("*.osc.gz"):
        if previous.name != path.name:
            previous.unlink()
    return number, stamp, path.read_bytes()


def parse(data):
    if len(data) > 50_000_000:
        raise ValueError("Oversize diff")
    import io

    with gzip.GzipFile(fileobj=io.BytesIO(data)) as stream:
        xml = stream.read(150_000_001)
    if len(xml) > 150_000_000 or b"<!DOCTYPE" in xml.upper():
        raise ValueError("Invalid feed")
    root = ET.fromstring(xml)
    if root.tag != "osmChange" or not len(root):
        raise ValueError("Expected nonempty osmChange")
    return root


def point(el):
    lon, lat = float(el.attrib["lon"]), float(el.attrib["lat"])
    if not (94.5 <= lon <= 141.1 and -11.2 <= lat <= 6.3):
        raise Review("outside coverage")
    return [round((lon - X) * KX, 3), round((lat - Y) * KY, 3)]


def objects(root, known, issues):
    edits = {}
    positions = {}
    for group in root:
        if group.tag not in ("create", "modify", "delete"):
            raise ValueError("Unknown OSM operation")
        for el in group:
            key = el.tag[0] + str(int(el.attrib["id"]))
            version = int(el.attrib["version"])
            if key in edits and edits[key][0] >= version:
                continue
            edits[key] = version, group.tag, el
            if el.tag == "node":
                try:
                    positions[key[1:]] = point(el) if group.tag != "delete" else None
                except Review:
                    positions[key[1:]] = None
    # A moved node need not create a new version of its parent way.
    for key, old in known.items():
        if key.startswith("w") and any(ref in positions for ref in old["refs"]):
            edits.setdefault(key, (old["version"], "move", None))
    for key, (version, op, el) in edits.items():
        old = known.get(key)
        if old and op != "move" and version <= old["version"]:
            continue
        if old and old.get("held"):
            issues[key] = "previous unresolved change"
            continue
        if op == "delete":
            if old:
                yield key, None
            else:
                issues[key] = "unindexed deletion"
            continue
        if key.startswith("r"):
            issues[key] = "relation needs source rebuild"
            continue
        tags = (
            old["tags"]
            if el is None
            else {
                t.get("k"): t.get("v")
                for t in el.findall("tag")
                if t.get("k")
                in (
                    "amenity",
                    "place",
                    "building",
                    "highway",
                    "name",
                    "waterway",
                    "natural",
                    "water",
                    "landuse",
                    "bridge",
                    "tunnel",
                    "layer",
                    "area",
                    "aeroway",
                    "railway",
                )
            }
        )
        if not old and not tags:
            if key.startswith("w") and op == "modify":
                issues[key] = "unindexed way"
            continue
        if not old and op != "create":
            issues[key] = "unindexed modification"
            continue
        if not old and version != 1:
            issues[key] = "missing earlier version"
            continue
        refs = (
            old["refs"] if el is None else [n.attrib["ref"] for n in el.findall("nd")]
        )
        if key.startswith("n"):
            refs = [key[1:]]
        previous = dict(zip(old["refs"], old["coords"])) if old else {}
        coords = [positions.get(ref, previous.get(ref)) for ref in refs]
        if not coords or None in coords:
            issues[key] = "incomplete node geometry"
            continue
        yield key, {"version": version, "refs": refs, "coords": coords, "tags": tags}


def pieces(record):
    tags = record["tags"]
    coords = record["coords"]
    if {"layer", "area", "bridge", "tunnel", "aeroway", "railway"} & tags.keys():
        raise Review("transport or special geometry")
    name = " ".join(tags.get("name", "").split())
    if len(name) > 100 or re.search(r"[<>\x00-\x1f]", name):
        raise Review("invalid label")
    if len(coords) == 1:
        kind = KINDS.get(tags.get("amenity"))
        if tags.get("place") in ("village", "hamlet", "suburb", "neighbourhood"):
            kind = "city"
        if not kind or not name:
            raise Review("unsupported point")
        return "places", [
            (tile(*coords[0]), "places", sh.Point(coords[0]), [name, kind])
        ]
    poly = len(coords) >= 4 and coords[0] == coords[-1]
    if poly and tags.get("building", "no") != "no":
        geom = sh.Polygon(coords)
        if not geom.is_valid or geom.area > 5000:
            raise Review("invalid or large building")
        a, b, c, d = geom.bounds
        return "buildings", [(tile((a + c) / 2, (b + d) / 2), "blocks", geom, None)]
    if poly and (tags.get("natural") == "water" or tags.get("waterway") == "riverbank"):
        geom = sh.Polygon(coords)
        if (
            not geom.is_valid
            or geom.area > 50000
            or tile(*geom.bounds[:2]) != tile(*geom.bounds[2:])
        ):
            raise Review("large or complex water body")
        return "water", [(tile(*geom.bounds[:2]), "water", geom, None)]
    code = ROADS.get(tags.get("highway"))
    if tags.get("waterway") in ("river", "canal", "stream"):
        code = 8
    if code not in (5, 6, 8):
        raise Review("main road or unsupported way")
    geom = sh.LineString(coords)
    if not geom.is_simple or not 2 <= geom.length <= 4000:
        raise Review("invalid or long way")
    a, b, c, d = geom.bounds
    i, j = tile(a, d)
    u, v = tile(c, b)
    rows = []
    for x in range(i, u + 1):
        for y in range(j, v + 1):
            for part in parts(sh.clip_by_rect(geom, *bounds(x, y)), "LineString"):
                if part.length < 2:
                    raise Review("short border fragment")
                rows.append(((x, y), "roads", part, code))
    if name and code == 5:
        mid = geom.interpolate(0.5, normalized=True)
        rows.append((tile(mid.x, mid.y), "places", mid, [name, "landmark"]))
    return ("water" if code == 8 else "roads"), rows


def shape(meta, field, row):
    if field == "blocks":
        return rectangle(meta, row)
    if field == "places":
        return sh.Point(row[1], -row[2])
    line = row[1] if field == "roads" else row
    pts = list(zip(line[::2], line[1::2]))
    return sh.Polygon(pts) if field == "water" else sh.LineString(pts)


def encode(meta, field, geom, extra):
    if field == "blocks":
        block = footprint(list(geom.exterior.coords), 0, meta["x"], meta["y"])
        if not block:
            raise Review("unrepresentable footprint")
        return list(struct.unpack("<6h", block))
    if field == "places":
        return [
            extra[0],
            round(geom.x),
            -round(geom.y),
            extra[1],
            4 if extra[1] == "landmark" else 3,
        ]
    if field == "water":
        return points(geom.exterior.coords)
    return [extra, points(geom.coords)]


class Detail:
    def __init__(self, path, meta, body, entry, layer):
        self.path, self.meta, self.entry, self.layer = path, meta, entry, layer
        self.rows = {"blocks": [list(row) for row in struct.iter_unpack("<6h", body)]}
        for field in ("roads", "water", "places"):
            self.rows[field] = meta.get(field, [])
        self.new = []
        self.removed = set()
        self.dirty = False
        self.tree = None
        self.transport = sh.STRtree(
            [
                shape(meta, "roads", row)
                for row in self.rows["roads"]
                if row[0] in (0, 1, 7)
            ]
        )

    def spatial(self):
        if self.tree is None:
            self.existing = [
                (field, id(row), shape(self.meta, field, row))
                for field, rows in self.rows.items()
                for row in rows
                if len(row)
            ]
            self.tree = sh.STRtree([g for _, _, g in self.existing])

    def check(self, field, geom, skip):
        if len(self.transport.query(geom, predicate="dwithin", distance=10)):
            raise Review("major transport corridor")
        self.spatial()
        nearby = [
            self.existing[i]
            for i in self.tree.query(geom.buffer(30 if field == "places" else 3))
        ]
        for kind, identity, g in nearby + self.new:
            if identity in skip or identity in self.removed:
                continue
            if field == "places" or kind == "places":
                if field == kind and geom.distance(g) < 20:
                    raise Review("existing place nearby")
            elif field == kind == "roads":
                if g.hausdorff_distance(geom) < 2 or g.buffer(1).intersection(
                    geom
                ).length > max(4, geom.length * 0.6):
                    raise Review("overlapping line")
            elif g.distance(geom) < (2 if "roads" in (kind, field) else 0.1):
                raise Review("overlapping footprint or water")

    def serialize(self):
        meta = self.meta
        meta["count"] = self.entry["count"] = len(self.rows["blocks"])
        for name in ("roads", "places", "water"):
            if self.rows[name] or name in meta:
                meta[name] = self.rows[name]
        self.entry["roads"] = sum(k < 7 for k, _ in self.rows["roads"])
        body = b"".join(struct.pack("<6h", *b) for b in self.rows["blocks"])
        return self.path, pack(meta, body, True)


def load(keys, root):
    matches = find_tiles(root, keys)
    indexes = {}
    result = {}

    def decode(key):
        path = matches[key][0]
        return key, path, read(path)

    with ThreadPoolExecutor(WORKERS) as pool:
        for key, path, (meta, body) in pool.map(
            decode, [k for k in keys if len(matches[k]) == 1]
        ):
            record = index_entry(key, path, meta, body, indexes)
            if record:
                layer, entry, _ = record
                result[key] = Detail(path, meta, body, entry, layer)
    return result, indexes


def reconcile(old, record, rows, tiles, protected):
    remove, add = [], []
    for xy, field, row in (old or {}).get("rows", []):
        t = tiles.get(tuple(xy))
        if not t or t.rows[field].count(row) != 1:
            raise Review("source geometry drift")
        if field == "roads" and (t.entry.get("grades") or t.entry.get("flow")):
            raise Review("indexed transport metadata")
        actual = t.rows[field][t.rows[field].index(row)]
        if len(protected.query(shape(t.meta, field, row), predicate="intersects")):
            raise Review("protected model")
        remove.append((t, field, actual))
    skip = {id(row) for _, _, row in remove}
    for xy, field, geom, extra in rows:
        t = tiles.get(xy)
        if not t:
            raise Review("unsupported or ambiguous tile")
        row = encode(t.meta, field, geom, extra)
        rendered = shape(t.meta, field, row)
        if not rendered.is_valid or rendered.is_empty:
            raise Review("invalid packed shape")
        if len(protected.query(rendered, predicate="intersects")):
            raise Review("protected model")
        t.check(field, rendered, skip)
        add.append((t, field, row, rendered))
    for t, field, row in remove:
        t.rows[field].remove(row)
        t.removed.add(id(row))
        t.dirty = True
    for t, field, row, geom in add:
        t.rows[field].append(row)
        t.new.append((field, id(row), geom))
        t.dirty = True
    if record is not None:
        record["rows"] = [
            [list(xy), field, row]
            for (xy, field, _, _), (_, _, row, _) in zip(rows, add)
        ]


def update_totals(dirty, outputs, national):
    # Only the counters change. Keep the packed coastline and density grid.
    changes = {}
    for detail in dirty:
        if detail.layer.name == "metro.bin.gz":
            continue  # The initial metro is not in the national region list.
        if detail.layer.name == "overview.bin.gz":
            region = json.loads((detail.layer.parents[1] / "area.json").read_bytes())[
                "id"
            ]
        else:
            region = detail.layer.name.removeprefix("metro-").removesuffix(".bin.gz")
        delta = changes.setdefault(region, Counter())
        delta["count"] += len(detail.rows["blocks"]) - detail.entry["count"]
        delta["roads"] += (
            sum(k < 7 for k, _ in detail.rows["roads"]) - detail.entry["roads"]
        )
    if not any(any(delta.values()) for delta in changes.values()):
        return
    meta, grid = read(national)
    regions = {part["id"]: part for part in meta["regions"]}
    for region, delta in changes.items():
        for key, change in delta.items():
            regions[region][key] += change
    header = json.dumps(meta, separators=(",", ":")).encode()
    outputs[national] = pack_overview(struct.pack("<I", len(header)) + header + grid)


def process(xml, ledger, protected, root=Path("regions"), *, national=None):
    issues = {}
    proposed = {}
    keys = set()
    for key, record in objects(xml, ledger, issues):
        try:
            category, rows = pieces(record) if record else ("deleted", [])
            if record and key in ledger:
                prior = ledger[key]
                if category != pieces(prior)[0]:
                    raise Review("feature type changed")
                if (
                    sh.MultiPoint(prior["coords"]).hausdorff_distance(
                        sh.MultiPoint(record["coords"])
                    )
                    > 100
                ):
                    raise Review("large displacement")
            if record and not rows:
                raise Review("empty geometry")
            keys.update(xy for xy, _, _, _ in rows)
            keys.update(tuple(xy) for xy, _, _ in ledger.get(key, {}).get("rows", []))
            proposed[key] = (record, category, rows)
        except Review as error:
            issues[key] = str(error)
    if len(keys) > 3000:
        raise ValueError("National batch exceeds 3000 tiles")
    tiles, indexes = load(sorted(keys), root) if keys else ({}, {})
    stats = Counter()
    approved = []
    for key, (record, category, rows) in proposed.items():
        old = ledger.get(key)
        try:
            reconcile(old, record, rows, tiles, protected)
        except Review as error:
            issues[key] = str(error)
            continue
        stats["modified" if old and record else category] += 1
        if record:
            ledger[key] = record
        else:
            del ledger[key]
        approved.append(key)
    # A later node-only move cannot safely reuse stale parent references.
    for key in issues.keys() & ledger.keys():
        ledger[key]["held"] = True
    dirty = [t for t in tiles.values() if t.dirty]
    outputs = {}
    if national is not None:
        update_totals(dirty, outputs, national)
    with ThreadPoolExecutor(WORKERS) as pool:
        outputs.update(pool.map(Detail.serialize, dirty))
    for layer in {t.layer for t in dirty}:
        outputs[layer] = pack(*indexes[layer])
    stats["tiles"] = len(dirty)
    cities = sorted(
        {
            json.loads((t.layer.parents[1] / "city.json").read_bytes())["name"]
            for t in dirty
        }
    )
    return outputs, dict(stats), cities, issues, approved


def encode_state(cursor, ledger, paths):
    return gzip.compress(
        json.dumps(
            {
                "sequence": cursor,
                "objects": ledger,
                "paths": sorted(map(Path.as_posix, paths)),
            },
            sort_keys=True,
            separators=(",", ":"),
        ).encode(),
        mtime=0,
    )


def protected_areas():
    boxes = json.loads(subprocess.check_output(["node", "tools/osm-protected.mjs"]))
    if not boxes:
        raise ValueError("No protected sites loaded")
    return sh.STRtree([sh.box(*row) for row in boxes])


def rollback(saved):
    # Restore only the most recent daily batch. Refuse any later manual changes.
    def git(*args):
        return subprocess.check_output(["git", *args])

    rev = (
        os.environ.get("OSM_REV")
        or git("log", "-1", "--first-parent", "--format=%H", "--", str(STATE))
        .decode()
        .strip()
    )
    if not rev or not saved.get("paths"):
        raise ValueError("No reversible daily changes")
    if (
        not re.fullmatch("[0-9a-f]{40}", rev)
        or git("show", rev + ":" + STATE.as_posix()) != STATE.read_bytes()
    ):
        raise ValueError("Cannot verify last sync commit")
    result = {}
    for file in saved["paths"]:
        path = Path(file)
        if (
            path.is_absolute()
            or ".." in path.parts
            or (path.parts[0] != "regions" and path != NATIONAL)
            or not file.endswith(".bin.gz")
        ):
            raise ValueError("Unexpected rollback path")
        if git("show", rev + ":" + file) != path.read_bytes():
            raise ValueError("Later changes in " + file)
        result[path] = git("show", rev + "^1:" + file)
    previous = git("ls-tree", rev + "^1", "--", STATE.as_posix())
    old = (
        json.loads(gzip.decompress(git("show", rev + "^1:" + STATE.as_posix())))[
            "objects"
        ]
        if previous
        else {}
    )
    # Keep the cursor: do not silently replay a reverted diff tomorrow.
    result[STATE] = encode_state(saved["sequence"], old, [])
    return result


def render_preview(outputs, original=Path.read_bytes):
    # The diagrams compare the exact encoded rows, including removed objects.
    from html import escape

    comparisons = []

    def rows(data):
        raw = gzip.decompress(data)
        end = 4 + int.from_bytes(raw[:4], "little")
        meta = json.loads(raw[4:end])
        result = {}
        for field in ("blocks", "roads", "places", "water"):
            values = (
                struct.iter_unpack("<6h", raw[end:])
                if field == "blocks"
                else meta.get(field, [])
            )
            for row in values:
                result[(field, json.dumps(row))] = shape(meta, field, row)
        return result

    with (OUT / "index.html").open("w", encoding="utf8") as page:
        page.write(
            '<!doctype html><meta charset="utf-8"><title>INDOMAP · OSM</title><style>body{font:15px system-ui;margin:auto;max-width:1040px;padding:16px;color:#163533}svg{width:49%;background:#eff4ed}section{border-top:1px solid #abc;padding:10px 0}input{padding:8px;width:90%}</style><p>© OpenStreetMap contributors · Geofabrik · ODbL</p>'
        )
        page.write('<h1>Perubahan petak OSM</h1><p>Merah menunjukkan objek lama, hijau menunjukkan objek baru. Abu-abu tetap sama.</p>'
                   '<input type="search" aria-label="Cari kota atau petak" placeholder="Cari kota atau petak">')
        for path, data in sorted(outputs.items()):
            if "tiles" not in path.parts:
                continue
            before, after = rows(original(path)), rows(data)
            diff = before.keys() ^ after.keys()
            if not diff:
                continue
            x, y, right, top = sh.union_all(
                [before[k] if k in before else after[k] for k in diff]
            ).bounds
            span = max(right - x, top - y, 80) * 1.2
            left, bottom = (x + right - span) / 2, (y + top - span) / 2
            frame = sh.box(left, bottom, left + span, bottom + span)
            # Reuse the preview extent. Keep the sync log bounded and never ship raw tiles.
            def traces(scene, keys):
                items = []
                for key in keys:
                    g = scene[key]
                    if not g.intersects(frame):
                        continue
                    g = g.simplify(span / 900)
                    pts = g.exterior.coords if g.geom_type == "Polygon" else g.coords
                    items.append([key[0], [v for a, b in pts for v in (
                        round((a-left)*400/span), round(400-(b-bottom)*400/span)
                    )]])
                return items

            folder = path.parents[2]
            info = folder / "city.json"
            city = json.loads(info.read_bytes())["name"] if info.exists() else folder.name
            if len(comparisons) < 64:
                same = sorted(before.keys() & after.keys(), key=lambda k: (
                    before[k].distance(frame.centroid), k
                ))[:32]
                sample = [city, path.name.split(".")[0], traces(before, same),
                          traces(before, sorted(before.keys()-after.keys())),
                          traces(after, sorted(after.keys()-before.keys()))]
                if len(json.dumps(sample)) < 16000:
                    comparisons.append(sample)
            page.write(f"<section><h3>{escape(city)} ? {escape(path.stem)}</h3>"
                       f"<p>{len(before.keys()-after.keys())} bentuk lama ? {len(after.keys()-before.keys())} bentuk baru</p>")
            for title, scene, tint in [
                ("Sebelum", before, "#bc412d"),
                ("Sesudah", after, "#007961"),
            ]:
                page.write(f'<svg viewBox="0 0 400 420"><title>{title}</title>')
                for key, g in scene.items():
                    if not g.intersects(frame):
                        continue
                    color = tint if key in diff else "#9aabae"
                    if g.geom_type == "Point":
                        page.write(
                            f'<circle cx="{(g.x - left) * 400 / span}" cy="{400 - (g.y - bottom) * 400 / span}" r="5" fill="{color}"/>'
                        )
                    else:
                        poly = g.geom_type == "Polygon"
                        pts = g.exterior.coords if poly else g.coords
                        vertices = " ".join(
                            f"{(a - left) * 400 / span:.1f},{400 - (b - bottom) * 400 / span:.1f}"
                            for a, b in pts
                        )
                        fill = color if poly else "none"
                        page.write(
                            f'<polyline points="{vertices}" stroke="{color}" stroke-width="2" fill="{fill}"/>'
                        )
                page.write(f'<text x="10" y="415">{title}</text></svg>')
            page.write("</section>")
        page.write("""<script>
const search=document.querySelector('input'),rows=document.querySelectorAll('section');
if(!rows.length)search.replaceWith('Tidak ada perubahan geometri.');
search.oninput=()=>rows.forEach(row=>row.hidden=!row.querySelector('h3').textContent.toLowerCase().includes(search.value.toLowerCase()));
</script>""")
    return comparisons


def history_bytes(history):
    # One line per tile keeps automated PRs readable.
    rows = []
    for entry in history:
        meta = dict(entry)
        scenes = meta.pop("comparison", [])
        text = json.dumps(meta, ensure_ascii=False, indent=2)
        if scenes:
            data = ",\n".join("    " + json.dumps(scene, ensure_ascii=False, separators=(",", ":"))
                              for scene in scenes)
            text = text[:-2] + ',\n  "comparison": [\n' + data + "\n  ]\n}"
        rows.append("\n".join("  " + line for line in text.split("\n")))
    return ("[\n" + ",\n".join(rows) + "\n]\n").encode()


def automatic(undo, stats, accepted):
    return (
        not undo
        and not stats.get("deleted")
        and stats["tiles"] <= 200
        and len(accepted) <= 500
    )


def run(apply=False, undo=False, preflight=None):
    OUT.mkdir(parents=True, exist_ok=True)
    history = json.loads(HISTORY.read_bytes())
    saved = (
        json.loads(gzip.decompress(STATE.read_bytes()))
        if STATE.exists()
        else {"sequence": 0, "objects": {}}
    )
    if saved["sequence"] != (history[0]["sequence"] if history else 0):
        raise ValueError("History does not match cursor")
    if undo:
        outputs = rollback(saved)
        sequence = saved["sequence"]
        stamp = datetime.now(UTC).isoformat()
        stats = {"tiles": sum("tiles" in p.parts for p in outputs)}
        cities = history[0]["cities"]
        issues, accepted = {}, []
    else:
        feed = next_diff(saved["sequence"], preflight)
        if not feed:
            for name in ("review.json", "index.html"):
                (OUT / name).unlink(missing_ok=True)
            (OUT / "summary.md").write_text(
                "Tidak ada pembaruan OSM baru.", encoding="utf8"
            )
            return
        sequence, stamp, data = feed
        ledger = saved["objects"]
        outputs, stats, cities, issues, accepted = process(
            parse(data), ledger, protected_areas(), national=NATIONAL
        )
        outputs[STATE] = encode_state(sequence, ledger, outputs)
    run_id = os.environ.get("GITHUB_RUN_ID", "")
    row = dict(
        sequence=sequence, time=stamp, run=run_id, rollback=undo, cities=cities, **stats
    )
    row["comparison"] = render_preview(outputs)
    for previous in history:
        previous.pop("comparison", None)
    outputs[HISTORY] = history_bytes([row, *history[:29]])
    auto = automatic(undo, stats, accepted)
    lines = [
        f"## INDOMAP · OSM #{sequence}",
        stamp,
        "",
        "© OpenStreetMap contributors · Geofabrik Indonesia",
        "",
        "Pemulihan"
        if undo
        else f"{len(accepted)} objek diterima · {len(issues)} untuk tinjauan terpisah",
        "",
        *[f"- {key}: {value}" for key, value in stats.items()],
        "",
        "### Ditahan",
    ]
    lines.extend(
        f"- {reason}: {count}"
        for reason, count in Counter(issues.values()).most_common()
    )
    (OUT / "summary.md").write_text("\n".join(lines) + "\n", encoding="utf8")
    (OUT / "review.json").write_text(
        json.dumps(
            {
                "accepted": accepted,
                "held": issues,
                "areas": cities,
                "files": [p.as_posix() for p in outputs],
            },
            indent=2,
        ),
        encoding="utf8",
    )
    print(sequence, stats, "held", len(issues), "auto", auto)
    if apply:
        for path, content in outputs.items():
            path.parent.mkdir(parents=True, exist_ok=True)
            temp = path.with_suffix(path.suffix + ".tmp")
            temp.write_bytes(content)
            temp.replace(path)
        if os.environ.get("GITHUB_OUTPUT"):
            with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf8") as stream:
                print(f"sequence={sequence}\nauto={str(auto).lower()}", file=stream)


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--apply", action="store_true")
    cli.add_argument("--rollback", action="store_true")
    cli.add_argument("--preflight", type=Path, help="Validated state.txt from this job")
    args = cli.parse_args()
    run(args.apply, args.rollback, args.preflight)
