// CDP driver for grid_bench.html?app=hem|react&n=N&run=1
// usage: node run_grid_bench.mjs <hem|react> <n> [port] [cpuThrottle]
const app = process.argv[2] || 'hem';
const n = process.argv[3] || '2000';
const PORT = process.argv[4] || process.env.CDP_PORT || 9340;
const THROTTLE = +(process.argv[5] || 1);
const BASE = process.env.GRID_BENCH_URL || 'http://127.0.0.1:8765/grid_bench.html';

const created = await (await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent('about:blank')}`, { method: 'PUT' })).json();
const ws = new WebSocket(created.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let seq = 0;
const pending = new Map();
const logs = [];
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { res, rej } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? rej(new Error(JSON.stringify(msg.error))) : res(msg.result);
    return;
  }
  if (msg.method === 'Runtime.exceptionThrown') logs.push('EXC ' + (msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text));
  if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
    logs.push('ERR ' + msg.params.args.map((a) => a.value ?? a.description ?? '').join(' '));
  }
};
const send = (method, params = {}) => new Promise((res, rej) => {
  const id = ++seq;
  pending.set(id, { res, rej });
  ws.send(JSON.stringify({ id, method, params }));
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await send('Runtime.enable');
await send('Page.enable');
await send('Network.enable');
await send('Network.setCacheDisabled', { cacheDisabled: true });
if (THROTTLE > 1) await send('Emulation.setCPUThrottlingRate', { rate: THROTTLE });
await send('Page.navigate', { url: `${BASE}?app=${app}&n=${n}&run=1` });

const deadline = Date.now() + 240000;
let out = null;
while (Date.now() < deadline) {
  await sleep(300);
  const r = await send('Runtime.evaluate', {
    expression: `window.__gridBenchDone ? JSON.stringify({ res: window.__gridBenchResults || null, err: window.__gridBenchError || null }) : ''`,
    returnByValue: true,
  });
  const v = r.result?.value;
  if (v) { out = JSON.parse(v); break; }
}
if (!out) { console.error('timeout', logs.join('\n')); process.exit(1); }
if (out.err) { console.error('PAGE ERROR:', out.err, logs.join('\n')); process.exit(1); }
ws.close();
await fetch(`http://127.0.0.1:${PORT}/json/close/${created.id}`).catch(() => {});
if (logs.length) console.error(logs.join('\n'));
console.log(JSON.stringify(out.res));
