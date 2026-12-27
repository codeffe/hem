// Feature-level benchmark suite: maps React feature areas to HEM equivalents,
// verifies identical DOM, then measures both. Run via features.html?run=1.
import { runBench, makeRows, measure } from './bench.js';
import { createHemPanel } from './hem_panel.js';
import { derive } from './derive.js';
import {
  createHemDerived,
  createHemContext,
  createHemAttr,
  createHemDynamicList,
  createHemEvents,
  createHemEffect,
} from './features_hem.js';

const WASM = './hem.wasm';
const $ = (s) => document.querySelector(s);

function addRoot() {
  const d = document.createElement('div');
  $('#feature-roots').appendChild(d);
  return d;
}

function snapTable(root) {
  const tbody = root.querySelector('tbody');
  const parts = new Array(tbody.children.length);
  for (let i = 0; i < parts.length; i++) {
    const tr = tbody.children[i];
    parts[i] = [
      tr.dataset.id,
      tr.className,
      tr.children[0].textContent,
      tr.children[1].textContent,
      tr.children[2].textContent,
    ].join('|');
  }
  return parts.join('\n');
}

function snapText(root, sel) {
  return Array.from(root.querySelectorAll(sel), (e) => e.textContent).join('|');
}

function snapEffect(root) {
  const tbody = root.querySelector('tbody');
  const parts = new Array(tbody.children.length);
  for (let i = 0; i < parts.length; i++) {
    const tr = tbody.children[i];
    parts[i] = [tr.dataset.id, tr.dataset.effect, tr.children[0].textContent, tr.children[1].textContent, tr.children[2].textContent].join('|');
  }
  return parts.join('\n');
}

function outText(root) {
  return root.querySelector('output.out').textContent;
}

function fmt(ms) {
  if (ms < 0.001) return (ms * 1e6).toFixed(0) + ' ns';
  if (ms < 1) return (ms * 1e3).toFixed(2) + ' µs';
  return ms.toFixed(2) + ' ms';
}

async function benchStore(n) {
  const rows = makeRows(n);
  const rootH = addRoot(), rootR = addRoot();
  const hem = await createHemPanel(WASM, n);
  await hem.init();
  hem.mount(rootH, rows);
  const store = window.BloodReact.createReactStorePanel();
  await store.init();
  store.mount(rootR, rows);

  // Verify: same three updates at positions -> identical DOM.
  for (const [pos, delta] of [[3, 2], [17, 5], [n - 1, 1]]) {
    hem.singleBump(pos, delta);
    store.singleBump(pos, delta);
  }
  const verify = snapTable(rootH) === snapTable(rootR);

  const mid = n >> 1;
  const hemMs = measure(() => hem.singleBump(mid, 1));
  const reactStoreMs = measure(() => store.singleBump(mid, 1));

  rootH.remove(); rootR.remove();
  hem.destroy(); store.destroy();
  return { hemMs, reactStoreMs, speedup: reactStoreMs / hemMs, verify };
}

async function benchDerived() {
  const rootH = addRoot(), rootR = addRoot();
  const hem = await createHemDerived(WASM);
  const react = window.BloodReact.createReactDerived();
  await hem.init(); await react.init();
  hem.mount(rootH); react.mount(rootR);
  let verify = outText(rootH) === outText(rootR);
  for (const v of [1, 42, 999999, -7]) {
    hem.setX(v); react.setX(v);
    verify = verify && outText(rootH) === outText(rootR) && outText(rootH) === String(derive(v));
  }
  let v = 0;
  const next = () => (v = (v + 1) & 0xffffff);
  const hemMs = measure(() => hem.setX(next()));
  v = 0;
  const reactMs = measure(() => react.setX(next()));
  rootH.remove(); rootR.remove(); react.destroy();
  return { hemMs, reactMs, speedup: reactMs / hemMs, verify };
}

async function benchContext() {
  const consumers = 2000;
  const rootH = addRoot(), rootR = addRoot();
  const hem = await createHemContext(WASM, consumers);
  const react = window.BloodReact.createReactContext();
  await hem.init(); await react.init();
  hem.mount(rootH); react.mount(rootR);
  let verify = snapText(rootH, '.theme') === snapText(rootR, '.theme');
  for (let i = 0; i < 4; i++) {
    hem.toggle(); react.toggle();
    verify = verify && snapText(rootH, '.theme') === snapText(rootR, '.theme');
  }
  const hemMs = measure(() => hem.toggle());
  const reactMs = measure(() => react.toggle());
  rootH.remove(); rootR.remove(); react.destroy();
  return { consumers, hemMs, reactMs, speedup: reactMs / hemMs, verify };
}

async function benchAttr() {
  const rows = 5000;
  const rootH = addRoot(), rootR = addRoot();
  const hem = await createHemAttr(WASM, rows);
  const react = window.BloodReact.createReactAttr(rows);
  await hem.init(); await react.init();
  hem.mount(rootH); react.mount(rootR);
  let verify = snapTable(rootH) === snapTable(rootR);
  for (let i = 0; i < 3; i++) {
    hem.toggle(); react.toggle();
    verify = verify && snapTable(rootH) === snapTable(rootR);
  }
  const hemMs = measure(() => hem.toggle());
  const reactMs = measure(() => react.toggle());
  rootH.remove(); rootR.remove(); react.destroy();
  return { rows, hemMs, reactMs, speedup: reactMs / hemMs, verify };
}

async function benchList() {
  const base = 2000, extra = 500;
  const rootH = addRoot(), rootR = addRoot();
  const hem = await createHemDynamicList(WASM, base, extra);
  const react = window.BloodReact.createReactDynamicList(base, extra);
  await hem.init(); await react.init();
  hem.mount(rootH); react.mount(rootR);
  let verify = snapTable(rootH) === snapTable(rootR);
  for (let i = 0; i < 3; i++) {
    hem.toggle(); react.toggle();
    verify = verify && snapTable(rootH) === snapTable(rootR);
  }
  const hemMs = measure(() => hem.toggle());
  const reactMs = measure(() => react.toggle());
  rootH.remove(); rootR.remove(); react.destroy();
  return { base, extra, hemMs, reactMs, speedup: reactMs / hemMs, verify };
}

async function benchEffect() {
  const rows = 1000;
  const rootH = addRoot(), rootR = addRoot();
  const hem = await createHemEffect(WASM, rows);
  const react = window.BloodReact.createReactEffect(rows);
  await hem.init(); await react.init();
  hem.mount(rootH); react.mount(rootR);
  let verify = snapEffect(rootH) === snapEffect(rootR);
  for (let i = 0; i < 3; i++) {
    hem.toggle(); react.toggle();
    verify = verify && snapEffect(rootH) === snapEffect(rootR);
  }
  const hemMs = measure(() => hem.toggle());
  const reactMs = measure(() => react.toggle());
  rootH.remove(); rootR.remove(); react.destroy();
  return { rows, hemMs, reactMs, speedup: reactMs / hemMs, verify };
}

async function benchClick() {
  const rootH = addRoot(), rootR = addRoot();
  const hem = await createHemEvents(WASM);
  const react = window.BloodReact.createReactEvents();
  await hem.init(); await react.init();
  hem.mount(rootH); react.mount(rootR);
  let verify = true;
  for (let i = 0; i < 3; i++) {
    hem.click(); react.click();
    verify = verify && outText(rootH) === outText(rootR) && outText(rootR) === String(i + 1);
  }
  const hemMs = measure(() => hem.click());
  const reactMs = measure(() => react.click());
  rootH.remove(); rootR.remove(); react.destroy();
  return { hemMs, reactMs, speedup: reactMs / hemMs, verify };
}

export async function runFeatureSuite({ n = 10000 } = {}) {
  const base = await runBench({ n });
  const store = await benchStore(n);
  const derived = await benchDerived();
  const context = await benchContext();
  const attr = await benchAttr();
  const list = await benchList();
  const effect = await benchEffect();
  const click = await benchClick();
  return {
    n,
    base,
    store,
    features: { derived, context, attr, list, effect, click },
  };
}

export function renderFeatureResults(res, el) {
  const rows = [];
  const add = (name, workload, hem, react, speedup, verify) => {
    rows.push(`<tr><td>${name}</td><td>${workload}</td><td>${fmt(hem)}</td><td>${fmt(react)}</td><td class="win">${speedup < 10 ? speedup.toFixed(2) : speedup.toFixed(0)}×</td><td>${verify ? 'identical' : 'MISMATCH'}</td></tr>`);
  };
  const b = res.base;
  add('components / mount', `${res.n.toLocaleString()} rows`, b.mount.hem, b.mount.react, b.mount.react / b.mount.hem, b.check.ok);
  add('useState bulk', `${res.n.toLocaleString()} rows +1`, b.ops['bulk +1 all'].hem, b.ops['bulk +1 all'].react, b.ops['bulk +1 all'].react / b.ops['bulk +1 all'].hem, b.check.ok);
  add('useState single (idiom)', `1 of ${res.n.toLocaleString()}`, b.ops['single row'].hem, b.ops['single row'].react, b.ops['single row'].react / b.ops['single row'].hem, b.check.ok);
  add('useState single (store)', `1 of ${res.n.toLocaleString()}`, res.store.hemMs, res.store.reactStoreMs, res.store.speedup, res.store.verify);
  add('keyed reverse', `${res.n.toLocaleString()} rows`, b.ops.reverse.hem, b.ops.reverse.react, b.ops.reverse.react / b.ops.reverse.hem, b.check.ok);
  add('keyed shuffle', `${res.n.toLocaleString()} rows`, b.ops.shuffle.hem, b.ops.shuffle.react, b.ops.shuffle.react / b.ops.shuffle.hem, b.check.ok);
  const f = res.features;
  add('useMemo / derived', 'input → derived output', f.derived.hemMs, f.derived.reactMs, f.derived.speedup, f.derived.verify);
  add('useContext fan-out', `${f.context.consumers} consumers`, f.context.hemMs, f.context.reactMs, f.context.speedup, f.context.verify);
  add('props / className', `toggle class on ${f.attr.rows} rows`, f.attr.hemMs, f.attr.reactMs, f.attr.speedup, f.attr.verify);
  add('keyed add/remove', `${f.list.extra} rows (${f.list.base}→${f.list.base + f.list.extra})`, f.list.hemMs, f.list.reactMs, f.list.speedup, f.list.verify);
  add('useLayoutEffect', `post-commit sync on ${f.effect.rows} rows`, f.effect.hemMs, f.effect.reactMs, f.effect.speedup, f.effect.verify);
  add('events / onClick', '1 synthetic-or-native click', f.click.hemMs, f.click.reactMs, f.click.speedup, f.click.verify);
  el.innerHTML = `
    <table class="results">
      <thead><tr><th>React feature</th><th>workload</th><th>HEM</th><th>React 19.3.1</th><th>speedup</th><th>DOM check</th></tr></thead>
      <tbody>${rows.join('')}</tbody>
    </table>
    <p class="coreline">base cross-check: <b>${b.check.ok ? 'identical' : 'MISMATCH'}</b> · core bulk ${b.core.bulkNsPerCell.toFixed(2)} ns/cell · wasm init ${b.core.initMs != null ? b.core.initMs.toFixed(2) + ' ms' : 'n/a'}</p>`;
}

async function main() {
  if (!new URLSearchParams(location.search).has('run')) return;
  const n = +(new URLSearchParams(location.search).get('n') || 10000);
  $('#feature-run').disabled = true;
  $('#feature-status').textContent = 'running…';
  await new Promise((r) => setTimeout(r, 30));
  try {
    const res = await runFeatureSuite({ n });
    renderFeatureResults(res, $('#feature-out'));
    window.__featureResults = res;
    $('#feature-status').textContent = 'done';
  } catch (e) {
    console.error(e);
    window.__featureError = String((e && e.stack) || e);
    $('#feature-status').textContent = 'error: ' + e.message;
  } finally {
    $('#feature-run').disabled = false;
    window.__featureDone = true;
  }
}

$('#feature-run').onclick = () => {
  window.__featureDone = false;
  const n = +$('#feature-n').value;
  history.replaceState(null, '', `?run=1&n=${n}`);
  main();
};

main().catch((e) => {
  console.error(e);
  window.__featureError = String((e && e.stack) || e);
  window.__featureDone = true;
});
