// CDP test: compiled Portal + controlled form controls (input/select/textarea/radio).
const PORT = process.argv[2] || process.env.CDP_PORT || 9340;
const j = await (await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent('http://127.0.0.1:8765/extras.html')}`, { method: 'PUT' })).json();
const ws = new WebSocket(j.webSocketDebuggerUrl);
await new Promise((r) => { ws.onopen = r; });
let id = 0; const pend = new Map(); const errs = [];
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } else if (m.method === 'Runtime.exceptionThrown') errs.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await send('Runtime.enable'); await send('Page.enable'); await send('Network.enable'); await send('Network.setCacheDisabled', { cacheDisabled: true });
await send('Page.navigate', { url: 'http://127.0.0.1:8765/extras.html' });
await sleep(900);
const expr = `(async () => {
  const root = document.querySelector('#root'), target = document.querySelector('#target');
  const p = await window.ExtrasHem.mountPortalTest(root, target);
  const snap = () => ({ targetText: target.textContent.replace(/\\s+/g,' ').trim(), srcInc: !!root.querySelector('.p-inc'), anchor: root.querySelector('.portal-src').childNodes.length });
  const out = { portal0: snap() };
  root.querySelector('.p-inc').click(); root.querySelector('.p-inc').click();
  out.portal2 = snap();
  p.handle.unmount();
  out.portalUnmounted = { targetChildren: target.childNodes.length, rootChildren: root.childNodes.length };
  const f = await window.ExtrasHem.mountFormsTest(root);
  const setVal = (el, v) => { const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : el.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, v); };
  const state = () => ({
    name: root.querySelector('.f-name').value,
    color: root.querySelector('.f-color').value,
    bio: root.querySelector('.f-bio').value,
    free: root.querySelector('.f-free').checked,
    pro: root.querySelector('.f-pro').checked,
    out: root.querySelector('.f-out').textContent,
  });
  out.forms0 = state();
  const nameEl = root.querySelector('.f-name'); setVal(nameEl, 'beta'); nameEl.dispatchEvent(new Event('input', { bubbles: true }));
  const colorEl = root.querySelector('.f-color'); setVal(colorEl, 'blue'); colorEl.dispatchEvent(new Event('change', { bubbles: true }));
  const bioEl = root.querySelector('.f-bio'); setVal(bioEl, 'world'); bioEl.dispatchEvent(new Event('input', { bubbles: true }));
  root.querySelector('.f-pro').click();
  out.forms1 = state();
  f.color.set('green');
  out.formsColorSignal = state().color + '|' + state().out;
  f.handle.unmount();
  return JSON.stringify(out);
})()`;
const m = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
ws.close();
if (m.result?.exceptionDetails) { console.error(JSON.stringify(m.result.exceptionDetails).slice(0, 1000)); process.exit(1); }
const out = JSON.parse(m.result.result.value);
const assert = (cond, msg) => { if (!cond) { console.error('FAIL', msg, JSON.stringify(out)); process.exit(1); } };
assert(out.portal0.targetText === 'count: 0' && out.portal0.srcInc, 'portal mount');
assert(out.portal2.targetText === 'count: 2', 'portal reactive update');
assert(out.portalUnmounted.targetChildren === 0 && out.portalUnmounted.rootChildren === 0, 'portal cleanup');
assert(out.forms0.name === 'alpha' && out.forms0.color === 'red' && out.forms0.bio === 'hello' && out.forms0.free && !out.forms0.pro && out.forms0.out === 'alpha|red|hello|free', 'forms initial');
assert(out.forms1.name === 'beta' && out.forms1.color === 'blue' && out.forms1.bio === 'world' && !out.forms1.free && out.forms1.pro && out.forms1.out === 'beta|blue|world|pro', 'forms interactions');
assert(out.formsColorSignal === 'green|beta|green|world|pro', 'select set from signal');
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log('test_extras: ok', JSON.stringify(out.portal2));
