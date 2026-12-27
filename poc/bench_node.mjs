// Node microbench: Blood wasm core vs hand-written JS doing the same flat-array work.
// Same V8 (Node 22). No DOM. Shows the core cost and the wasm/JS boundary price.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const wasmBytes = fs.readFileSync(fileURLToPath(new URL('./blood-core/hem.wasm', import.meta.url)));
const { instance } = await WebAssembly.instantiate(wasmBytes);
const e = instance.exports;
e.__wasm_call_ctors();

const alloc = (bytes) => { const p = e.blood_alloc(bytes, 16) >>> 0; if (!p) throw new Error('alloc'); return p; };
const mem = e.memory.buffer;

function makeWasm(n, K = 0) {
  const words = (n + 31) >>> 5;
  const valsP = alloc(n * 8), dirtyP = alloc(words * 4), rangeP = alloc(8), outP = alloc(n * 4);
  const oldP = alloc(K * 4), newP = alloc(K * 4), posP = alloc(K * 4), seqP = alloc(K * 4), tailsP = alloc(K * 4), parP = alloc(K * 4), keepP = alloc(K);
  const values = new Float64Array(e.memory.buffer, valsP, n);
  const dirty = new Uint32Array(e.memory.buffer, dirtyP, words);
  const range = new Uint32Array(e.memory.buffer, rangeP, 2);
  const out = new Uint32Array(e.memory.buffer, outP, n);
  const seq = new Int32Array(e.memory.buffer, seqP, K);
  range[0] = 0xffffffff; range[1] = 0;
  if (K) new Int32Array(e.memory.buffer, posP, K).fill(-1);
  return {
    values, dirty, range, out, seq,
    n, words, valsP, dirtyP, rangeP, outP, oldP, newP, posP, seqP, tailsP, parP, keepP, keep: new Uint8Array(e.memory.buffer, keepP, K),
  };
}
function makeJs(n) {
  return {
    values: new Float64Array(n), dirty: new Uint32Array((n + 31) >>> 5), range: new Uint32Array(2),
    out: new Uint32Array(n), n,
  };
}

// ---- JS reference implementations (same algorithm) ----
function jsSet(s, sig, v) {
  if (s.values[sig] === v) return 0;
  s.values[sig] = v;
  const word = sig >>> 5;
  s.dirty[word] |= 1 << (sig & 31);
  if (word < s.range[0]) s.range[0] = word;
  if (word + 1 > s.range[1]) s.range[1] = word + 1;
  return 1;
}
function jsFlush(s) {
  const lo = s.range[0], hi = s.range[1];
  if (lo >= hi) return 0;
  const dirty = s.dirty, out = s.out;
  let n = 0;
  for (let i = lo; i < hi; i++) {
    let w = dirty[i];
    if (w !== 0) {
      dirty[i] = 0;
      while (w !== 0) {
        out[n++] = (i << 5) | (31 - Math.clz32(w & -w));
        w &= w - 1;
      }
    }
  }
  s.range[0] = 0xffffffff; s.range[1] = 0;
  return n;
}
function jsBump(s, base, count, delta) {
  if (count === 0) return 0;
  const values = s.values;
  for (let i = 0; i < count; i++) values[base + i] += delta;
  const first = base >>> 5, last = (base + count - 1) >>> 5;
  const endBit = (base + count) & 31;
  for (let w = first; w <= last; w++) {
    let mask = 0xffffffff;
    if (w === first) mask = mask << (base & 31);
    if (w === last && endBit !== 0) mask = mask & ((1 << endBit) - 1);
    s.dirty[w] |= mask;
  }
  if (first < s.range[0]) s.range[0] = first;
  if (last + 1 > s.range[1]) s.range[1] = last + 1;
  return count;
}
function jsLis(seq, n, oldPos, tails, parent, keep) {
  // seq already holds old positions of new order, -1 for new keys
  for (let j = 0; j < n; j++) { keep[j] = 0; parent[j] = -1; }
  let len = 0;
  for (let j = 0; j < n; j++) {
    const v = seq[j];
    if (v >= 0) {
      let lo = 0, hi = len;
      while (lo < hi) {
        const mid = (lo + hi) >>> 1;
        if (seq[tails[mid]] < v) lo = mid + 1; else hi = mid;
      }
      if (lo > 0) parent[j] = tails[lo - 1];
      tails[lo] = j;
      if (lo === len) len++;
    }
  }
  if (len > 0) for (let k = tails[len - 1]; k >= 0; k = parent[k]) keep[k] = 1;
  return len;
}

function bench(label, fn, ops = 200000) {
  // warmup a fraction of the measured work
  fn(Math.max(1, Math.floor(ops / 8)));
  let best = Infinity;
  for (let r = 0; r < 5; r++) {
    const t0 = process.hrtime.bigint();
    fn(ops);
    const ns = Number(process.hrtime.bigint() - t0);
    best = Math.min(best, ns / ops);
  }
  return best;
}

// ---- 1) sparse set+flush across working-set sizes ----
console.log('sparse set+flush (random cell, ns/iter)');
for (const n of [1024, 65536, 1 << 20, 1 << 24]) {
  const w = makeWasm(n), j = makeJs(n);
  let x = 0x12345678;
  const iters = Math.min(500000, Math.max(50000, (1 << 26) / n));
  const mask = n - 1;
  const runW = (k) => { for (let i = 0; i < k; i++) { x = (Math.imul(x, 1664525) + 1013904223) | 0; const sig = (x >>> 8) & mask; e.hem_set(w.valsP, n, w.dirtyP, w.words, w.rangeP, 2, sig, i + 0.5); e.hem_flush(w.dirtyP, w.words, w.rangeP, 2, w.outP, n); } };
  const runJ = (k) => { for (let i = 0; i < k; i++) { x = (Math.imul(x, 1664525) + 1013904223) | 0; const sig = (x >>> 8) & mask; jsSet(j, sig, i + 0.5); jsFlush(j); } };
  const tw = bench('w', runW, iters), tj = bench('j', runJ, iters);
  console.log(`N=${n.toString().padStart(9)}  wasm ${tw.toFixed(2)} ns  js ${tj.toFixed(2)} ns  ratio ${(tj / tw).toFixed(2)}x`);
}

// ---- 2) dense bump+flush ----
console.log('dense bump+flush (ns/cell)');
for (const n of [1024, 65536, 1 << 20]) {
  const w = makeWasm(n), j = makeJs(n);
  const reps = Math.max(10, Math.floor(2e6 / n));
  const runW = (k) => { for (let i = 0; i < k; i++) { e.hem_bump(w.valsP, n, w.dirtyP, w.words, w.rangeP, 2, 0, n, 1); e.hem_flush(w.dirtyP, w.words, w.rangeP, 2, w.outP, n); } };
  const runJ = (k) => { for (let i = 0; i < k; i++) { jsBump(j, 0, n, 1); jsFlush(j); } };
  const tw = bench('w', runW, reps) / n, tj = bench('j', runJ, reps) / n;
  console.log(`N=${n.toString().padStart(9)}  wasm ${tw.toFixed(3)} ns  js ${tj.toFixed(3)} ns  ratio ${(tj / tw).toFixed(2)}x`);
}

// ---- 3) LIS on shuffled and reversed permutations ----
console.log('LIS (ns/item)');
for (const n of [1024, 10000, 100000]) {
  const K = n;
  const w = makeWasm(64, K);
  const seqA = new Int32Array(e.memory.buffer, w.seqP, K);
  const posA = new Int32Array(e.memory.buffer, w.posP, K);
  // JS arrays: build seq directly (old_pos lookup skipped in both for apples-to-apples? wasm includes key lookup)
  // Use hem_lis on reverse and shuffle via keys.
  const oldKeys = new Int32Array(e.memory.buffer, w.oldP, K), newKeys = new Int32Array(e.memory.buffer, w.newP, K);
  for (let i = 0; i < K; i++) oldKeys[i] = i;
  let seed = 12345;
  const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) | 0; return (seed >>> 0) / 4294967296; };
  const shuf = new Int32Array(K);
  for (let i = 0; i < K; i++) shuf[i] = i;
  for (let i = K - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; const t = shuf[i]; shuf[i] = shuf[j]; shuf[j] = t; }
  const rev = new Int32Array(K);
  for (let i = 0; i < K; i++) rev[i] = K - 1 - i;

  const jseq = new Int32Array(K), jtails = new Int32Array(K), jpar = new Int32Array(K), jkeep = new Uint8Array(K);
  const reps = Math.max(10, Math.floor(2e6 / K));
  for (const [kind, perm] of [['shuffle', shuf], ['reverse', rev]]) {
    newKeys.set(perm);
    const posLookup = new Int32Array(K);
    const runW = (k) => { for (let i = 0; i < k; i++) e.hem_lis(w.oldP, K, w.newP, K, w.posP, K, w.seqP, K, w.tailsP, K, w.parP, K, w.keepP, K); };
    // JS equivalent includes building seq from keys via old_pos map, resetting it, like wasm does.
    const runJ = (k) => {
      for (let r = 0; r < k; r++) {
        for (let i = 0; i < K; i++) posLookup[oldKeys[i]] = i;
        for (let j = 0; j < K; j++) jseq[j] = posLookup[perm[j]];
        for (let i = 0; i < K; i++) posLookup[oldKeys[i]] = -1;
        jsLis(jseq, K, posLookup, jtails, jpar, jkeep);
      }
    };
    const tw = bench('w', runW, reps) / K, tj = bench('j', runJ, reps) / K;
    console.log(`N=${n.toString().padStart(7)} ${kind.padEnd(7)}  wasm ${tw.toFixed(2)} ns  js ${tj.toFixed(2)} ns  ratio ${(tj / tw).toFixed(2)}x`);
  }
}
