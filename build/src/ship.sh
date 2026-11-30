#!/bin/bash
# rebuild the shipped app + the maintainer's after-build steps (apps/BENCHMARK_GUIDE.md "After every build").
# Builds into a scratch copy first, so a failing patch never leaves a half-built file in apps/.
set -e
R=$STORE_REPO
cd "$(dirname "$0")/.."
TMP="$(pwd)/src/rebuilt.html"
python3 src/rebuild.py "$TMP"
cp "$TMP" "$R/apps/mind-map/index.html"
cd "$R"
python3 data/i18n/apply.py mind-map
python3 data/icons/apply_dock_icons.py mind-map
python3 data/apply_install_prompt.py mind-map
grep -q 'st!=="installed"' apps/mind-map/index.html
grep -q '/\*DOCK_ART\*/' apps/mind-map/index.html
grep -q '/\*INSTALL_PROMPT\*/' apps/mind-map/index.html
echo "shipped OK"
