"""Match tagged OSM buildings to packed footprints, never by name or proximity alone."""
import gzip
import json
import math
import re
import struct
from pathlib import Path
import osmium as osm
from shapely.geometry import Polygon, box
from shapely.affinity import rotate

def read(name):
    return json.loads(Path('src', name+'.json').read_text(encoding='utf8'))

def collect(area, paths, out, reserved):
    source = 'raw/'+area+'.osm.pbf'
    ways = {}
    for way in osm.FileProcessor(source, osm.osm.WAY).with_filter(osm.filter.KeyFilter('building')).with_filter(
            osm.filter.KeyFilter('height', 'building:levels', 'roof:shape', 'roof:colour')):
        tags = way.tags
        if not way.is_closed() or not tags.get('name') or len(way.nodes)>80 or way.id in reserved:
            continue
        keys = ['name','building','height','building:levels','roof:shape','roof:colour','building:material']
        ways[way.id] = ([n.ref for n in way.nodes], [tags.get(k,'') for k in keys])
    ids = {n for refs,_ in ways.values() for n in refs}
    coords = {n.id:(n.location.lon,n.location.lat)
              for n in osm.FileProcessor(source,osm.osm.NODE).with_filter(osm.filter.IdFilter(ids))}
    matched = 0
    for way,(refs,tags) in sorted(ways.items(),key=lambda item:-sum(map(bool,item[1][1]))):
        if not all(n in coords for n in refs):
            continue
        poly = Polygon([((coords[n][0]-106.83514670871315)*110672.82753326274,
                         (coords[n][1]+6.181184035345233)*110540) for n in refs])
        if not poly.is_valid or poly.area<80:
            continue
        cx,cy = poly.centroid.coords[0]
        lon,lat = cx/110672.82753326274+106.83514670871315, cy/110540-6.181184035345233
        key = f'{int((lon+180)/360*16384)}-{int((1-math.asinh(math.tan(math.radians(lat)))/math.pi)*8192)}'
        if key not in paths:
            continue
        tile,path = paths[key]
        with gzip.open(path+tile+'.bin.gz') as f:
            meta = json.loads(f.read(int.from_bytes(f.read(4),'little')))
            rows = struct.iter_unpack('<6h',f.read(meta['count']*12))
        hits = []
        for row in rows:
            u,v,w,d,a,h = row
            x,y = meta['x']+u/2,meta['y']+v/2
            dist = math.hypot(x-cx,y-cy)
            if dist>2:
                continue
            block = rotate(box(x-w/8,y-d/8,x+w/8,y+d/8),a/1000,use_radians=True)
            score = poly.intersection(block).area / poly.union(block).area
            if score>=.8:
                hits.append([list(row),way,round(dist,2),round(score*100,1),*tags])
        if len(hits)==1 and all(t[0][:2]!=hits[0][0][:2] for t in out.get(tile,[])):
            out.setdefault(tile,[]).append(hits[0])
            matched += 1
            if matched==150:
                break
    print(area,matched,flush=True)

if __name__=='__main__':
    paths = {re.sub('^[a-z]+','',i):(i,p) for p,l in read('map-files').items()
             if p.endswith('/tiles/') for i in l.split() if re.fullmatch('[a-z]+[0-9]+-[0-9]+',i)}
    out = {}
    reserved = {r[0] for rows in read('mapped-houses').values() for r in rows}
    for area in ['sumatra','sulawesi','kalimantan','papua','nusa-tenggara','maluku']:
        collect(area,paths,out,reserved)
    Path('src/building-tags.json').write_text(json.dumps(out,sort_keys=True,indent=None).replace(']], "',']],\n"')+'\n')
