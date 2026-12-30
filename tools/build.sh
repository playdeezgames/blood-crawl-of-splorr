#!/usr/bin/env bash
# Build the wasm game and its page into build/web. Needs Blood 0.0.28 and wasm-ld.
set -euo pipefail
cd "$(dirname "$0")/.."
export PATH="$HOME/.blood/bin:$PATH"
mkdir -p build/web
blood build crawl.web --target wasm32-unknown-unknown --emit cdylib -o build/web/game.wasm
cp page/index.html build/web/
cp assets/font/m5x7.png build/web/font.png
echo "built build/web ($(stat -c %s build/web/game.wasm) bytes of wasm)"
