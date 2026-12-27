// Drive headless Chrome over CDP: run features.html?run=1, collect feature results.
// Env: CDP_PORT, PAGE_URL, CPU_THROTTLE (e.g. 4), SHOT path (optional).
import fs from 'node:fs';

const PORT = process.env.CDP_PORT || 9340;
const BASE = process.env.PAGE_URL || 'http://127.0.0.1:8765/features.html?run=1&n=10000';
const shot = process.env.SHOT || null;

const created = await (await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(BASE)}`, { method: 'PUT' })).json();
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
  if (msg.method === 'Runtime.exceptionThrown') logs.push('EXC ' + JSON.stringify(msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text));
  if (msg.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(msg.params.type)) {
    logs.push(msg.params.type.toUpperCase() + ' ' + msg.params.args.map((a) => a.value ?? a.description ?? '').join(' '));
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
if (process.env.CPU_THROTTLE) {
  await send('Emulation.setCPUThrottlingRate', { rate: +process.env.CPU_THROTTLE });
}
await send('Page.navigate', { url: BASE });

const deadline = Date.now() + 360000;
let out = null;
while (Date.now() < deadline) {
  await sleep(400);
  const r = await send('Runtime.evaluate', {
    expression: `window.__featureDone ? JSON.stringify({ res: window.__featureResults || null, err: window.__featureError || null }) : ''`,
    returnByValue: true,
  });
  const v = r.result?.value;
  if (v) { out = JSON.parse(v); break; }
}
if (!out) { console.error('timeout'); console.error(logs.join('\n')); process.exit(1); }
if (out.err) { console.error('PAGE ERROR:', out.err); console.error(logs.join('\n')); process.exit(1); }
if (shot) {
  const s = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  fs.writeFileSync(shot, Buffer.from(s.data, 'base64'));
}
ws.close();
await fetch(`http://127.0.0.1:${PORT}/json/close/${created.id}`).catch(() => {});
if (logs.length) console.error(logs.join('\n'));
console.log(JSON.stringify(out.res, null, 2));
