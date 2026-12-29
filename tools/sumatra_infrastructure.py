"""Align OSM traffic lights and toll gates to the roads in the finished tiles."""

import gzip
import json
import math
from collections import defaultdict

import build_metro as metro
import build_region_infrastructure as infra
from build_infrastructure import project
from osm_region import EXTRACT
from build_sumatra import IDS, ROOT, tile


def main():
    nodes = json.loads((ROOT / "nodes.json").read_bytes())
    if EXTRACT == "sumatra":
        path = ROOT / "bangka-signals.json"
        if not path.exists():
            found = infra.ask("node[highway=traffic_signals](-3.5,105.1,-1.4,109);out;")
            path.write_text(json.dumps([[q["lon"], q["lat"], "traffic_signals", ""] for q in found]))
        nodes.extend(json.loads(path.read_bytes()))
    points = defaultdict(list)
    for lon, lat, k, label in nodes:
        if k in ("traffic_signals", "toll_booth"):
            x, y = project(lon, lat)
            points[tile(x, y)].append((x, y, k))
    index = [r for r in json.loads(infra.OUT.read_bytes()) if r["id"] not in IDS]
    for region in IDS:
        entries = infra.meta(metro.maps.dataset("metro-" + region))[0]["tiles"]
        selected, lights, tolls = [], [], []
        for t in entries:
            name = t["id"]
            coords = tuple(map(int, name[len(region) :].split("-")))
            if coords not in points:
                continue
            selected.append(dict(t, region=region, grades={}, flow="", file=metro.maps.tile("metro", name)))
            for x, y, k in points[coords]:
                (lights if k == "traffic_signals" else tolls).append((x, y, {}))
        g = infra.Ground(selected, region)
        signals = infra.signals(g, lights, [])
        toll, _ = infra.toll_gates(g, tolls, infra.sh.STRtree([]))
        print(region, len(signals), len(toll))
        if not signals and not toll:
            path = metro.maps.dataset("infra-" + region)
            path.unlink(missing_ok=True)
            metro.maps.publish(path)
            continue
        xs, ys = zip(*(p[:2] for p in signals + toll))
        limits = [math.floor(min(xs)), math.floor(min(ys)), math.ceil(max(xs)), math.ceil(max(ys))]
        counts = {
            "toll": len(toll),
            "rest": 0,
            "signals": len(signals),
            "junctions": sum(len(s[2]) > 2 for s in signals),
            "cross": 0,
            "towers": 0,
            "ranks": 0,
        }
        index.append({"id": region, "bounds": limits, "counts": counts, "rest": []})
        data = infra.compact({"toll": toll, "signals": signals, "cross": [], "power": [], "ranks": []})
        path = metro.maps.dataset("infra-" + region)
        path.write_bytes(gzip.compress(json.dumps(data, separators=(",", ":")).encode(), mtime=0))
        metro.maps.publish(path)
    infra.OUT.write_bytes(("[\n" + ",\n".join("  " + json.dumps(r) for r in index) + "\n]\n").encode())


if __name__ == "__main__":
    main()
