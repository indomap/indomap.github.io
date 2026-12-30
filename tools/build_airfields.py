"""Rebuild from Geofabrik Indonesia extracts and OurAirports CSVs in raw/."""

import csv
import json
import math
import re
from pathlib import Path

import shapely as geo

RAW = Path("raw")
TERMINALS_ONLY = {"MLG", "BDO", "JBB", "JOG"}
EXISTING = {
    "CGK",
    "SUB",
    "HLP",
    "YIA",
    "SOC",
    "BWX",
    "KJT",
    "DHX",
    "DPS",
    "MLG",
    "JOG",
    "BDO",
    "JBB",
    "KWB",
    "BXW",
    "CJN",
    "WARP",
}


def point(lon, lat):
    return (
        (float(lon) - 106.83514670871315) * 110672.82753326274,
        -(float(lat) + 6.181184035345233) * 110540,
    )


def rows(name):
    with (RAW / (name + ".csv")).open(encoding="utf-8-sig") as f:
        yield from csv.DictReader(f)


def width(tags, default):
    match = re.match(r"([0-9.]+)\s*m?$", tags.get("width", ""))
    return (
        float(match[1])
        if match
        and re.fullmatch(r"\d+(\.\d+)?", match[1])
        and 2 <= float(match[1]) <= 100
        else default
    )


def axis_angle(line):
    (x, z), (u, v) = line.coords
    return math.atan2(v - z, u - x)


def axis(p):
    a, b, c, *_ = p.minimum_rotated_rectangle.exterior.coords
    if math.dist(a, b) < math.dist(b, c):
        a, c = c, a
    dx, dz = (c[0] - b[0]) / 2, (c[1] - b[1]) / 2
    return [(a[0] + dx, a[1] + dz), (b[0] + dx, b[1] + dz)]


def audit(airports, result):
    fields = {f["id"]: f for f in result}
    with Path("docs/bandara.csv").open("w", encoding="utf8", newline="") as out:
        table = csv.writer(out, lineterminator="\n")
        table.writerow(
            ["ID", "IATA", "Nama", "Wilayah", "Terjadwal", "Landasan", "Terminal"]
        )
        for key, a in airports.items():
            code = a["iata_code"] or key
            source, terminal = "belum", "belum"
            if code in EXISTING:
                source = "model lama"
                if code in TERMINALS_ONLY and key in fields:
                    terminal = "denah OSM"
                elif code not in TERMINALS_ONLY:
                    terminal = "model lama"
            elif key in fields:
                field = fields[key]
                source = {
                    "osm": "OSM",
                    "survey": "perkiraan citra",
                    "heading": "perkiraan nomor",
                    "boundary": "perkiraan batas",
                    "endpoints": "OurAirports",
                }[field["source"]]
                kinds = {area[0] for area in field["areas"]}
                if code == "SRG":
                    terminal = "model lama"
                elif "terminal" in kinds:
                    terminal = "denah OSM"
                elif "pavilion" in kinds:
                    terminal = "perkiraan citra"
                elif "hut" in kinds:
                    terminal = "bangunan tepi"
                elif "hall" in kinds:
                    terminal = "perkiraan"
            table.writerow(
                [
                    key,
                    a["iata_code"],
                    a["name"],
                    a["iso_region"],
                    a["scheduled_service"],
                    source,
                    terminal,
                ]
            )


def main():
    plans = json.loads(Path(__file__).with_name("airfield-plans.json").read_text())
    airports = {
        a["ident"]: a
        for a in rows("airports")
        if a["iso_country"] == "ID" and a["type"].endswith("_airport")
        # Olilit is still a small_airport in OurAirports. Mathilda Batlayeri
        # replaced it at a different site in 2014 (see docs/bandara.md).
        and a["ident"] != "WAPI"
    }
    centres = {
        key: geo.Point(point(a["longitude_deg"], a["latitude_deg"]))
        for key, a in airports.items()
    }
    keys = list(centres)
    index = geo.STRtree(list(centres.values()))
    layouts = {key: [] for key in keys}
    refs = {key: [] for key in keys}
    for row in rows("runways"):
        if row["airport_ident"] in refs and row["closed"] == "0":
            refs[row["airport_ident"]].append(row)
    for area in [
        "java",
        "nusa-tenggara",
        "sumatra",
        "kalimantan",
        "sulawesi",
        "maluku",
        "papua",
    ]:
        for kind, tags, pts in json.loads((RAW / f"air-{area}.json").read_text()):
            if kind == "transportation" or tags.get("disused") == "yes":
                continue
            if len(pts) < 2:
                continue
            line = geo.LineString(pts)
            if kind == "building" and not line.is_closed:
                continue
            key = keys[index.nearest(line.centroid)]
            if centres[key].distance(line.centroid) > 2600:
                continue
            if kind == "aerodrome":
                if not line.is_closed:
                    continue
                poly = geo.Polygon(pts)
                pts = axis(poly)
                length = math.dist(*pts)
                if length < 150 or poly.area / length > min(90, length * 0.18):
                    continue
            elif kind == "runway":
                if line.is_closed:
                    pts = axis(geo.Polygon(pts))
                    tags["outline"] = True
                if math.dist(pts[0], pts[-1]) < 120:
                    continue
                pts = [pts[0], pts[-1]]
            elif kind in ("terminal", "apron", "hangar", "building"):
                if not line.is_closed or geo.Polygon(pts).area < 12:
                    continue
                poly = geo.Polygon(pts).buffer(0)
                if poly.geom_type == "MultiPolygon":
                    poly = max(poly.geoms, key=lambda g: g.area)
                if (
                    poly.geom_type != "Polygon"
                    or poly.is_empty
                    or (kind == "building" and poly.area < 150)
                ):
                    continue
                pts = list(poly.simplify(0.65).exterior.coords)[:-1]
            else:
                pts = list(line.simplify(1).coords)
            layouts[key].append((kind, tags, pts))

    result, missing = [], []
    for key, a in airports.items():
        code = a["iata_code"] or key
        if code in EXISTING - TERMINALS_ONLY:
            continue
        x, z = map(round, centres[key].coords[0])

        def local(pts, x=x, z=z):
            return [round(v - o, 1) for p in pts for v, o in zip(p, (x, z))]

        strips, paths, areas = [], [], []

        def strip(pts, tags, key=key, strips=strips, local=local):
            length = math.dist(*pts)
            ref = tags.get("ref", "")
            row = next(
                (r for r in refs[key] if r["le_ident"] and r["le_ident"] in ref),
                refs[key][0] if len(refs[key]) == 1 else {},
            )
            w = width(
                tags,
                round(float(row.get("width_ft") or 0) * 0.3048)
                or (45 if length > 2100 else 30 if length > 1100 else 18),
            )
            surface = (tags.get("surface") or row.get("surface") or "").lower()
            soft = (not surface and length < 750) or bool(
                re.search(
                    "grass|grs|turf|dirt|earth|soil|sand|gravel|unpaved|ground|coral",
                    surface,
                )
            )
            labels = re.findall(r"\b\d{1,2}[LCR]?\b", ref.upper())
            if len(labels) != 2:
                labels = [row.get("le_ident"), row.get("he_ident")]
            if not all(re.fullmatch(r"\d{1,2}[LCR]?", v or "") for v in labels):
                labels = []
            if labels:
                heading = math.degrees(
                    math.atan2(pts[1][0] - pts[0][0], pts[0][1] - pts[1][1])
                )
                if (
                    math.cos(math.radians(heading - int(labels[0].rstrip("LCR")) * 10))
                    < 0
                ):
                    labels.reverse()
            strips.append(
                [local(pts), w, labels, int(soft), int(row.get("lighted") == "1")]
            )

        ways = layouts[key]
        # Some runways are both polygon and centreline, others split at a taxiway.
        lines = [
            (tags, geo.LineString(pts)) for kind, tags, pts in ways if kind == "runway"
        ]
        unique = []
        for tags, line in sorted(lines, key=lambda pair: pair[0].get("outline", False)):
            for i, (other, prev) in enumerate(unique):
                if (
                    abs(math.sin(axis_angle(line) - axis_angle(prev))) < 0.05
                    and line.distance(prev.centroid) < 50
                    and prev.distance(line.centroid) < 50
                ):
                    if not tags.get("outline") and line.length > prev.length:
                        unique[i] = (tags, line)
                    break
                merged = geo.line_merge(geo.MultiLineString([line, prev]))
                if (
                    merged.geom_type == "LineString"
                    and math.dist(merged.coords[0], merged.coords[-1])
                    > 0.998 * merged.length
                ):
                    unique[i] = (
                        other,
                        geo.LineString([merged.coords[0], merged.coords[-1]]),
                    )
                    break
            else:
                unique.append((tags, line))
        for tags, line in unique:
            if len(unique) > 1 and line.distance(centres[key]) > max(
                180, line.length * 0.75
            ):
                continue
            strip(list(line.coords), tags)
        aprons = [geo.Polygon(p) for kind, _, p in ways if kind == "apron"]
        candidates = []
        for kind, tags, pts in ways:
            if kind in ("taxiway", "jet_bridge"):
                if code != "SRG" or kind == "taxiway":
                    paths.append(
                        [
                            local(pts),
                            width(tags, 19 if kind == "taxiway" else 3),
                            kind == "jet_bridge",
                        ]
                    )
            elif kind == "building" and aprons and code != "SRG":
                poly = geo.Polygon(pts)
                distance = min(poly.distance(apron) for apron in aprons)
                if distance < 85 and not re.search(
                    "hangar|kargo|cargo|gudang|parkir",
                    tags.get("name", ""),
                    re.IGNORECASE,
                ):
                    candidates.append(
                        (poly.area / (1 + distance / 40), pts, tags.get("name", ""))
                    )
            elif kind == "apron" or (kind in ("terminal", "hangar") and code != "SRG"):
                areas.append([kind, local(pts)])
        # Main halls missing from building ways. Approximate apron-facing
        # rectangles, independently oriented in the local east/south grid.
        halls = {
            "LOP": (-523, 183, -0.672, 282, 80),
            "PLM": (756, -272, -0.399, 242, 72),
            "BDJ": (-114, -294, -0.185, 318, 81),
        }
        if code in halls and not any(k == "terminal" for k, _ in areas):
            u, v, angle, w, d = halls[code]
            c, s = math.cos(angle), math.sin(angle)
            areas.append(
                [
                    "hall",
                    [
                        round(value, 1)
                        for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))
                        for value in (
                            u + (c * i * w + s * j * d) / 2,
                            v + (c * j * d - s * i * w) / 2,
                        )
                    ],
                ]
            )
        elif candidates and not any(k == "terminal" for k, _ in areas):
            score, pts, label = max(candidates)
            if score > 300 and (
                a["scheduled_service"] == "yes"
                or re.search("terminal|bandara", label, re.IGNORECASE)
            ):
                areas.append(["hall", local(pts)])
        source = "osm"
        if not strips:
            source = "endpoints"
            for row in refs[key]:
                coords = [
                    [row[end + "_longitude_deg"], row[end + "_latitude_deg"]]
                    for end in ("le", "he")
                ]
                if all(all(p) for p in coords):
                    pts = [point(*p) for p in coords]
                    if 120 < math.dist(*pts) < 5000 and all(
                        math.dist(p, (x, z)) < 4000 for p in pts
                    ):
                        strip(pts, {})
        if not strips:
            for kind, tags, pts in ways:
                if (
                    kind == "aerodrome"
                    and geo.LineString(pts).distance(centres[key]) < 100
                ):
                    source = "boundary"
                    strip(pts, tags)
                    break
        if not strips:
            for row in refs[key]:
                if not re.fullmatch(r"0?[1-9]|[12]\d|3[0-6]", row["le_ident"]):
                    continue
                half = float(row["length_ft"] or 0) * 0.1524
                if not 60 < half < 2500:
                    continue
                angle = math.radians(
                    float(row["le_heading_degT"] or int(row["le_ident"]) * 10)
                )
                dx, dz = half * math.sin(angle), -half * math.cos(angle)
                source = "heading"
                strip([(x - dx, z - dz), (x + dx, z + dz)], {})
        plan = plans.get(key, {})
        if not strips and "runway" in plan:
            x1, z1, x2, z2, w, soft = plan["runway"]
            source = "survey"
            strips.append([[x1, z1, x2, z2], w, [], soft, 0])
        if "dimensions" in plan and len(strips) == 1:
            length, w = plan["dimensions"]
            x1, z1, x2, z2 = strips[0][0]
            factor = length / (2 * math.hypot(x2 - x1, z2 - z1))
            strips[0][0] = [
                round((a + b) / 2 + side * (b - a) * factor, 1)
                for side in (-1, 1)
                for a, b in ((x1, x2), (z1, z2))
            ]
            strips[0][1] = w
        # At Aru the mapped centreline ends at the taxiway junction.
        if "extend" in plan and len(strips) == 1:
            line = strips[0][0]
            end = plan["extend"]
            if math.dist(line[:2], line[2:]) < 1000 and math.dist(
                line[2:], end
            ) < math.dist(line[:2], end):
                line[2:] = end
                source = "survey"
        if "apron" in plan and not aprons:
            areas.append(["apron", plan["apron"]])
        if not paths:
            paths.extend(plan.get("paths", []))
        if not any(kind in ("terminal", "hall") for kind, _ in areas):
            for kind, u, v, w, d, degrees, color in plan.get("buildings", []):
                angle = math.radians(degrees)
                c, s = math.cos(angle), math.sin(angle)
                polygon = [
                    round(n, 1)
                    for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))
                    for n in (
                        u + (c * i * w - s * j * d) / 2,
                        v + (s * i * w + c * j * d) / 2,
                    )
                ]
                areas.append([kind, polygon, color])
        if not strips:
            missing.append([key, code, a["name"], a["scheduled_service"]])
            continue
        if code in TERMINALS_ONLY:
            source = "existing"
            strips, paths = [], []
            areas = [a for a in areas if a[0] == "terminal"]
            if not areas:
                continue
        name = re.sub(r" (International )?(Airport|Airstrip|Airfield)$", "", a["name"])
        result.append(
            {
                "id": key,
                "code": code,
                **{k: plan[k] for k in ("icao", "aliases", "focus") if k in plan},
                "name": name,
                "source": source,
                "x": x,
                "z": z,
                "strips": strips,
                "paths": paths,
                "areas": areas,
            }
        )
    audit(airports, result)
    data = ",\n".join(json.dumps(f, separators=(",", ":")) for f in result)
    Path("src/models/airfields.json").write_text(
        "[\n" + data + "\n]\n", encoding="utf8"
    )
    (RAW / "missing-airfields.json").write_text(json.dumps(missing, indent=2))
    print(
        len(result),
        "mapped,",
        len(missing),
        "without geometry",
        [r[1] for r in missing if r[-1] == "yes"],
    )


if __name__ == "__main__":
    main()
