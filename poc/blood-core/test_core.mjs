// Self-check for hem.wasm ABI + semantics (no framework, assert only).
// Run: node test_core.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';

const { instance } = await WebAssembly.instantiate(fs.readFileSync(new URL('./hem.wasm', import.meta.url)));
const e = instance.exports;
e.__wasm_call_ctors();
const mem = e.memory;
const alloc = (bytes) => { const p = e.blood_alloc(bytes, 16) >>> 0; assert.ok(p, 'blood_alloc'); return p; };

// --- cells: set / flush ---
const N = 130, W = (N + 31) >> 5;
const valsP = alloc(N * 8), dirtyP = alloc(W * 4), rangeP = alloc(8), outP = alloc(N * 4);
const vals = new Float64Array(mem.buffer, valsP, N);
const dirty = new Uint32Array(mem.buffer, dirtyP, W);
const range = new Uint32Array(mem.buffer, rangeP, 2);
const out = new Uint32Array(mem.buffer, outP, N);
range[0] = 0xffffffff; range[1] = 0;

assert.equal(e.hem_set(valsP, N, dirtyP, W, rangeP, 2, 3, 42.5), 1);
assert.equal(vals[3], 42.5);
assert.equal(e.hem_set(valsP, N, dirtyP, W, rangeP, 2, 3, 42.5), 0, 'equal value is a no-op');
assert.deepEqual(Array.from(range), [0, 1]);
assert.equal(e.hem_flush(dirtyP, W, rangeP, 2, outP, N), 1);
assert.equal(out[0], 3);
assert.equal(e.hem_flush(dirtyP, W, rangeP, 2, outP, N), 0, 'flush drains bits');
assert.equal(range[0], 0xffffffff);

// --- bump: values + bitmap range across words ---
assert.equal(e.hem_bump(valsP, N, dirtyP, W, rangeP, 2, 120, 7, 1.5), 7);
assert.equal(vals[120], 1.5);
assert.equal(vals[119], 0);
assert.equal(e.hem_flush(dirtyP, W, rangeP, 2, outP, N), 7);
assert.deepEqual(Array.from(out.slice(0, 7)), [120, 121, 122, 123, 124, 125, 126]);

// bump crossing word boundary 30..70
assert.equal(e.hem_bump(valsP, N, dirtyP, W, rangeP, 2, 30, 40, 2), 40);
const n = e.hem_flush(dirtyP, W, rangeP, 2, outP, N);
assert.equal(n, 40);
assert.equal(out[0], 30);
assert.equal(out[39], 69);

// --- broadcast: one source value -> range of cells ---
vals[7] = 15.5;
assert.equal(e.hem_broadcast(valsP, N, dirtyP, W, rangeP, 2, 7, 70, 20), 20);
assert.equal(vals[70], 15.5);
assert.equal(vals[89], 15.5);
assert.equal(vals[69], 2, 'cell before dst range untouched');
assert.equal(vals[90], 0);
assert.equal(e.hem_flush(dirtyP, W, rangeP, 2, outP, N), 20);
assert.equal(out[0], 70);
assert.equal(out[19], 89);

// --- LIS: keep flags ---
const K = 10;
const oldP = alloc(K * 4), newP = alloc(K * 4), posP = alloc(K * 4), seqP = alloc(K * 4);
const tailsP = alloc(K * 4), parP = alloc(K * 4), keepP = alloc(K);
const oldA = new Int32Array(mem.buffer, oldP, K), newA = new Int32Array(mem.buffer, newP, K);
const posA = new Int32Array(mem.buffer, posP, K), keepA = new Uint8Array(mem.buffer, keepP, K);
posA.fill(-1);
oldA.set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
const lis = () => e.hem_lis(oldP, K, newP, K, posP, K, seqP, K, tailsP, K, parP, K, keepP, K);

newA.set([0, 2, 3, 4, 5, 6, 7, 8, 9, 1]);
assert.equal(lis(), 9);
assert.deepEqual(Array.from(keepA), [1, 1, 1, 1, 1, 1, 1, 1, 1, 0]);
assert.equal(posA[1], -1, 'old_pos reset');

newA.set([9, 8, 7, 6, 5, 4, 3, 2, 1, 0]);
assert.equal(lis(), 1);
assert.equal(keepA.reduce((a, b) => a + b, 0), 1);

newA.set([0, 1, 2, 9, 3, 4, 5, 6, 7, 8]);
assert.equal(lis(), 9);
assert.equal(keepA[3], 0, 'moved key 9 is not kept');
assert.deepEqual(Array.from(keepA), [1, 1, 1, 0, 1, 1, 1, 1, 1, 1]);

console.log('test_core: ok');
