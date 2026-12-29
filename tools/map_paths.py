"""Logical map names shared by builders. See mapPath in src/data-base.js."""
import json
from functools import cache
from pathlib import Path


@cache
def folders():
    return {json.loads(p.read_text('utf8'))['id']: p.parent/'map'
            for p in Path('regions').glob('*/*/area.json')
            if (p.parent/'city.json').is_file()}


def dataset(name):
    kind, _, region = name.partition('-')
    if region in folders():
        return folders()[region]/(('overview' if kind == 'metro' else kind)+'.bin.gz')
    return Path('data', name+'.bin.gz')


def datasets(kind):
    files = {p.name[:-7]: p for p in Path('data').glob(kind+'-*.bin.gz')}
    for region in folders():
        name = kind+'-'+region
        if dataset(name).exists():
            files[name] = dataset(name)
    if kind == 'metro':
        yield 'metro', dataset('metro')
    yield from sorted(files.items())


@cache
def catalog():
    # One index per process. The build checks for duplicated IDs.
    paths = {}
    for folder in Path('regions').glob('*/*/map'):
        descriptor = folder.parent/'area.json'
        prefix = json.loads(descriptor.read_bytes())['id'] if descriptor.exists() else None
        for kind in ('tiles', 'small-houses'):
            for p in (folder/kind).rglob('*.bin.gz'):
                key = p.name[:-7]
                if prefix:
                    if kind == 'tiles' and key[0].isdigit():
                        key = prefix+key
                    if kind == 'small-houses' and not key[0].isalpha():
                        key = prefix+'-'+key
                if (kind,key) in paths:
                    raise ValueError(f'Duplicate {kind} ID {key}')
                paths[kind,key] = p
    return paths


@cache
def split_column(city):
    return json.loads((city/'city.json').read_bytes()).get('tileSplitX')


def city_tile(city, name):
    # Large municipalities can split z14 columns without changing logical IDs.
    folder = city/'map/tiles'
    column = split_column(city)
    if column is not None and int(name.lstrip('abcdefghijklmnopqrstuvwxyz').split('-')[0]) >= column:
        folder /= 'east'
    return folder/(name+'.bin.gz')


def tile(folder, name, bounds=None):
    region = folder.removeprefix('metro-')
    if region in folders() and folder.startswith('metro-'):
        return folders()[region]/'tiles'/(name.removeprefix(region)+'.bin.gz')
    key = ('tiles',name)
    if key not in catalog():
        from city_layers import tile_owner
        city = tile_owner(dict(id=name,bounds=bounds))
        catalog()[key] = city_tile(city, name)
    return catalog()[key]


def matching_tiles(prefix):
    # Sumba and Sumbawa share the first five letters. Only remove stale
    # tiles when the full region code is followed by a tile coordinate.
    return sorted(path for (kind,name),path in catalog().items()
                  if kind=='tiles' and name.startswith(prefix) and name[len(prefix):len(prefix)+1].isdigit())


def capital_tiles():
    # The original index spans Jabodetabek and Bandung. Cirebon has a separate index.
    import gzip
    for view in ('metro','metro-cirebon'):
        raw = gzip.decompress(dataset(view).read_bytes())
        index = json.loads(raw[4:4+int.from_bytes(raw[:4], 'little')])
        for entry in index['tiles']:
            yield tile(view,entry['id'])


def small(name):
    region, _, cell = name.partition('-')
    if region in folders():
        return folders()[region]/'small-houses'/(cell+'.bin.gz')
    key = ('small-houses',name)
    if key not in catalog():
        from city_layers import owner
        x,n = map(int,cell.split('_'))
        catalog()[key] = owner(10000*x+5000,10000*n+5000)/'map/small-houses'/(name+'.bin.gz')
    return catalog()[key]


def publish(path):
    if path.parent == Path('data'):
        from city_layers import publish as split
        split(path)


@cache
def local_sources():
    # A province-wide view can share a single download across its cities.
    views = (json.loads(p.read_bytes()) for p in Path('regions').glob('*/view-*.json'))
    return set(folders()) | {v['id'] for v in views if v.get('localSources')}


def source_area(region):
    """Bound optional downloads to the selected city's tiles, including edges."""
    import gzip
    raw = gzip.decompress(dataset('metro-'+region).read_bytes())
    index = json.loads(raw[4:4+int.from_bytes(raw[:4], 'little')])
    west, south, east, north = zip(*(t['bounds'] for t in index['tiles']))
    lon = lambda x: x/110672.82753326274+106.83514670871315
    lat = lambda n: n/110540-6.181184035345233
    return lon(min(west)), lat(min(south)), lon(max(east)), lat(max(north))
