"""Assign complete z14 land fragments to one city before clipping roads or buildings."""
import mercantile
import shapely as sh
from region_tiles import meters
from build_metro import tile_list


def partition(districts, old):
    # A coastal tile may have its centre at sea. Keep even the small islands.
    # Distance ties on an exact border are resolved by the stable region id.
    parts = {key: [] for key in districts}
    tree = sh.STRtree(list(districts.values()))
    ids = list(districts)
    land = sh.union_all(list(districts.values())).difference(old)
    for tile, clip in tile_list(land):
        box = meters(sh.box(*mercantile.bounds(tile)))
        centre = box.centroid
        candidates = [ids[i] for i in tree.query(box, 'intersects')]
        owner = min(candidates, key=lambda key: (districts[key].distance(centre), key))
        parts[owner].append(clip)
    return {key: sh.union_all(clips) for key, clips in parts.items()}
