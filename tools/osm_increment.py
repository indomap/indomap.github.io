"""Preview or apply additive OSM changes to existing INDOMAP z14 detail tiles."""

import argparse
import gzip
import json
import re
import struct
import xml.etree.ElementTree as ET
from collections import defaultdict
from pathlib import Path
from urllib.request import Request, urlopen

import shapely as sh
from build_sumatra import KX, KY, X, Y, bounds, footprint, tile
from extract_sumatra import ROADS
from region_tiles import parts, points
from shapely.affinity import rotate


def issue_ids(body):
    line = re.search(
        r"^OSM changesets: ([1-9]\d{0,11}(?:, [1-9]\d{0,11}){0,4})\r?$", body, re.MULTILINE
    )
    if not line:
        raise ValueError("No valid OSM changesets field")
    return line[1].split(", ")


def download(number):
    if not re.fullmatch(r"[1-9][0-9]{0,11}", number):
        raise ValueError("Expected a changeset number")
    url = f"https://api.openstreetmap.org/api/0.6/changeset/{number}/download"
    request = Request(
        url,
        headers={
            "User-Agent": "INDOMAP/1.0 (+https://github.com/indomap/indomap.github.io)"
        },
    )
    with urlopen(request, timeout=40) as response:
        data = response.read(8_000_001)
    if len(data) > 8_000_000:
        raise ValueError("Changeset too large for incremental processing")
    return data


def changes(documents, review):
    nodes, ways = {}, {}
    for raw in documents:
        if len(raw) > 8_000_000 or b"<!DOCTYPE" in raw.upper():
            raise ValueError("Unsupported XML")
        root = ET.fromstring(raw)
        if root.tag != "osmChange":
            raise ValueError("Expected osmChange")
        for group in root:
            for item in group:
                key = int(item.attrib["id"])
                if item.tag == "node":
                    if group.tag != "create":
                        review.add(f"node {key}: {group.tag} requires source rebuild")
                        nodes[key] = None
                    elif key not in nodes:
                        lon, lat = float(item.attrib["lon"]), float(item.attrib["lat"])
                        if 94.5 <= lon <= 141.1 and -11.2 <= lat <= 6.3:
                            nodes[key] = ((lon - X) * KX, (lat - Y) * KY)
                elif item.tag == "way":
                    if group.tag != "create":
                        review.add(f"way {key}: {group.tag} requires source rebuild")
                        ways[key] = None
                    else:
                        ways.setdefault(key, item)
                else:
                    review.add(f"relation {key}: manual review")
    buckets = defaultdict(list)
    for key, way in ways.items():
        if way is None:
            continue
        tags = {t.get("k"): t.get("v") for t in way.findall("tag")}
        coords = [nodes.get(int(n.attrib["ref"])) for n in way.findall("nd")]
        if len(coords) < 2 or None in coords:
            review.add(f"way {key}: missing nodes")
            continue
        if (
            tags.get("building", "no") != "no"
            and len(coords) >= 4
            and coords[0] == coords[-1]
        ):
            geom, kind = sh.Polygon(coords), 9
        elif tags.get("highway") in ROADS and not set(tags).intersection(
            {"bridge", "tunnel", "layer", "area"}
        ):
            geom, kind = sh.LineString(coords), ROADS[tags["highway"]]
        else:
            review.add(f"way {key}: unsupported geometry")
            continue
        if not geom.is_valid:
            review.add(f"way {key}: invalid geometry")
            continue
        west, south, east, north = geom.bounds
        if kind == 9:
            buckets[tile((west + east) / 2, (south + north) / 2)].append(
                (key, kind, geom)
            )
            continue
        a, b = tile(west, north)
        c, d = tile(east, south)
        if (c - a + 1) * (d - b + 1) > 64:
            raise ValueError("Use the regional builder for large changes")
        for i in range(a, c + 1):
            for j in range(b, d + 1):
                for segment in parts(
                    sh.clip_by_rect(geom, *bounds(i, j)), "LineString"
                ):
                    if segment.length >= 2:
                        buckets[i, j].append((key, kind, segment))
    if len(buckets) > 64:
        raise ValueError("More than 64 affected tiles")
    return buckets


def read(path):
    raw = gzip.decompress(path.read_bytes())
    end = 4 + int.from_bytes(raw[:4], "little")
    return json.loads(raw[4:end]), raw[end:]


def pack(meta, body, align=False):
    header = json.dumps(meta, separators=(",", ":")).encode()
    if align and len(header) % 2:
        header += b" "
    return gzip.compress(
        struct.pack("<I", len(header)) + header + body, compresslevel=6, mtime=0
    )


def rectangle(meta, row):
    dx, dy, w, d, angle, _ = row
    x, y = meta["x"] + dx / 2, meta["y"] + dy / 2
    return rotate(
        sh.box(x - w / 8, y - d / 8, x + w / 8, y + d / 8),
        angle / 1000,
        use_radians=True,
    )


def update(meta, body, items, review, rejected):
    houses = [rectangle(meta, row) for row in struct.iter_unpack("<6h", body)]
    roads = [
        sh.LineString(list(zip(line[::2], line[1::2])))
        for _, line in meta["roads"]
        if len(line) >= 4
    ]
    polygons = [
        sh.Polygon(list(zip(p[::2], p[1::2])))
        for p in meta.get("water", [])
        if len(p) >= 6
    ]
    before = houses + roads
    added = []
    tree = sh.STRtree(before + polygons)
    for key, kind, geom in sorted(items, key=lambda item: item[1]):
        if kind == 9:
            data = footprint(list(geom.exterior.coords), 0, meta["x"], meta["y"])
            if not data:
                review.add(f"way {key}: unsupported footprint")
                continue
            shape = rectangle(meta, struct.unpack("<6h", data))
        else:
            line = points(geom.coords)
            shape = sh.LineString(list(zip(line[::2], line[1::2])))
        nearby = [tree.geometries[i] for i in tree.query(shape.buffer(2))] + added
        if any(
            g.geom_type == shape.geom_type and g.hausdorff_distance(shape) < 1.5
            for g in nearby
        ):
            continue
        if any(
            (kind == 9 or g.geom_type == "Polygon")
            and g.intersects(shape)
            or (
                kind != 9
                and g.geom_type == "LineString"
                and g.buffer(1).intersection(shape).length > max(4, shape.length * 0.65)
            )
            for g in nearby
        ):
            rejected.add(key)
            review.add(f"way {key}: overlaps existing geometry")
            continue
        if kind == 9:
            body += data
            meta["count"] += 1
        else:
            meta["roads"].append([kind, line])
        added.append(shape)
    return body, before, added


def preview(before, added, area):
    x, y, right, top = sh.union_all(area).bounds
    span = max(right - x, top - y, 75) * 1.25
    left, bottom = (x + right - span) / 2, (y + top - span) / 2
    frame = sh.box(left, bottom, left + span, bottom + span)

    def geometry(g, new=False):
        polygon = g.geom_type == "Polygon"
        pts = g.exterior.coords if polygon else g.coords
        path = " ".join(
            f"{(a - left) * 400 / span:.1f},{400 - (b - bottom) * 400 / span:.1f}"
            for a, b in pts
        )
        color = (
            ("#ec7435" if polygon else "#007e72")
            if new
            else ("#a8927b" if polygon else "#849aa6")
        )
        return f'<polyline points="{path}" stroke="{color}" stroke-width="{1 if polygon else 3}" fill="{color if polygon else "none"}"/>'

    old = "".join(geometry(g) for g in before if g.intersects(frame))
    extra = "".join(geometry(g, True) for g in added)
    return "".join(
        f'<svg xmlns="http://www.w3.org/2000/svg" width="400" height="430" viewBox="0 0 400 430"><rect width="400" height="400" fill="#eef4e7"/>{old}{layer}<text x="8" y="422">{title}</text></svg>'
        for layer, title in [("", "Sebelum"), (extra, "Sesudah")]
    )


def plan(buckets, review, root=Path("regions")):
    # A way crossing several tiles must be accepted or withheld as a whole.
    # Rerun from the original bytes without rejected ways, never a partial diff.
    if not buckets:
        return {}, []
    matches = find_tiles(root, buckets)
    outputs, report, rejected = prepare(buckets, matches, review)
    if rejected:
        remaining = {
            key: [item for item in items if item[0] not in rejected]
            for key, items in buckets.items()
        }
        outputs, report, _ = prepare(
            {k: v for k, v in remaining.items() if v}, matches, review
        )
    return outputs, report


def find_tiles(root, buckets):
    matches = defaultdict(list)
    for path in root.glob("*/*/map/tiles/**/*.bin.gz"):
        match = re.fullmatch(r"[a-z]*(\d+)-(\d+)\.bin\.gz", path.name)
        if match:
            key = tuple(map(int, match.groups()))
            if key in buckets:
                matches[key].append(path)
    return matches


def index_entry(key, path, meta, body, indexes):
    if (
        not isinstance(meta.get("roads"), list)
        or len(body) != meta["count"] * 12
        or meta.get("planes")
        or any(abs(a - b) > 1 for a, b in zip(meta["bounds"], bounds(*key)))
    ):
        return None
    city = next(p.parent for p in path.parents if p.name == "map")
    name = path.name[:-7]
    if name[0].isdigit() and (city / "area.json").exists():
        name = json.loads((city / "area.json").read_bytes())["id"] + name
    layers = list((city / "layers").glob("metro*.bin.gz"))
    overview = city / "map/overview.bin.gz"
    if overview.exists():
        layers.append(overview)
    entries = []
    for layer in layers:
        if layer not in indexes:
            indexes[layer] = read(layer)
        for row in indexes[layer][0]["tiles"]:
            entry = row[1] if isinstance(row, list) else row
            if entry["id"] == name:
                entries.append((layer, entry))
    if len(entries) != 1:
        return None
    layer, entry = entries[0]
    old = meta["count"], sum(k < 7 for k, _ in meta["roads"])
    if old != (entry["count"], entry["roads"]) or entry["bounds"] != meta["bounds"]:
        raise ValueError(f"Index mismatch: {path}")
    return layer, entry, old


def prepare(buckets, matches, review):
    outputs, indexes, report, rejected = {}, {}, [], set()
    for key, items in sorted(buckets.items()):
        label = f"{key[0]}-{key[1]}"
        if len(matches[key]) != 1:
            rejected.update(item[0] for item in items)
            review.add(label + ": no unique tile owner")
            continue
        path = matches[key][0]
        meta, body = read(path)
        record = index_entry(key, path, meta, body, indexes)
        if record is None:
            rejected.update(item[0] for item in items)
            review.add(label + ": unsupported tile or index")
            continue
        layer, entry, old = record
        body, before, added = update(meta, body, items, review, rejected)
        new = meta["count"], sum(k < 7 for k, _ in meta["roads"])
        report.append(
            (
                path.as_posix(),
                old,
                new,
                preview(before, added, [g for _, _, g in items]),
            )
        )
        if added:
            entry["count"], entry["roads"] = new
            outputs[path] = pack(meta, body, True)
            outputs[layer] = pack(*indexes[layer])
    return outputs, report, rejected


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "inputs", nargs="*", help="Changeset numbers or local .osc files"
    )
    parser.add_argument(
        "--issue", type=Path, help="Text file containing an INDOMAP issue body"
    )
    parser.add_argument("--apply", action="store_true")
    parser.add_argument("--output", type=Path, default=Path("raw/osm-review"))
    args = parser.parse_args()
    inputs = (
        issue_ids(args.issue.read_text(encoding="utf8")) if args.issue else args.inputs
    )
    if not 1 <= len(inputs) <= 5:
        parser.error("Supply 1â€“5 changesets")
    docs = [
        Path(i).read_bytes() if not args.issue and i.endswith(".osc") else download(i)
        for i in inputs
    ]
    review = set()
    buckets = changes(docs, review)
    outputs, report = plan(buckets, review)
    args.output.mkdir(parents=True, exist_ok=True)
    lines = ["# INDOMAP Â· OpenStreetMap", "", "Â© OpenStreetMap contributors (ODbL)", ""]
    html = [
        '<!doctype html><meta charset="utf-8"><title>INDOMAP Â· OSM</title><style>body{font:16px system-ui}svg{width:48%;max-width:500px;height:auto}</style>'
    ]
    for number in inputs:
        if number.isdecimal():
            lines.append(f"https://www.openstreetmap.org/changeset/{number}")
    for path, old, new, image in report:
        line = f"{path} Â· bangunan {old[0]} â†’ {new[0]} Â· jalan {old[1]} â†’ {new[1]}"
        lines.append("- " + line)
        html.append(f"<p>{line}</p>" + image)
    lines.extend(
        [
            "",
            "## Petak z14 yang terdeteksi",
            ", ".join(f"{x}-{y}" for x, y in sorted(buckets)) or "â€”",
        ]
    )
    lines.extend(["", "## Perlu ditinjau", *["- " + msg for msg in sorted(review)]])
    lines.append(
        "\nTidak ada perubahan baru."
        if not outputs
        else f"\n{len(outputs)} berkas terdampak."
    )
    (args.output / "report.md").write_text("\n".join(lines), encoding="utf8")
    (args.output / "index.html").write_text(
        "".join(html)
        + '<p>Â© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> Â· ODbL</p>',
        encoding="utf8",
    )
    print("\n".join(lines).replace("â†’", "->").replace("â€”", "-"))
    if args.apply:
        for path, data in outputs.items():
            path.write_bytes(data)


if __name__ == "__main__":
    main()
