"""Extract OSM airside geometry and buildings next to aprons from Geofabrik PBFs."""

import json
import sys

import osmium
from build_airfields import RAW, point

KINDS = {"runway", "taxiway", "apron", "terminal", "hangar", "jet_bridge", "aerodrome"}


def extract(area):
    path = RAW / (area + ".osm.pbf")
    rows = []
    grid = set()

    def ways(*tags):
        return (
            osmium.FileProcessor(str(path))
            .with_locations()
            .with_filter(osmium.filter.EntityFilter(osmium.osm.WAY))
            .with_filter(osmium.filter.KeyFilter(*tags))
        )

    def vertices(way):
        return [
            [round(v, 1) for v in point(n.lon, n.lat)]
            for n in way.nodes
            if n.location.valid()
        ]

    for w in ways("aeroway", "building"):
        kind = w.tags.get("aeroway") or w.tags.get("building")
        if kind not in KINDS:
            continue
        pts = vertices(w)
        if len(pts) < 2:
            continue
        rows.append([kind, dict(w.tags), pts])
        if kind == "apron":
            for x, z in pts:
                grid.update(
                    (int(x // 500) + i, int(z // 500) + j)
                    for i in range(-1, 2)
                    for j in range(-1, 2)
                )

    for w in ways("building"):
        if len(w.nodes) < 4 or not w.nodes[0].location.valid():
            continue
        n = w.nodes[0]
        x, z = point(n.lon, n.lat)
        if (int(x // 500), int(z // 500)) not in grid:
            continue
        if w.tags.get("aeroway") or w.tags.get("building") in KINDS:
            continue
        rows.append(["building", dict(w.tags), vertices(w)])
    (RAW / f"air-{area}.json").write_text(json.dumps(rows))
    print(area, len(rows), flush=True)


if __name__ == "__main__":
    for region in sys.argv[1:]:
        extract(region)
