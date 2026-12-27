// Browser benchmark: HEM (Blood wasm core) vs React 19 (production, memo rows).
// Same DOM shape, same operations, flushSync so React's commit lands in the timed region.
import { loadHem } from './hem.js';
import { createHemPanel } from './hem_panel.js';

const WASM = './hem.wasm';
const BASE = 1;

export function makeRows(n) {
  const rows = new Array(n);
  for (let i = 0; i < n; i++) rows[i] = { id: i, name: 'item-' + i.toString(36), price: 100 + (i % 97) };
  return rows;
}

export function reversePerm(n) {
  const p = new Int32Array(n);
  for (let i = 0; i < n; i++) p[i] = n - 1 - i;
  return p;
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffledPerm(n, rnd) {
  const p = new Int32Array(n);
  for (let i = 0; i < n; i++) p[i] = i;
  for (let i = n - 1; i > 0; i--) {
    const j = (rnd() * (i + 1)) | 0;
    const t = p[i]; p[i] = p[j]; p[j] = t;
  }
  return p;
}

export function snapshot(ctrl) {
  const children = ctrl.tbody.children;
  const n = children.length;
  const ids = new Int32Array(n);
  const prices = new Array(n);
  for (let i = 0; i < n; i++) {
    const tr = children[i];
    ids[i] = +tr.dataset.id;
    prices[i] = tr.children[2].textContent;
  }
  return { ids, prices };
}

function equalSnap(a, b) {
  if (a.ids.length !== b.ids.length) return 'length ' + a.ids.length + ' vs ' + b.ids.length;
  for (let i = 0; i < a.ids.length; i++) {
    if (a.ids[i] !== b.ids[i]) return `id@${i}: ${a.ids[i]} vs ${b.ids[i]}`;
    if (a.prices[i] !== b.prices[i]) return `price@${i}: ${a.prices[i]} vs ${b.prices[i]}`;
  }
  return null;
}

function median(xs) {
  const s = Array.from(xs).sort((a, b) => a - b);
  return s[s.length >> 1];
}

// Runs `op` in batches sized so each timed sample spans several ms even with a
// coarse or jittery timer (headless Chrome, Rosetta x86); returns median ms/op.
// Robust to a single timer glitch during calibration: fast batches are re-tried,
// and zero-resolution samples grow the batch and retry.
export function measure(op, { samples = 15, minSampleMs = 3 } = {}) {
  const maxBatch = 200000;
  let batch = 1;
  let elapsed = 0;
  for (let tries = 0; tries < 40; tries++) {
    let best = Infinity;
    const reps = batch <= 2 ? 3 : 1; // min of 3 kills one-off timer glitches on tiny batches
    for (let r = 0; r < reps; r++) {
      const t0 = performance.now();
      for (let i = 0; i < batch; i++) op();
      const dt = performance.now() - t0;
      if (dt < best) best = dt;
    }
    elapsed = best;
    if (elapsed >= minSampleMs && elapsed > 0) break;
    if (batch >= maxBatch) break;
    if (!(elapsed > 0)) {
      batch *= 8;
    } else {
      batch = Math.min(maxBatch, batch * Math.max(2, Math.min(64, Math.ceil((minSampleMs * 2) / elapsed))));
    }
  }
  let sampleBatch = elapsed > 30 ? Math.max(1, Math.ceil((batch * 10) / elapsed)) : batch;
  const perOpEst = elapsed / batch; // ms/op
  const sampleCount = perOpEst > 500 ? 3 : perOpEst > 100 ? 7 : samples;
  let per = [];
  for (let attempt = 0; attempt < 4; attempt++) {
    per = [];
    for (let s = 0; s < sampleCount; s++) {
      const t0 = performance.now();
      for (let i = 0; i < sampleBatch; i++) op();
      per.push((performance.now() - t0) / sampleBatch);
    }
    if (median(per) > 0 || sampleBatch >= maxBatch) break;
    sampleBatch = Math.min(maxBatch, sampleBatch * 16);
  }
  return median(per);
}

// Exact functional check: both panels, same ops, identical DOM.
async function crossCheck(n = 128) {
  const rows = makeRows(n);
  const hostA = document.createElement('div');
  const hostB = document.createElement('div');
  const hem = await createHemPanel(WASM, n);
  await hem.init();
  hem.mount(hostA, rows);
  const react = window.BloodReact.createReactPanel();
  await react.init();
  react.mount(hostB, rows);
  const rnd = mulberry32(7);
  const rev = reversePerm(n);
  const shuf = shuffledPerm(n, rnd);
  const ops = [
    (c) => c.bulkBump(1),
    (c) => c.singleBump(5, 2),
    (c) => c.reorder(rev),
    (c) => c.bulkBump(3),
    (c) => c.reorder(shuf),
    (c) => c.singleBump(0, 1),
    (c) => c.singleBump(n - 1, 5),
  ];
  for (const op of ops) {
    op(hem);
    op(react);
    const diff = equalSnap(snapshot(hem), snapshot(react));
    if (diff) throw new Error('cross-check mismatch: ' + diff);
  }
  const snap = snapshot(hem);
  let sum = 0;
  for (let i = 0; i < n; i++) sum += +snap.prices[i];
  return { ok: true, n, checksum: sum, firstIds: Array.from(snap.ids.slice(0, 5)) };
}

async function coreBench(n, shuf) {
  const hem = await loadHem(WASM, { signals: BASE + n, keys: n });
  const init = new Int32Array(n);
  for (let i = 0; i < n; i++) init[i] = i;
  hem.setOldOrder(init, n);
  let k = 1;
  const singleMs = measure(() => {
    hem.set(BASE + (k++ & (n - 1)), k); // scattered cell
    hem.flush();
  });
  const bulkMs = measure(() => {
    hem.bump(BASE, n, 1);
    hem.flush();
  });
  const reorderMs = measure(() => {
    hem.diffOrder(n, shuf, n);
    hem.commitOrder();
  });
  return {
    singleMs,
    bulkMs,
    bulkNsPerCell: (bulkMs * 1e6) / n,
    reorderMs,
    reorderNsPerItem: (reorderMs * 1e6) / n,
  };
}

export async function runBench({ n = 10000 } = {}) {
  const check = await crossCheck(128);
  const rows = makeRows(n);
  const rev = reversePerm(n);
  const rnd = mulberry32(0xc0ffee);
  const shuf = shuffledPerm(n, rnd);
  const mid = n >> 1;

  const hemRoot = document.getElementById('bench-hem');
  const reactRoot = document.getElementById('bench-react');

  const hem = await createHemPanel(WASM, n);
  await hem.init();
  const react = window.BloodReact.createReactPanel();
  await react.init();

  // Mount (median of 5).
  const mountHem = [];
  for (let i = 0; i < 5; i++) {
    const t0 = performance.now();
    hem.mount(hemRoot, rows);
    mountHem.push(performance.now() - t0);
  }
  const mountReact = [];
  for (let i = 0; i < 5; i++) {
    const t0 = performance.now();
    react.destroy();
    reactRoot.replaceChildren();
    react.mount(reactRoot, rows);
    mountReact.push(performance.now() - t0);
  }

  // Ops: warmup + median per-op time.
  const ops = [
    ['bulk +1 all', (c) => c.bulkBump(1)],
    ['single row', (c) => c.singleBump(mid, 1)],
    ['reverse', (c) => c.reorder(rev)],
    ['shuffle', (c) => c.reorder(shuf)],
  ];
  const out = { n, mount: {}, ops: {}, core: {} };
  out.mount.hem = median(mountHem);
  out.mount.react = median(mountReact);

  for (const [name, op] of ops) {
    // warmup 2
    op(hem); op(react); op(hem); op(react);
    out.ops[name] = {
      hem: measure(() => op(hem)),
      react: measure(() => op(react)),
    };
  }

  out.core = await coreBench(n, shuf);
  out.core.initMs = window.__hemInitMs ?? null;
  out.check = check;
  return out;
}

export function renderResults(res, el) {
  const fmtMs = (ms) => (ms >= 1 ? ms.toFixed(2) + ' ms' : (ms * 1000).toFixed(1) + ' µs');
  const rows = [];
  rows.push(`<tr><td>mount ${res.n.toLocaleString()} rows</td><td>${fmtMs(res.mount.hem)}</td><td>${fmtMs(res.mount.react)}</td><td class="win">${(res.mount.react / res.mount.hem).toFixed(2)}×</td></tr>`);
  for (const [name, t] of Object.entries(res.ops)) {
    rows.push(`<tr><td>${name}</td><td>${fmtMs(t.hem)}</td><td>${fmtMs(t.react)}</td><td class="win">${(t.react / t.hem).toFixed(2)}×</td></tr>`);
  }
  const c = res.core;
  el.innerHTML = `
    <table class="results">
      <thead><tr><th>op (${res.n.toLocaleString()} rows)</th><th>HEM</th><th>React 19.3.1</th><th>speedup</th></tr></thead>
      <tbody>${rows.join('')}</tbody>
    </table>
    <p class="coreline">core only (no DOM), Blood wasm: bulk bump+flush <b>${c.bulkNsPerCell.toFixed(2)} ns/cell</b> (${fmtMs(c.bulkMs)}) ·
    single set+flush <b>${fmtMs(c.singleMs)}</b> · LIS shuffle <b>${c.reorderNsPerItem.toFixed(2)} ns/item</b> (${fmtMs(c.reorderMs)})${c.initMs != null ? ` · wasm init ${c.initMs.toFixed(2)} ms` : ''}</p>
    <p class="coreline">cross-check (HEM vs React, same 128-row op sequence): <b>${res.check.ok ? 'identical DOM' : 'MISMATCH'}</b> · checksum ${res.check.checksum}</p>`;
}
