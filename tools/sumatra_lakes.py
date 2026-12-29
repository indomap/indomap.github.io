"""Fill large inland water bodies, including holes around Samosir, from ESA WorldCover."""

import gzip
import json
import struct
from collections import defaultdict
from pathlib import Path

import build_metro as metro
import rasterio
import shapely as sh
from affine import Affine
from build_java import read
from osm_region import EXTRACT
from build_sumatra import IDS, bounds, tile
from city_layers import owner
from rasterio.enums import Resampling
from rasterio.features import rasterize, shapes
from rasterio.merge import merge
from region_tiles import meters, parts, points

# Inland windows only. Do not turn ocean, salt pans or paddy fields into lakes.
WINDOWS = [
    (140.34, -2.72, 140.64, -2.55),  # Sentani
    (136.18, -4.09, 136.47, -3.82),  # Paniai and Tigi
    (133.86, -1.44, 134.04, -1.26),  # Anggi
] if EXTRACT == "papua" else [
    (126.46, -3.89, 126.65, -3.75),  # Rana
] if EXTRACT == "maluku" else [
    (120.46, -2.15, 120.76, -1.71),  # Poso
    (120.00, -1.42, 120.16, -1.25),  # Lindu
    (121.15, -2.94, 121.78, -2.37),  # Matano, Mahalona and Towuti
    (119.81, -4.21, 120.07, -3.93),  # Tempe and Sidenreng
    (122.88, 0.53, 123.04, 0.63),  # Limboto
    (124.85, 1.14, 124.96, 1.31),  # Tondano
] if EXTRACT == "sulawesi" else [
    (111.88, 0.58, 112.38, 1.09),  # Sentarum
    (116.00, -0.63, 116.77, -0.08),  # Jempang, Melintang and Semayang
    (114.94, -3.68, 115.22, -3.42),  # Riam Kanan
    (114.98, -2.59, 115.34, -2.25),  # Bangkau and Panggang
    (109.24, -0.12, 109.62, 0.03),  # Kapuas at Pontianak
    (116.86, -0.64, 117.27, -0.34),  # Mahakam at Samarinda
    (114.39, -3.43, 114.67, -3.05),  # Barito at Banjarmasin
] if EXTRACT == "kalimantan" else [
    (98.45, 2.28, 99.21, 2.98),  # Toba
    (96.81, 4.52, 97.13, 4.69),  # Laut Tawar
    (100.12, -0.45, 100.30, -0.15),  # Maninjau
    (100.44, -0.75, 100.65, -0.48),  # Singkarak
    (101.4, -2.27, 101.7, -1.81),  # Kerinci
    (103.79, -5.02, 104.1, -4.74),  # Ranau
    (100.48, 0.15, 101.04, 0.57),  # Koto Panjang
    (100.64, -1.16, 100.91, -0.91),  # Diatas and Dibawah
]


def inland():
    for box in WINDOWS:
        w, s, e, n = box
        sources = []
        try:
            for a in range(int(w // 3) * 3, int(e // 3) * 3 + 1, 3):
                for b in range(int(s // 3) * 3, int(n // 3) * 3 + 1, 3):
                    key = f"{'S' if b < 0 else 'N'}{abs(b):02}E{a:03}"
                    sources.append(rasterio.open(Path("raw/tutupan", key + ".tif")))
            grid, tr = merge(sources, bounds=box, res=1 / 3000, resampling=Resampling.nearest)
        finally:
            for f in sources:
                f.close()
        water = grid[0] == 80
        for geom, _ in shapes(water.astype("uint8"), mask=water, transform=tr):
            polygon = meters(sh.geometry.shape(geom)).buffer(0)
            if polygon.area > 2e6:
                yield polygon.simplify(40)


def main():
    groups = defaultdict(list)
    fragments = defaultdict(list)
    for lake in inland():
        w, s, e, n = lake.bounds
        a, b = tile(w, n)
        c, d = tile(e, s)
        for i in range(a, c + 1):
            for j in range(b, d + 1):
                cut = sh.intersection(lake, sh.box(*bounds(i, j)))
                for g in parts(cut):
                    if g.area > 1000:
                        fragments[i, j].append(g)
    for (i, j), polys in fragments.items():
        box = bounds(i, j)
        x, y = (box[0] + box[2]) // 2, (box[1] + box[3]) // 2
        city = owner(x, y)
        region = json.loads((city / "city.json").read_bytes())["coverage"][0]
        assert region in IDS
        name = f"{region}{i}-{j}"
        path = metro.maps.city_tile(city, name)
        if path.exists():
            raw = gzip.decompress(path.read_bytes())
            end = 4 + int.from_bytes(raw[:4], "little")
            item, body = json.loads(raw[4:end]), raw[end:]
        else:
            item, body = (
                {"x": x, "y": y, "bounds": box, "roads": [], "green": [], "water": [], "count": 0},
                b"",
            )
        # Split polygons with small interior islands into simple faces for the tile format.
        for g in polys:
            faces = sh.get_parts(sh.constrained_delaunay_triangles(g)) if g.interiors else [g]
            for face in faces:
                ring = points(face.exterior.coords[:-1])
                if ring not in item["water"]:
                    item["water"].append(ring)
        metro.maps.catalog()["tiles", name] = path
        groups[region].append((metro.pack(name, item, body), polys))
    for region, items in groups.items():
        path = metro.maps.dataset("metro-" + region)
        meta, grid = read(path)
        w, h, x, y, cell = meta["grid"]
        mask = rasterize(
            [(p, 1) for _, polys in items for p in polys],
            out_shape=(h, w),
            transform=Affine(cell, 0, x, 0, cell, y),
            dtype="u1",
        )
        grid = grid.copy()
        grid[mask > 0] = 0
        entries = {t["id"]: t for t in meta["tiles"]}
        entries.update({t["id"]: t for t, _ in items})
        meta["tiles"] = list(entries.values())
        head = json.dumps(meta, separators=(",", ":")).encode()
        path.write_bytes(gzip.compress(struct.pack("<I", len(head)) + head + grid.tobytes(), mtime=0))
        metro.maps.publish(path)
        print(region, len(items), int(mask.sum()))


if __name__ == "__main__":
    main()
