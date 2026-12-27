// Compiled data-grid benchmark. ?app=hem|react&n=2000&run=1
const params = new URLSearchParams(location.search);
const APP = params.get('app') || 'hem';
const N = +(params.get('n') || 2000);
const RUN = params.has('run');

function makeInitial(n) {
  const rows = new Array(n);
  for (let i = 0; i < n; i++) rows[i] = { id: i, name: 'item-' + i.toString(36), price: 100 + (i % 97) };
  return rows;
}
function median(xs) {
  const s = Array.from(xs).sort((a, b) => a - b);
  return s[s.length >> 1];
}

async function measureAsync(op, batch, samples = 9) {
  for (let i = 0; i < batch; i++) await op();
  const per = [];
  for (let s = 0; s < samples; s++) {
    const t0 = performance.now();
    for (let i = 0; i < batch; i++) await op();
    per.push((performance.now() - t0) / batch);
  }
  return median(per);
}

async function run() {
  const root = document.getElementById('root');
  const mountApp = () => (APP === 'hem'
    ? window.GridHem.mountGridApp(root, { initial: makeInitial(N) })
    : window.GridReact.mountGridApp(root, { initial: makeInitial(N) }));

  const mountTimes = [];
  let handle = null;
  for (let s = 0; s < 7; s++) {
    if (handle) { handle.unmount(); root.replaceChildren(); handle = null; }
    const t0 = performance.now();
    handle = await mountApp();
    await Promise.resolve();
    mountTimes.push(performance.now() - t0);
  }
  const res = { app: APP, n: N, mountMs: median(mountTimes), ops: {}, totalOk: false };
  const expected = makeInitial(N).reduce((s, r) => s + r.price, 0);
  const totalNow = () => root.querySelector('.g-total')?.textContent;
  res.totalOk = totalNow() === String(expected);

  const mk = (cls) => async () => {
    root.querySelector(cls).click();
    await Promise.resolve();
  };
  const big = N >= 1000;
  res.ops.bulk = await measureAsync(mk('.g-bulk'), big ? 2 : 10, big ? 7 : 11);
  res.ops.single = await measureAsync(mk('.g-one'), 10, 11);
  res.ops.reverse = await measureAsync(mk('.g-rev'), big ? 2 : 5, big ? 7 : 11);
  res.ops.shuffle = await measureAsync(mk('.g-shuf'), big ? 2 : 5, big ? 7 : 11);
  return res;
}

async function main() {
  if (!RUN) return;
  try {
    window.__gridBenchResults = await run();
  } catch (e) {
    console.error(e);
    window.__gridBenchError = String((e && e.stack) || e);
  } finally {
    window.__gridBenchDone = true;
  }
}
main();
