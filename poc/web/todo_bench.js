// TodoMVC interaction benchmark. One app per page load (avoids focus fights
// between two mounted edit inputs). Query: ?app=hem|react&n=3|1000&run=1
const params = new URLSearchParams(location.search);
const APP = params.get('app') || 'hem';
const N = +(params.get('n') || 3);
const RUN = params.has('run');

function makeInitial(n) {
  const rows = new Array(n);
  for (let i = 0; i < n; i++) {
    rows[i] = { id: i + 1, text: 'todo-' + i, done: i % 3 === 0 };
  }
  return rows;
}

function median(xs) {
  const s = Array.from(xs).sort((a, b) => a - b);
  return s[s.length >> 1];
}

const setNativeValue = (el, v) => {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  setter.call(el, v);
  el.dispatchEvent(new Event('input', { bubbles: true }));
};

async function measureAsync(op, batch, samples = 11) {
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
  const initial = makeInitial(N);
  const mountApp = () => (APP === 'hem'
    ? window.TodoHem.mountTodoApp(root, { initial: makeInitial(N) })
    : window.TodoReact.mountTodoApp(root, { initial: makeInitial(N) }));

  // Mount timing (fresh root each sample).
  const mountTimes = [];
  let handle = null;
  for (let s = 0; s < 7; s++) {
    if (handle) { handle.unmount(); root.replaceChildren(); handle = null; }
    const t0 = performance.now();
    handle = await mountApp();
    await Promise.resolve();
    mountTimes.push(performance.now() - t0);
  }

  const res = { app: APP, n: N, mountMs: median(mountTimes), ops: {} };
  const big = N >= 100;

  // add todo: type + Enter
  let addK = 0;
  const opAdd = async () => {
    const inp = root.querySelector('.new-todo');
    setNativeValue(inp, 'new-' + (addK++));
    inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await Promise.resolve();
  };

  // toggle one row
  const opToggle = async () => {
    root.querySelector('.todo-list .toggle').click();
    await Promise.resolve();
  };

  // toggle all
  const opToggleAll = async () => {
    root.querySelector('.toggle-all').click();
    await Promise.resolve();
  };

  // cycle filter (all -> active -> completed -> all)
  let filterIdx = 0;
  const opFilter = async () => {
    filterIdx = (filterIdx + 1) % 3;
    root.querySelectorAll('.filters a')[filterIdx].click();
    await Promise.resolve();
  };

  // edit first row: dblclick -> input -> type -> Enter
  let editK = 0;
  const opEdit = async () => {
    const li = root.querySelector('.todo-list li');
    const label = li.querySelector('label');
    if (!label) return;
    label.dispatchEvent(new MouseEvent('dblclick', { bubbles: true, cancelable: true, view: window, detail: 2 }));
    await Promise.resolve();
    const inp = root.querySelector('input.edit');
    if (!inp) return;
    setNativeValue(inp, 'edit-' + (editK++));
    inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await Promise.resolve();
  };

  res.ops.add = await measureAsync(opAdd, big ? 5 : 20, big ? 9 : 11);
  res.ops.toggleSingle = await measureAsync(opToggle, big ? 20 : 50, 11);
  res.ops.toggleAll = await measureAsync(opToggleAll, big ? 5 : 20, 11);
  res.ops.filter = await measureAsync(opFilter, big ? 10 : 50, 11);
  // Reset filter so the first row is visible before measuring edit.
  root.querySelectorAll('.filters a')[0].click();
  await Promise.resolve();
  res.ops.editCommit = await measureAsync(opEdit, big ? 5 : 10, 11);
  return res;
}

async function main() {
  if (!RUN) return;
  try {
    const res = await run();
    window.__todoBenchResults = res;
  } catch (e) {
    console.error(e);
    window.__todoBenchError = String((e && e.stack) || e);
  } finally {
    window.__todoBenchDone = true;
  }
}
main();
