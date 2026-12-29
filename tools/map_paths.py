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


def tile(folder, name):
    region = folder.removeprefix('metro-')
    if region in folders() and folder.startswith('metro-'):
        return folders()[region]/'tiles'/(name.removeprefix(region)+'.bin.gz')
    return Path('assets', folder, 'metro-'+name+'.bin.gz')


def small(name):
    region, _, cell = name.partition('-')
    if region in folders():
        return folders()[region]/'small-houses'/(cell+'.bin.gz')
    return Path('assets/small-houses', name+'.bin.gz')

def source_area(region):
    """Bound optional downloads to the selected city's tiles, including edges."""
    import gzip
    raw = gzip.decompress(dataset('metro-'+region).read_bytes())
    index = json.loads(raw[4:4+int.from_bytes(raw[:4], 'little')])
    west, south, east, north = zip(*(t['bounds'] for t in index['tiles']))
    lon = lambda x: x/110672.82753326274+106.83514670871315
    lat = lambda n: n/110540-6.181184035345233
    return lon(min(west)), lat(min(south)), lon(max(east)), lat(max(north))
