"""Refine selected Bali and Raja Ampat shores using local Geofabrik OSM extracts.
Run at repository root with raw/{nusa-tenggara,papua}.osm.pbf (ODbL).
The first and last points of each splice identify the coarse island edge.
"""
import json
from pathlib import Path

import numpy as np
import osmium
import shapely as sh
from shapely.ops import substring


def coasts(region):
    lines = []
    ways = osmium.FileProcessor(f'raw/{region}.osm.pbf').with_locations()
    ways = ways.with_filter(osmium.filter.EntityFilter(osmium.osm.WAY))
    for way in ways.with_filter(osmium.filter.TagFilter(('natural','coastline'))):
        if not all(node.location.valid() for node in way.nodes):
            continue
        pts = [(v.lon,v.lat) for v in way.nodes]
        if any((115<a<115.7 and -8.9<b< -8.6) or (129.9<a<130.33 and -.61<b<.25) for a,b in pts):
            lines.append((np.array(pts)-[106.83514670871315,-6.181184035345233])*[110672.82753326274,110540])
    return sh.get_parts(sh.line_merge(sh.MultiLineString(lines)))


def flat(points):
    return np.rint(points).astype(int).flatten().tolist()


def splice(lines, origin, start, end):
    a,b = [sh.Point(np.add(origin,p)) for p in (start,end)]
    line = min(lines,key=lambda r:r.distance(a)+r.distance(b))
    i,j = [line.project(p) for p in (a,b)]
    assert abs(i-j)<9000
    path = list(substring(line,i,j).simplify(4).coords)[1:-1]
    return flat([a.coords[0],*path,b.coords[0]])


def islands(lines,x,n,radius):
    result=[]
    for line in lines:
        if not line.is_ring or line.distance(sh.Point(x,n))>radius:
            continue
        poly=sh.Polygon(line)
        if poly.area<300:
            continue
        ring=poly.simplify(5 if poly.area<100000 else 10).exterior
        result.append(flat(ring.coords[:-1]))
    return result


def inlet(line):
    # Trace the water below the rock bridge, not the path over it.
    # Approximate the round inner bay between the two sides of the arch.
    j = next(i for i in range(0,len(line),2) if line[i:i+2]==[953547,-282142])
    t = np.linspace(.31,2*np.pi-.31,29)
    line[j+2:j+4] = flat(np.column_stack((953528+52*np.sin(t),-282067-55*np.cos(t))))


if __name__=='__main__':
    bali=coasts('nusa-tenggara')
    papua=coasts('papua')
    data={
        'ulu':splice(bali,[912962,-292730],[489,-975],[-26,513]),
        'mel':splice(bali,[921660,-294821],[1851,131],[-3913,209]),
        'kel':splice(bali,[955990,-284097],[305,-368],[-655,331]),
        'dia':splice(bali,[972392,-286771],[793,312],[-481,-433]),
        'bro':splice(bali,[953528,-282067],[182,-427],[-428,90]),
        'piaynemo':islands(papua,2593667,620904,1350),
        'wayag':islands(papua,2568147,700954,2250),
    }
    inlet(data['bro'])
    for key,points in data.items():
        print(key,len(points),points[:2] if key not in ('piaynemo','wayag') else sum(map(len,points)))
    Path('regions/coastal-outlines.json').write_text(json.dumps(data,separators=(',',':'))+'\n')
