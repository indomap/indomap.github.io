#!/usr/bin/env bash
set -euo pipefail
mkdir -p raw/smoke
python3 -m http.server 8127 --bind 127.0.0.1 --directory _site >raw/smoke/server.log 2>&1 &
server=$!
trap 'kill "$server" 2>/dev/null || true' EXIT
curl --retry 5 --retry-connrefused -fsS http://127.0.0.1:8127/ -o /dev/null
kill -0 "$server"
node tools/smoke-map.mjs
