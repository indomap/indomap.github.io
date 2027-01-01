"""Build a bounded sample of mapped details from local Geofabrik PBFs (pyosmium, shapely)."""
import json
import math
from collections import defaultdict
from pathlib import Path

import osmium as osm
from shapely.geometry import Polygon, LineString, box

areas = 'sumatra sulawesi nusa-tenggara kalimantan maluku papua java'.split()
plants = {('crop', 'rice'): 'rice', ('crop', 'tea'): 'tea', ('trees', 'tea_plants'): 'tea',
          ('trees', 'oil_palms'): 'palm', ('trees', 'coconut_palms'): 'coconut',
          ('wetland', 'mangrove'): 'mangrove', ('landuse', 'aquaculture'): 'pond'}
points = {('crossing:markings', 'zebra'): 'zebra', ('crossing', 'zebra'): 'zebra',
          ('highway', 'bus_stop'): 'stop', ('mooring', 'yes'): 'mooring'}


def xy(node):
    return (round((node.location.lon - 106.83514670871315) * 110672.82753326274),
            round((node.location.lat + 6.181184035345233) * 110540))


def kind(tags, rules):
    return next((v for (k, t), v in rules.items() if tags.get(k) == t), None)


def collect(area):
    path = 'raw/' + area + '.osm.pbf'
    ways = {}
    groups = defaultdict(list)
    rules = {**plants, ('man_made', 'pier'): 'pier'}
    for w in osm.FileProcessor(path, osm.osm.WAY).with_filter(osm.filter.TagFilter(*rules)):
        k = kind(w.tags, rules)
        if w.tags.get('access') == 'private' or w.is_closed() == (k == 'pier'):
            continue
        if len(w.nodes) < 300:
            ways[w.id] = (k, [n.ref for n in w.nodes])
    ids = {n for _, refs in ways.values() for n in refs}
    coords = {n.id: xy(n) for n in osm.FileProcessor(path, osm.osm.NODE).with_filter(osm.filter.IdFilter(ids))}
    for n in osm.FileProcessor(path, osm.osm.NODE).with_filter(osm.filter.TagFilter(*points)):
        k = kind(n.tags, points)
        if k == 'zebra' and n.tags.get('highway') != 'crossing':
            continue
        groups[k].append([n.id, *xy(n)])
    for way, (k, refs) in ways.items():
        if not all(r in coords for r in refs):
            continue
        pts = [coords[r] for r in refs]
        if k == 'pier':
            line = LineString(pts)
            if 9 <= line.length <= 85 and line.length <= math.dist(pts[0], pts[-1]) * 1.01:
                groups[k].append([way, *pts[0], *pts[-1]])
            continue
        poly = Polygon(pts)
        if not poly.is_valid or poly.area < 600:
            continue
        p = poly.representative_point()
        radius = min(52, int(p.distance(poly.boundary)) - 1)
        if radius >= 10:
            # Keep irregular boundaries near the anchor, in local metres.
            x, y = round(p.x), round(p.y)
            part = poly.intersection(box(x-82, y-82, x+82, y+82))
            if part.geom_type != 'Polygon':
                part = next((g for g in part.geoms if g.contains(p)), None)
            if not part or part.geom_type != 'Polygon' or part.interiors:
                continue
            outline = part.simplify(1.5).exterior.coords[:-1]
            if len(outline) <= 48:
                groups[k].append([way, x, y, radius, [v for a,b in outline for v in (round(a-x), round(b-y))]])
    print(area, {k: len(v) for k, v in groups.items()}, flush=True)
    return groups


if __name__ == '__main__':
    result = defaultdict(dict)
    for area in areas:
        for k, records in collect(area).items():
            # A stable sample spread across cells, capped per source and type.
            cells = set()
            for row in sorted(records, key=lambda r: r[0] * 2654435761 % 2**32):
                cell = (row[1] // 500, row[2] // 500)
                if cell in cells:
                    continue
                result[k][row[0]] = row
                cells.add(cell)
                if len(cells) >= 80:
                    break
    Path('src/local-details.json').write_text('{\n' + ',\n'.join(
        '  "' + k + '": [\n    ' + ',\n    '.join(map(json.dumps, rows.values())) + '\n  ]'
        for k, rows in sorted(result.items())) + '\n}\n')
