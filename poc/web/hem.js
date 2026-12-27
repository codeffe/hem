// HEM host runtime: thin JS glue over hem.wasm (Blood core).
// No VDOM, no fibers, no per-update allocations. Signals live in wasm linear
// memory; JS reads them directly through typed-array views.

export async function loadHem(wasmUrl, { signals, keys = 0 }) {
  const { instance } = await WebAssembly.instantiateStreaming(fetch(wasmUrl), {});
  const e = instance.exports;
  if (e.__wasm_call_ctors) e.__wasm_call_ctors();

  const alloc = (bytes) => {
    const p = e.blood_alloc(bytes, 16) >>> 0;
    if (p === 0) throw new Error(`blood_alloc(${bytes}) failed`);
    return p;
  };
  const words = Math.max(1, (signals + 31) >>> 5);

  const valsP = alloc(Math.max(1, signals) * 8);
  const dirtyP = alloc(words * 4);
  const rangeP = alloc(8);
  const outP = alloc(Math.max(1, signals) * 4);

  // Keyed-list scratch (dense keys 0..keys-1).
  const keysAP = alloc(Math.max(1, keys) * 4);
  const keysBP = alloc(Math.max(1, keys) * 4);
  const oldPosP = alloc(Math.max(1, keys) * 4);
  const seqP = alloc(Math.max(1, keys) * 4);
  const tailsP = alloc(Math.max(1, keys) * 4);
  const parentP = alloc(Math.max(1, keys) * 4);
  const keepP = alloc(Math.max(1, keys));

  const buf = e.memory.buffer;
  const values = new Float64Array(buf, valsP, signals);
  const dirty = new Uint32Array(buf, dirtyP, words);
  const range = new Uint32Array(buf, rangeP, 2);
  const out = new Uint32Array(buf, outP, signals);
  const keysA = new Int32Array(buf, keysAP, keys);
  const keysB = new Int32Array(buf, keysBP, keys);
  const seqView = new Int32Array(buf, seqP, keys);
  const keep = new Uint8Array(buf, keepP, keys);
  new Int32Array(buf, oldPosP, keys).fill(-1);
  range[0] = 0xffffffff;
  range[1] = 0;

  // Old/new key buffers alternate: after a reorder the new order becomes old.
  let oldP = keysAP, newP = keysBP;
  let oldView = keysA, newView = keysB;

  const cap = signals >>> 0;
  const w = words >>> 0;

  // --- hot path ---
  function set(sig, v) {
    return e.hem_set(valsP, cap, dirtyP, w, rangeP, 2, sig >>> 0, v);
  }
  function bump(base, count, delta) {
    return e.hem_bump(valsP, cap, dirtyP, w, rangeP, 2, base >>> 0, count >>> 0, delta);
  }
  function broadcast(src, dstBase, count) {
    return e.hem_broadcast(valsP, cap, dirtyP, w, rangeP, 2, src >>> 0, dstBase >>> 0, count >>> 0);
  }
  // Writes dirty cell ids into `out`; returns count. Caller walks out[0..n).
  function flush() {
    return e.hem_flush(dirtyP, w, rangeP, 2, outP, cap);
  }
  // Runtime bindings: mark one binding id dirty; values live in JS.
  function mark(id) {
    return e.hem_mark(dirtyP, w, rangeP, 2, id >>> 0);
  }

  // --- keyed list ---
  // Copies `order` (newKeys[0..newN]) into the new-key slot and runs LIS in wasm.
  // keep[j] === 1 means new position j is in the LIS (node stays put).
  // oldN is the previous list length; the old key order lives in the old buffer.
  function diffOrder(oldN, order, newN) {
    newView.set(order.length === newN ? order : order.subarray(0, newN));
    return e.hem_lis(oldP, oldN >>> 0, newP, newN >>> 0, oldPosP, keys, seqP, newN >>> 0, tailsP, newN >>> 0, parentP, newN >>> 0, keepP, newN >>> 0);
  }
  function commitOrder() {
    const tp = oldP; oldP = newP; newP = tp;
    const tv = oldView; oldView = newView; newView = tv;
  }
  function setOldOrder(order, n) {
    oldView.set(order.length === n ? order : order.subarray(0, n));
  }
  function keyAt(j) { return newView[j]; }
  // Generic keyed LIS: caller maps keys to old positions (negative = new key).
  function lisSeq(seq, n) {
    seqView.set(seq.length === n ? seq : seq.subarray(0, n));
    return e.hem_lis_seq(seqP, n >>> 0, tailsP, n >>> 0, parentP, n >>> 0, keepP, n >>> 0);
  }

  return {
    exports: e,
    memory: e.memory,
    values, dirty, range, out, keep,
    set, bump, broadcast, flush, mark, diffOrder, commitOrder, setOldOrder, keyAt, lisSeq,
    capSignals: signals, capKeys: keys,
  };
}
