"""Write city source layers from a freshly rebuilt cross-city view.

The build reverses this encoding in build-map-layers.mjs. Each fragment has
a little-endian JSON length followed by JSON and optional interleaved grid bytes.
Keep original record positions so road profiles and object IDs stay valid."""
import gzip, json, re, struct
from collections import defaultdict
from pathlib import Path
from functools import lru_cache
from itertools import accumulate
import shapely as sh
from shapely.geometry import shape
import mercantile

def read(p):
    return json.loads(p.read_bytes())

cities = {read(p)['adm2']: p.parent for p in sorted(Path('regions').glob('*/*/city.json'))}
features = {f['properties']['shapeName']: shape(f['geometry']) for f in read(Path('raw/adm2.json'))['features']
            if f['properties']['shapeName'] in cities}
names = list(cities)
tree = sh.STRtree([sh.transform(features[n],lambda xy:(xy-[106.83514670871315,-6.181184035345233])*[110672.82753326274,110540]) for n in names])

@lru_cache(None)
def owner(x,n):
    return cities[names[min(tree.query_nearest(sh.Point(x,n)))]]

def tile_owner(t):
    match = re.fullmatch(r'[a-z]*(\d+)-(\d+)',t['id'])
    if match:
        a,b=map(int,match.groups())
        lon,lat=mercantile.ul(a+.5,b+.5,14)
        return owner((lon-106.83514670871315)*110672.82753326274,(lat+6.181184035345233)*110540)
    x,n,e,y=t['bounds']
    return owner((x+e)/2,(n+y)/2)

def encode(obj):
    return json.dumps(obj,separators=(',',':')).encode()

def write(path,meta,body=b''):
    path.parent.mkdir(parents=True,exist_ok=True)
    header=encode(meta)
    packed=gzip.compress(struct.pack('<I',len(header))+header+body,compresslevel=6,mtime=0)
    if not path.exists() or path.read_bytes()!=packed:
        path.write_bytes(packed)


def remove_stale(p,parts):
    for path in Path('regions').glob('*/*/layers/'+p.name):
        if path.parent.parent not in parts:
            path.unlink()


def overview(p):
    raw=gzip.decompress(p.read_bytes())
    end=4+int.from_bytes(raw[:4],'little')
    meta=json.loads(raw[4:end])
    owners={}
    parts=defaultdict(lambda:dict(tiles=[],blocks=[],areas={}))
    for i,t in enumerate(meta.pop('tiles')):
        city=tile_owner(t)
        key=t['id']
        assert key not in owners,key
        owners[key]=city
        parts[city]['tiles'].append([i,t])
    labels={read(c/'city.json')['name']:c for c in cities.values()}
    for k,v in meta.pop('areas').items():
        city=labels.get(k)
        if city: parts[city]['areas'][k]=v
        else: meta.setdefault('areas',{})[k]=v
    w,h,x,n,cell=meta['grid']
    assert len(raw)-end==w*h*2
    # Preserve both mask channels and the exact border pixels. Omit neutral blocks.
    bodies=defaultdict(bytearray)
    for j in range(0,h,64):
        for i in range(0,w,64):
            dx,dy=min(64,w-i),min(64,h-j)
            block=b''.join(raw[end+2*(y*w+i):end+2*(y*w+i+dx)] for y in range(j,j+dy))
            if block==b'\x00\x80'*(dx*dy): continue
            city=owner(x+(i+dx/2)*cell,n+(j+dy/2)*cell)
            parts[city]['blocks'].append([i,j,dx,dy])
            bodies[city].extend(block)
    name=p.name[:-7]
    write(Path('src/views')/p.name,meta)
    for city,part in parts.items():write(city/'layers'/p.name,part,bodies[city])
    remove_stale(p,parts)


def regional_infra(p):
    data=json.loads(gzip.decompress(p.read_bytes()))
    parts=defaultdict(dict)
    for kind in ('toll','cross','ranks','signals','power'):
        cols=data[kind]
        power=kind=='power'
        offset=2 if power else 0
        xs,ys=[list(accumulate(col)) for col in cols[offset:offset+2]]
        j=0
        for i in range(len(cols[0])):
            count=cols[1][i] if power else cols[2][i] if kind=='signals' else 1
            start=j if power else i
            x,y=xs[start],ys[start]
            if power:
                row=[cols[0][i],xs[j:j+count],ys[j:j+count]]
            elif kind=='signals':
                row=[x,y,*[c[j:j+count] for c in cols[3:]]]
            else:
                row=[x,y,*[c[i] for c in cols[2:]]]
            city=owner(x,y) if power else owner(x/10,y/10)
            parts[city].setdefault(kind,[]).append([i,row])
            j+=count
    if not parts:raise ValueError(f'empty layer {p}')
    for city,part in parts.items():write(city/'layers'/p.name,part)
    remove_stale(p,parts)


def capital_infra(p):
    data=json.loads(gzip.decompress(p.read_bytes()))
    parts=defaultdict(dict)
    for kind,rows in data.items():
        if kind=='razed':continue
        for i,row in enumerate(rows):
            x,y=row[:2]
            parts[owner(x,-y if kind=='cleared' else y)].setdefault(kind,[]).append([i,row])
    write(Path('src/views')/p.name,{'razed':data['razed']})
    for city,part in parts.items():write(city/'layers'/p.name,part)
    remove_stale(p,parts)


def publish(p):
    if p.parent!=Path('data'):
        return
    if not p.exists():
        remove_stale(p,{})
        return
    if p.name.startswith('metro'):
        return overview(p)
    if p.name.startswith('infra-'):
        return regional_infra(p)
    if p.name=='infrastructure.bin.gz':
        return capital_infra(p)
    import map_paths
    data=json.loads(gzip.decompress(p.read_bytes()))
    venues=p.name=='venues.bin.gz'
    tiles=data if venues else data.pop('tiles')
    parts=defaultdict(dict)
    for key,v in tiles.items():
        city=next(p for p in map_paths.tile('metro',key).parents if p.name=='map').parent
        parts[city][key]=v
    for city,part in parts.items():
        write(city/'layers'/p.name,part if venues else {**data,'tiles':part})
    remove_stale(p,parts)
