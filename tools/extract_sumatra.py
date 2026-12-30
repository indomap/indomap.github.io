"""Extract regional roads, buildings, waterways and settlements from Geofabrik OSM."""

import json
import pickle

import osmium

from osm_region import ROOT
ROADS = {
    "motorway": 0,
    "trunk": 1,
    "primary": 2,
    "secondary": 3,
    "tertiary": 4,
    "residential": 5,
    "living_street": 5,
    "unclassified": 5,
    "service": 6,
    "track": 6,
}


class Extract(osmium.SimpleHandler):
    def __init__(self, root=ROOT, *, residential=False):
        super().__init__()
        self.root = root
        self.residential = residential
        self.files = {}
        self.places = []
        self.nodes = []
        self.count = 0

    def node(self, node):
        if not len(node.tags):
            return
        tags = node.tags
        extra = tags.get("shop") or tags.get("barrier") or tags.get("highway")
        if extra in ("traffic_signals", "toll_booth", "convenience", "supermarket"):
            self.nodes.append([node.location.lon, node.location.lat, extra, tags.get("name", "")])
        kind = tags.get("place") or tags.get("amenity") or tags.get("tourism")
        if kind and (tags.get("name") or kind == "fuel"):
            self.places.append((kind, tags.get("name", ""), node.location.lon, node.location.lat))

    def way(self, way):
        tags = way.tags
        # Many markets are mapped as a building or a plot without a separate POI.
        if tags.get("amenity") == "marketplace":
            points = [(p.lon, p.lat) for p in way.nodes if p.location.valid()]
            if points:
                lon, lat = (sum(axis) / len(axis) for axis in zip(*points))
                self.nodes.append([lon, lat, "marketplace", tags.get("name", "")])
        height = 0
        if "building" in tags and way.is_closed():
            kind = 9
            try:
                height = float(tags.get("height") or float(tags.get("building:levels", "0")) * 3.4)
            except ValueError:
                pass
        elif "highway" in tags:
            kind = ROADS.get(tags.get("highway").removesuffix("_link"))
            if kind is None:
                return
        elif tags.get("railway") in ("rail", "light_rail"):
            kind = 7
        elif tags.get("waterway") in ("river", "canal", "stream"):
            kind = 8
        elif way.is_closed() and (
            tags.get("natural") == "water"
            or tags.get("waterway") == "riverbank"
            or tags.get("landuse") == "reservoir"
        ):
            kind = 10
        elif way.is_closed() and (
            tags.get("landuse") in ("forest", "grass", "cemetery")
            or tags.get("natural") == "wood"
            or tags.get("leisure") == "park"
        ):
            kind = 11
        elif self.residential and way.is_closed() and tags.get("landuse") == "residential":
            kind = 12
        else:
            return
        try:
            coords = [
                (
                    round((p.lon - 106.83514670871315) * 110672.82753326274),
                    round((p.lat + 6.181184035345233) * 110540),
                )
                for p in way.nodes
            ]
        except osmium.InvalidLocationError:
            return
        if len(coords) < 2:
            return
        key = tuple(v // 100000 for v in coords[0])
        if key not in self.files:
            self.files[key] = (self.root / f"{key[0]}_{key[1]}.dat").open("wb")
        pickle.dump((kind, coords, height), self.files[key])
        self.count += 1
        if self.count % 200000 == 0:
            print(self.count)


if __name__ == "__main__":
    ROOT.mkdir(exist_ok=True)
    handler = Extract()
    handler.apply_file(str(ROOT.with_suffix(".osm.pbf")), locations=True, idx="sparse_mem_array")
    for f in handler.files.values():
        f.close()
    print(handler.count, len(handler.places))
    (ROOT / "nodes.json").write_text(json.dumps(handler.nodes))
    (ROOT / "places.pkl").write_bytes(pickle.dumps(handler.places))
