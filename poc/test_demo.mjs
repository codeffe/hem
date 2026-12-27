// End-to-end page check over CDP: counter, demo controls, HEM vs React DOM parity.
// Usage: CDP_PORT=9340 PAGE_URL=http://127.0.0.1:8765/index.html node test_demo.mjs [screenshot.png]
import fs from 'node:fs';

const PORT = process.env.CDP_PORT || 9340;
const URL_ = process.env.PAGE_URL || 'http://127.0.0.1:8765/index.html';
const shot = process.argv[2] || null;

const created = await (await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(URL_)}`, { method: 'PUT' })).json();
const ws = new WebSocket(created.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let seq = 0;
const pending = new Map();
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { res, rej } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? rej(new Error(JSON.stringify(msg.error))) : res(msg.result);
  }
};
const send = (method, params = {}) => new Promise((res, rej) => {
  const id = ++seq;
  pending.set(id, { res, rej });
  ws.send(JSON.stringify({ id, method, params }));
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const evalv = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error('page exception: ' + JSON.stringify(r.exceptionDetails));
  return r.result?.value;
};

await send('Runtime.enable');
await send('Page.enable');
await send('Network.enable');
await send('Network.setCacheDisabled', { cacheDisabled: true });
await send('Page.navigate', { url: URL_ });
for (let i = 0; i < 100; i++) {
  await sleep(100);
  if (await evalv('!!window.__appReady')) break;
  if (i === 99) throw new Error('app not ready');
}

const snap = `(sel) => {
  const t = document.querySelector(sel + ' tbody');
  let h = 2166136261 >>> 0;
  let first = '', last = '';
  for (let i = 0; i < t.children.length; i++) {
    const tr = t.children[i];
    const s = tr.dataset.id + ',' + tr.children[0].textContent + ',' + tr.children[1].textContent + ',' + tr.children[2].textContent;
    if (i === 0) first = s;
    if (i === t.children.length - 1) last = s;
    for (let k = 0; k < s.length; k++) { h ^= s.charCodeAt(k); h = Math.imul(h, 16777619) >>> 0; }
  }
  return JSON.stringify({ len: t.children.length, hash: h, first, last });
}`;
const results = {};

// counter
await evalv(`document.querySelector('#counter-btn').click(); document.querySelector('#counter-btn').click(); document.querySelector('#counter-btn').click();`);
results.counter = await evalv(`document.querySelector('#counter-out').textContent`);
if (results.counter !== '3') throw new Error('counter expected 3, got ' + results.counter);

// perf API + parity for each demo button
for (const which of ['bulk', 'single', 'rev', 'shuf', 'bulk']) {
  for (const panel of ['hem', 'react']) {
    await evalv(`document.querySelector('#${panel}-${which}').click()`);
  }
  const a = await evalv(`(${snap})('#hem-demo')`);
  const b = await evalv(`(${snap})('#react-demo')`);
  if (a !== b) throw new Error(`DOM mismatch after ${which}: hemi ${a} vs react ${b}`);
  results[which] = JSON.parse(a);
}
results.hemInitMs = await evalv(`window.__hemInitMs`);
results.timingHem = await evalv(`document.querySelector('#hem-time').textContent`);
results.timingReact = await evalv(`document.querySelector('#react-time').textContent`);

if (shot) {
  const s = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  fs.writeFileSync(shot, Buffer.from(s.data, 'base64'));
}
ws.close();
await fetch(`http://127.0.0.1:${PORT}/json/close/${created.id}`).catch(() => {});
console.log(JSON.stringify({ ok: true, ...results }, null, 2));
