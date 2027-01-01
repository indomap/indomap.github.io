"""Build the source inventory from local downloads. Needs Python 3.11 and osmium."""

import hashlib
import json
import re
from pathlib import Path

GROUPS = {
    "java": "banten special-capital-region-of-jakarta west-java central-java special-region-of-yogyakarta east-java",
    "sumatra": "aceh north-sumatra west-sumatra riau riau-islands jambi bengkulu south-sumatra bangka-belitung-islands lampung",
    "kalimantan": "north-kalimantan west-kalimantan central-kalimantan east-kalimantan south-kalimantan",
    "sulawesi": "west-sulawesi north-sulawesi southeast-sulawesi central-sulawesi south-sulawesi gorontalo",
    "maluku": "maluku north-maluku",
    "papua": "papua west-papua southwest-papua central-papua highland-papua south-papua",
    "nusa-tenggara": "bali west-nusa-tenggara east-nusa-tenggara",
}
BOUNDARY = "1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc"
TRANSIT = "e53415e53097986ffa151246c84f689583e3c15b"


def digest(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def generate(root):
    import osmium

    files = []
    boxes = {}

    def add(path, kind, url, version, groups):
        files.append(
            {
                "path": path.relative_to(root).as_posix(),
                "kind": kind,
                "url": url,
                "version": version,
                "regions": groups,
                "bytes": path.stat().st_size,
                "sha256": digest(path),
            }
        )

    for region in GROUPS:
        path = root / f"{region}.osm.pbf"
        with osmium.io.Reader(str(path)) as reader:
            header = reader.header()
            stamp = header.get("osmosis_replication_timestamp")
            base = f"https://download.geofabrik.de/asia/indonesia/{region}"
            if (
                not stamp
                or header.get("osmosis_replication_base_url") != base + "/updates"
            ):
                raise ValueError(f"Unexpected PBF source: {path}")
            boxes[region] = header.box()
        date = stamp[2:10].replace("-", "")
        add(path, "osm", f"{base}-{date}.osm.pbf", stamp, [region])

    for level in ("ADM1", "ADM2"):
        suffix = "_simplified" if level == "ADM2" else ""
        url = f"https://www.geoboundaries.org/data/snapshots/{BOUNDARY}/gbOpen/IDN/{level}/geoBoundaries-IDN-{level}{suffix}.geojson"
        add(root / (level.lower() + ".json"), "boundaries", url, BOUNDARY, list(GROUPS))

    for mode in ("krl", "mrt", "lrt"):
        url = f"https://raw.githubusercontent.com/kangfarih/sobat-krl-master-data/{TRANSIT}/data/gtfs/{mode}/gtfs.zip"
        add(root / (mode + ".zip"), "gtfs", url, TRANSIT, ["java"])
    path = root / "tj.zip"
    add(
        path,
        "gtfs",
        "https://gtfs.transjakarta.co.id/files/file_gtfs.zip",
        "sha256-" + digest(path)[:16],
        ["java"],
    )

    for kind, folder, side in [("dem", root, 1), ("cover", root / "tutupan", 3)]:
        paths = sorted(
            folder.glob("Copernicus_DSM_*.tif" if kind == "dem" else "*.tif")
        )
        if not paths:
            raise ValueError(f"No {kind} tiles")
        for path in paths:
            match = re.search(r"([NS])(\d\d)(?:_00_)?E(\d{3})", path.stem)
            if not match:
                raise ValueError(path)
            sign, lat, lon = match.groups()
            x, y = int(lon), int(lat) * (-1 if sign == "S" else 1)
            regions = [
                key
                for key, box in boxes.items()
                if box.bottom_left.lon < x + side
                and box.top_right.lon > x
                and box.bottom_left.lat < y + side
                and box.top_right.lat > y
            ]
            if kind == "dem":
                resolution = {"10": 30, "30": 90}[path.stem.split("_")[3]]
                url = f"https://copernicus-dem-{resolution}m.s3.amazonaws.com/{path.stem}/{path.name}"
                version = f"GLO-{resolution}-" + digest(path)[:16]
            else:
                url = f"https://esa-worldcover.s3.eu-central-1.amazonaws.com/v200/2021/map/ESA_WorldCover_10m_2021_v200_{path.stem}_Map.tif"
                version = "2021-v200"
            add(path, kind, url, version, regions or list(GROUPS))
    return {
        "schema": 1,
        "regions": {k: v.split() for k, v in GROUPS.items()},
        "files": files,
    }


if __name__ == "__main__":
    manifest = generate(Path("raw"))
    target = Path("raw-manifest.json")
    if target.exists():
        old = {row["path"] for row in json.loads(target.read_bytes())["files"]}
        missing = old - {row["path"] for row in manifest["files"]}
        if missing:
            raise ValueError(f"Local inventory incomplete: {sorted(missing)[:5]}")
    target.write_bytes((json.dumps(manifest, indent=2) + "\n").encode())
    print(len(manifest["files"]), "files")
