// Plays the built wasm (not the native tests) with random keys, to show that nothing traps: Blood checks
// all arithmetic and indexing, and one trap ends the game. Usage: node tools/soak.mjs [presses]
import { readFileSync } from "node:fs";
const presses = Number(process.argv[2] || 50000);
let ex, polys = 0, bad = 0, texts = new Set();
const dec = new TextDecoder();
const ok = (...v) => { for (const x of v) if (!Number.isFinite(x)) bad++; };
const env = {
  cv_poly: (p, n) => { polys++; ok(...new Float32Array(ex.memory.buffer, p, n)); },
  cv_line: (...a) => ok(...a.slice(0, 4)),
  cv_text: (x, y, p, n) => { texts.add(dec.decode(new Uint8Array(ex.memory.buffer, p, n)).replace(/\d+/g, "#")); },
  cv_sound: (id) => { if (id > 11) bad++; },
};
const { instance } = await WebAssembly.instantiate(readFileSync(new URL("../build/web/game.wasm", import.meta.url)), { env });
ex = instance.exports;
if (ex.__wasm_call_ctors) ex.__wasm_call_ctors();
let s = 12345;
const rnd = (n) => { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return (s >>> 8) % n; };
// Mostly forward, turning now and then, always hitting: gets about more than an even mix would.
const KEYS = [0, 0, 0, 0, 0, 0, 2, 3, 3, 4, 5, 1, 6, 6, 6, 8, 7];
const started = Date.now();
let g = ex.crawl_new(1), frames = 0;
for (let i = 0; i < presses; i++) {
  ex.crawl_press(g, KEYS[rnd(KEYS.length)]);
  if (i % 4 === 0) { ex.crawl_frame(g, 1 / 60); frames++; }
  if (i % 97 === 0) ex.crawl_qa_show(g, rnd(11), rnd(2)); // floors and things random play rarely reaches
}
console.log(`${presses} presses, ${frames} frames, ${polys} polygons, ${bad} bad values, ` +
  `${((Date.now() - started) / frames).toFixed(3)} ms a frame, memory ${ex.memory.buffer.byteLength >> 10} KB`);
for (const want of ["YOU DIED", "THE MASTER TAPE IS YOURS", "ABOUT"]) if (!texts.has(want)) { console.log("never saw", want); bad++; }
process.exit(bad ? 1 : 0);
