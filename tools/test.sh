#!/usr/bin/env bash
# Check everything, then run the rules' tests natively (they include 200 whole games played by a bot).
set -euo pipefail
cd "$(dirname "$0")/.."
export PATH="$HOME/.blood/bin:$PATH"
blood check
blood test --engine native --release --show-output
