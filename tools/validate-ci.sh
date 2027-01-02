#!/usr/bin/env bash
set -euo pipefail
# OSM stages its proposed data first. A regular PR starts with a clean index.
proposed=$(git write-tree)
check_tree() {
  git diff --exit-code
  git diff --cached --exit-code "$proposed"
  local untracked
  untracked=$(git ls-files --others --exclude-standard)
  if [[ -n "$untracked" ]]; then
    printf 'Unexpected untracked files:\n%s\n' "$untracked"
    return 1
  fi
}

python3 tools/test_raw_data.py
python3 tools/test_osm_feed.py
python3 tools/test_osm_publish.py
npm run build
check_tree
node --test tools/*.test.mjs
check_tree
mkdir _site
cp index.html 404.html licensing.html favicon.ico visits.js embed.js leaflet-indomap.js app.js sw.js robots.txt sitemap.xml THIRD_PARTY_NOTICES.txt _site/
cp --parents leaflet/index.html leaflet/demo.html leaflet/playground.html leaflet/playground.js leaflet/playground.css leaflet/renderer.js leaflet/language.js leaflet/controls.js leaflet/controls.css _site/
cp -R assets data _site/
find regions -path 'regions/*/*/map/*.bin.gz' -type f -exec cp --parents -t _site/ {} +
cp --parents regions/special-capital-region-of-jakarta/coverage.bin.gz regions/special-capital-region-of-jakarta/landmarks.json _site/
node tools/compact-tiles.mjs
node tools/version-app.mjs _site
node tools/site-size.mjs _site
bash tools/smoke-map.sh
