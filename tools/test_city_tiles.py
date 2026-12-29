"""Run with python tools/test_city_tiles.py in the map build environment."""
import unittest
import mercantile
import shapely as sh
from region_tiles import meters
from city_tiles import partition
from build_metro import tile_list


class Border(unittest.TestCase):
    def test_split(self):
        a, b = [meters(sh.box(*mercantile.bounds(x, 8526, 14))) for x in (13321, 13322)]
        x0, y0, x1, y1 = a.union(b).bounds
        cut = a.centroid.x+10
        districts = {'west': sh.box(x0, y0, cut, y1), 'east': sh.box(cut, y0, x1, y1)}
        old = sh.box(x0, y0, x0+20, y1)
        result = partition(districts, old)
        self.assertEqual(result, partition(dict(reversed(list(districts.items()))), old))
        self.assertTrue(result['west'].equals(a.difference(old)))
        self.assertTrue(result['east'].equals(b))
        road = sh.LineString([(x0+30, y0+10), (x1-20, y0+10)])
        self.assertTrue(sh.union_all([road.intersection(p) for p in result.values()]).equals(road))
        self.assertEqual([len(list(tile_list(p))) for p in result.values()], [1, 1])

    def test_islet(self):
        tile = meters(sh.box(*mercantile.bounds(13398, 8444, 14)))
        x, y = tile.bounds[:2]
        island = sh.box(x+10, y+10, x+80, y+80)
        self.assertTrue(partition({'coast': island}, sh.Polygon())['coast'].equals(island))


if __name__ == '__main__':
    unittest.main()
