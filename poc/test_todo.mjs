// CDP parity test for compiled HEM TodoMVC vs React TodoMVC (15 DOM interactions).
// Sequential mounts in one page (avoids two focus-stealing edit inputs).
// usage: node test_todo.mjs [port]
import fs from 'node:fs';

const PORT = process.argv[2] || process.env.CDP_PORT || 9340;
const URL_ = process.env.TODO_URL || 'http://127.0.0.1:8765/todo.html';
const j = await (await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent('about:blank')}`, { method: 'PUT' })).json();
const ws = new WebSocket(j.webSocketDebuggerUrl);
await new Promise((r) => { ws.onopen = r; });
let id = 0;
const pend = new Map();
const errs = [];
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  else if (m.method === 'Runtime.exceptionThrown') errs.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
};
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await send('Runtime.enable');
await send('Page.enable');
await send('Network.enable');
await send('Network.setCacheDisabled', { cacheDisabled: true });
await send('Page.navigate', { url: URL_ });
await sleep(1000);

const expr = fs.readFileSync(new URL('./todo_seq_test.js', import.meta.url), 'utf8');
const m = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
ws.close();
await fetch(`http://127.0.0.1:${PORT}/json/close/${j.id}`).catch(() => {});
if (m.result?.exceptionDetails) {
  console.error(JSON.stringify(m.result.exceptionDetails).slice(0, 1200));
  process.exit(1);
}
const v = m.result?.result?.value;
if (!v || !String(v).startsWith('ALL_PARITY_OK')) {
  console.error('TODO TEST FAILED:', v);
  if (errs.length) console.error(errs.join('\n'));
  process.exit(1);
}
console.log(String(v).split('\n')[0]);
