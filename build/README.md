# Build

`../index.html` is generated from the files in this folder. From this folder run:

    bash src/ship.sh

`src/ship.sh` copies `src/index.orig.html` and applies every `src/pNN_*.py` patch in order (`src/rebuild.py`), copies the result to the store, then runs the store's three after-build steps (`data/i18n/apply.py`, `data/icons/apply_dock_icons.py`, `data/apply_install_prompt.py`) and checks the markers.

The build writes `$STORE_REPO/apps/mind-map/index.html`, so it needs a checkout of [Claude AppStore](https://github.com/fengyiqicoder/claude-appstore). Paths written as `$STORE_REPO` (that checkout) are placeholders and must be set before building: replace them in the scripts (the Python files use them as literal text). It needs Python 3 and Node, and no network.

Checked on 2026-12-03: with the store at the commit that shipped this `index.html`, the build reproduces it and the dictionary in `../i18n/` byte for byte.
