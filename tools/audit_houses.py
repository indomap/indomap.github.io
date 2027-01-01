"""Check the house catalogue against local OSM ways and packed tiles, without network access."""
import gzip
import json
import math
import struct
from pathlib import Path

import osmium as osm
from shapely.affinity import rotate
from shapely.geometry import Polygon, box


def read(name):
    return json.loads(Path('src', name + '.json').read_text(encoding='utf8'))


def audit():
    houses = read('mapped-houses')
    folders = {tile: folder for folder, tiles in read('map-files').items()
               if folder.endswith('/tiles/') for tile in tiles.split() if tile in houses}
    ids = {row[0] for rows in houses.values() for row in rows}
    polygons = {}
    for area in ('sumatra', 'kalimantan', 'sulawesi'):
        path = f'raw/{area}.osm.pbf'
        ways = {w.id: (w.tags.get('name'), [n.ref for n in w.nodes])
                for w in osm.FileProcessor(path, osm.osm.WAY).with_filter(osm.filter.IdFilter(ids))}
        nodes = {n for _, refs in ways.values() for n in refs}
        xy = {n.id: ((n.location.lon - 106.83514670871315) * 110672.82753326274,
                     (n.location.lat + 6.181184035345233) * 110540)
              for n in osm.FileProcessor(path, osm.osm.NODE).with_filter(osm.filter.IdFilter(nodes))}
        for way, (name, refs) in ways.items():
            polygons[way] = (name, Polygon([xy[n] for n in refs]))
    result = {}
    for tile, rows in houses.items():
        with gzip.open(Path(folders[tile], tile + '.bin.gz')) as f:
            meta = json.loads(f.read(int.from_bytes(f.read(4), 'little')))
            blocks = list(struct.iter_unpack('<6h', f.read(meta['count'] * 12)))
        for way, form, *fields in rows:
            name, poly = polygons[way]
            u, v, w, d, a, _ = fields
            x, n = meta['x'] + u / 2, meta['y'] + v / 2
            block = rotate(box(x-w/8, n-d/8, x+w/8, n+d/8), a/1000, use_radians=True)
            distance = math.dist((x, n), poly.centroid.coords[0])
            overlap = block.intersection(poly).area / block.union(poly).area
            if blocks.count(tuple(fields)) != 1 or distance > 2 or overlap < .75 or not name:
                raise ValueError(f'Check {form} https://www.openstreetmap.org/way/{way}')
            result[way] = [name, round(distance, 2), round(overlap * 100, 1)]
    return result


if __name__ == '__main__':
    rows = audit()
    Path('src/house-audit.json').write_text('{\n' + ',\n'.join(
        f'  "{way}": {json.dumps(row)}' for way, row in sorted(rows.items())) + '\n}\n')
    print(len(rows), 'OSM ways matched')
