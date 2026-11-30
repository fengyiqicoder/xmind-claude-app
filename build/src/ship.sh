#!/bin/bash
# rebuild the shipped app + the maintainer's after-build steps (apps/BENCHMARK_GUIDE.md "After every build")
set -e
R=$STORE_REPO
cd "$(dirname "$0")/.."
python3 src/rebuild.py "$R/apps/mind-map/index.html"
cd "$R"
python3 data/i18n/apply.py mind-map
python3 data/icons/apply_dock_icons.py mind-map
python3 data/apply_install_prompt.py mind-map
