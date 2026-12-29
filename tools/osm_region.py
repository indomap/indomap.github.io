"""Select the Geofabrik extract and its matching province views."""

import os
from pathlib import Path

EXTRACT = os.environ.get("MAP_EXTRACT", "sumatra")
if EXTRACT == "kalimantan":
    IDS = ["westkalimantan", "centralkalimantan", "southkalimantan", "eastkalimantan", "northkalimantan"]
elif EXTRACT == "sulawesi":
    IDS = ["northsulawesi", "gorontalo", "centralsulawesi", "westsulawesi", "southsulawesi", "southeastsulawesi"]
elif EXTRACT == "papua":
    IDS = ["papua", "westpapua", "southwestpapua", "centralpapua", "highlandpapua", "southpapua"]
elif EXTRACT == "maluku":
    IDS = ["maluku", "northmaluku"]
elif EXTRACT == "sumatra":
    IDS = [
        "aceh",
        "northsumatra",
        "westsumatra",
        "riau",
        "riauislands",
        "jambi",
        "southsumatra",
        "bengkulu",
        "lampung",
        "bangkabelitung",
    ]
else:
    raise ValueError(f"Unknown MAP_EXTRACT: {EXTRACT}")
ROOT = Path("raw") / EXTRACT
