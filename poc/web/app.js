import { createHemPanel } from './hem_panel.js';
import { makeRows, reversePerm, shuffledPerm, mulberry32, runBench, renderResults } from './bench.js';

const WASM = './hem.wasm';
const DEMO_N = 2000;
const $ = (s) => document.querySelector(s);

function bindDemo(name, ctrl, rows, permState, timeEl) {
  const rev = reversePerm(DEMO_N);
  const rnd = mulberry32(42);
  const shuf = shuffledPerm(DEMO_N, rnd);
  const op = (fn) => {
    const t0 = performance.now();
    fn();
    timeEl.textContent = (performance.now() - t0).toFixed(2) + ' ms';
  };
  $(`#${name}-bulk`).onclick = () => op(() => ctrl.bulkBump(1));
  $(`#${name}-single`).onclick = () => op(() => ctrl.singleBump(1234 % rows.length, 1));
  $(`#${name}-rev`).onclick = () => op(() => ctrl.reorder(rev));
  $(`#${name}-shuf`).onclick = () => op(() => ctrl.reorder(shuf));
}

async function main() {
  const rows = makeRows(DEMO_N);
  const tHemInit = performance.now();
  const hem = await createHemPanel(WASM, DEMO_N);
  await hem.init();
  window.__hemInitMs = performance.now() - tHemInit;
  hem.mount($('#hem-demo'), rows);
  bindDemo('hem', hem, rows, null, $('#hem-time'));

  // Counter: one signal in wasm linear memory, one text node.
  const counterOut = $('#counter-out');
  const counterText = document.createTextNode('0');
  counterOut.replaceChildren(counterText);
  hem.nodes[0] = counterText;
  hem.hem.values[0] = 0;
  $('#counter-btn').onclick = () => {
    const h = hem.hem;
    h.set(0, h.values[0] + 1);
    const n = h.flush();
    for (let i = 0; i < n; i++) hem.nodes[h.out[i]].data = String(h.values[h.out[i]]);
  };

  const react = window.BloodReact.createReactPanel();
  await react.init();
  react.mount($('#react-demo'), makeRows(DEMO_N));
  bindDemo('react', react, rows, null, $('#react-time'));

  $('#bench-run').onclick = async () => {
    const btn = $('#bench-run');
    const status = $('#bench-status');
    btn.disabled = true;
    status.textContent = 'running…';
    await new Promise((r) => setTimeout(r, 30));
    try {
      const n = +$('#bench-n').value;
      const res = await runBench({ n });
      renderResults(res, $('#bench-out'));
      window.__benchResults = res;
      status.textContent = 'done';
    } catch (e) {
      status.textContent = 'error: ' + e.message;
      window.__benchError = String(e && e.stack || e);
      console.error(e);
    } finally {
      btn.disabled = false;
      window.__benchDone = true;
    }
  };

  window.__appReady = true;
  if (new URLSearchParams(location.search).has('bench')) {
    const n = +(new URLSearchParams(location.search).get('n') || 10000);
    $('#bench-n').value = String(n);
    $('#bench-run').click();
  }
}

main().catch((e) => {
  console.error(e);
  window.__benchError = String(e && e.stack || e);
  window.__benchDone = true;
});
