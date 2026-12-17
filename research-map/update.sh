#!/usr/bin/env bash
# Rebuild the research map on the Publications page after changing _publications/ or themes.yaml.
#   pip install pyyaml && bash research-map/update.sh
set -euo pipefail
cd "$(dirname "$0")"
python3 from_publications.py
python3 build.py --out site
cp site/research-map.js ../assets/js/research-map.js
echo "Updated assets/js/research-map.js"
