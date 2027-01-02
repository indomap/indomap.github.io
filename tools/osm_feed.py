"""Bounded downloads and preflight for the Geofabrik Indonesia feed."""

import os
import shutil
import ssl
import subprocess
import sys
import time
from datetime import datetime
from http.client import IncompleteRead
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

FEED = "https://download.geofabrik.de/asia/indonesia-updates/"
AGENT = "INDOMAP/1.0 (+https://github.com/indomap/indomap.github.io)"
DELAYS = (5, 15, 45, 120)
TRANSIENT = {408, 425, 429, 500, 502, 503, 504}


class Unavailable(Exception):
    """Temporary failure. No batch may be published."""


def read_url(url, limit):
    try:
        with urlopen(
            Request(url, headers={"User-Agent": AGENT}), timeout=30
        ) as response:
            data = response.read(limit + 1)
            size = response.headers.get("Content-Length")
            if size and len(data) < int(size) and len(data) <= limit:
                raise Unavailable("incomplete response")
            return data
    except HTTPError as error:
        error.close()
        if error.code not in TRANSIENT:
            raise
        raise Unavailable(f"HTTP {error.code}") from error
    except (OSError, IncompleteRead) as error:
        reason = error.reason if isinstance(error, URLError) else error
        if isinstance(reason, ssl.SSLCertVerificationError):
            raise
        raise Unavailable(str(reason)) from error


def read_ipv4(url, limit):
    # Keep IPv4 local to this request. Do not modify Python's global DNS resolver.
    result = subprocess.run(
        [
            "curl",
            "--disable",
            "--ipv4",
            "--location",
            "--proto",
            "=https",
            "--max-redirs",
            "4",
            "--connect-timeout",
            "15",
            "--max-time",
            "90",
            "--max-filesize",
            str(limit),
            "--silent",
            "--show-error",
            "--user-agent",
            AGENT,
            "--write-out",
            "%{http_code}",
            url,
        ],
        capture_output=True,
        check=False,
    )
    if result.returncode:
        error = result.stderr.decode(errors="replace").strip()
        if result.returncode in (5, 6, 7, 16, 18, 28, 52, 55, 56, 92):
            raise Unavailable(error)
        raise RuntimeError(error)
    status = int(result.stdout[-3:])
    if status in TRANSIENT:
        raise Unavailable(f"HTTP {status}")
    if status != 200:
        raise RuntimeError(f"Geofabrik HTTP {status}")
    return result.stdout[:-3]


def fetch(name):
    limit = 50_000_000 if name.endswith(".osc.gz") else 65536
    for attempt in range(len(DELAYS) + 1):
        ipv4 = attempt % 2 and shutil.which("curl")
        mode = "IPv4" if ipv4 else "default"
        try:
            data = (read_ipv4 if ipv4 else read_url)(FEED + name, limit)
            if len(data) > limit:
                raise ValueError(f"Oversized response: {name}")
            if not data:
                raise Unavailable("empty response")
            return data
        except Unavailable as error:
            print(
                f"Geofabrik {name}, attempt {attempt + 1} ({mode}): {error}",
                file=sys.stderr,
                flush=True,
            )
            if attempt == len(DELAYS):
                message = f"Geofabrik tidak dapat dijangkau untuk {name} setelah {attempt + 1} percobaan. Peta dan nomor urutan tetap. Jalankan ulang job saat koneksi pulih."
                if os.environ.get("GITHUB_STEP_SUMMARY"):
                    with open(
                        os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf8"
                    ) as summary:
                        print(message, file=summary)
                raise Unavailable(message) from error
            delay = DELAYS[attempt]
            if isinstance(error.__cause__, HTTPError):
                retry = (error.__cause__.headers or {}).get("Retry-After", "")
                if retry.isdecimal() and len(retry) < 8:
                    delay = max(delay, min(int(retry), 300))
            time.sleep(delay)


def state(raw):
    fields = dict(
        line.split("=", 1)
        for line in raw.decode().splitlines()
        if "=" in line and not line.startswith("#")
    )
    stamp = fields["timestamp"].replace("\\:", ":")
    datetime.fromisoformat(stamp)
    number = int(fields["sequenceNumber"])
    if not 0 < number <= 999_999_999:
        raise ValueError("Unexpected sequence number")
    return number, stamp


if __name__ == "__main__":
    raw = fetch("state.txt")
    number, stamp = state(raw)
    print(f"Geofabrik Indonesia #{number} ({stamp})")
    if len(sys.argv) == 2:
        Path(sys.argv[1]).write_bytes(raw)
