#!/usr/bin/env bash
# Build the wasm and copy it to docs/ for GitHub Pages (served from main, /docs).
# Does not commit or push.
set -euo pipefail
cd "$(dirname "$0")/.."
tools/build.sh
rm -rf docs
mkdir docs
cp -r build/web/. docs/
chmod 644 docs/game.wasm
touch docs/.nojekyll
echo "docs/ ready: $(du -sh docs | cut -f1)"
