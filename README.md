# Blood Crawl of SPLORR!!

Play it: https://playdeezgames.github.io/blood-crawl-of-splorr/

An experiment: a first-person wireframe dungeon crawler written in [Blood](https://blood-lang.org/) and
compiled to WebAssembly, in the visual style of VHS Bootlegger of SPLORR!!. Five random floors; each
has a key and a locked stairwell; the Master Tape is at the bottom.

Made by an AI agent (Claude Code) at the author's direction. Font: m5x7 by Daniel Linssen (CC0).

## Building

Needs Blood 0.0.28 (`~/.blood/bin/blood`), Clang and `wasm-ld`.

- `tools/build.sh` builds `build/web`; serve that folder over HTTP.
- `tools/pages.sh` builds it into `docs/`, which GitHub Pages serves.
- `tools/test.sh` checks everything and tests the rules natively, including 200 games played by a bot.
- `node tools/soak.mjs` plays the built wasm with random keys and fails on any trap or bad coordinate.

## Layout

- `game/`: the rules, with no drawing (`crawl.game`).
- `web/main.blood`: the renderer and the functions the page calls (`crawl.web`).
- `page/index.html`: canvas, text, sound, music and input.

`?seed=N` in the address plays the same dungeon again. `crawlShow(what, key)` in the console puts one
monster or item in front of you (see `crawl_qa_show`).
