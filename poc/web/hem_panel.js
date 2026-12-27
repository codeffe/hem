// HEM panel controller: template cloning on mount, direct text.data on update,
// LIS-driven insertBefore on keyed reorder.
import { loadHem } from './hem.js';

const BASE = 1; // signal 0 = standalone counter cell; rows use signals 1..n

export async function createHemPanel(wasmUrl, n) {
  const hem = await loadHem(wasmUrl, { signals: BASE + n, keys: n });
  const nodes = new Array(BASE + n);
  const rowEls = new Array(n);
  let curKeys = new Int32Array(n);
  let newKeys = new Int32Array(n);
  let tbody = null;
  let tpl = null;
  let rootEl = null;

  function fmt(v) {
    return '' + v;
  }

  async function init() {
    tpl = document.getElementById('row-template');
  }

  function mount(el, rows) {
    rootEl = el;
    el.replaceChildren();
    const table = document.createElement('table');
    table.className = 'grid';
    tbody = document.createElement('tbody');
    table.appendChild(tbody);
    el.appendChild(table);
    const tfrag = document.createDocumentFragment();
    for (let i = 0; i < n; i++) {
      const tr = tpl.content.firstElementChild.cloneNode(true);
      tr.dataset.id = i;
      const cells = tr.children;
      cells[0].textContent = String(i);
      cells[1].textContent = rows[i].name;
      const priceText = document.createTextNode(fmt(rows[i].price));
      cells[2].appendChild(priceText);
      nodes[BASE + i] = priceText;
      hem.values[BASE + i] = rows[i].price;
      rowEls[i] = tr;
      curKeys[i] = i;
      tfrag.appendChild(tr);
    }
    tbody.appendChild(tfrag);
    hem.setOldOrder(curKeys, n);
  }

  // Bind the standalone counter cell (signal 0).
  function bindCounter(textNode, value) {
    nodes[0] = textNode;
    hem.values[0] = value;
  }

  function bulkBump(delta) {
    const count = hem.bump(BASE, n, delta);
    const dirtyN = hem.flush();
    const out = hem.out;
    const values = hem.values;
    for (let i = 0; i < dirtyN; i++) {
      const sig = out[i];
      nodes[sig].data = fmt(values[sig]);
    }
    return count;
  }

  function singleBump(position, delta) {
    const key = curKeys[position];
    const sig = BASE + key;
    hem.set(sig, hem.values[sig] + delta);
    const dirtyN = hem.flush();
    const out = hem.out;
    const values = hem.values;
    for (let i = 0; i < dirtyN; i++) {
      const s = out[i];
      nodes[s].data = fmt(values[s]);
    }
  }

  function reorder(posPerm) {
    const o = curKeys;
    const nk = newKeys;
    for (let j = 0; j < n; j++) nk[j] = o[posPerm[j]];
    hem.diffOrder(n, nk, n);
    const keep = hem.keep;
    let anchor = null;
    for (let j = n - 1; j >= 0; j--) {
      const key = nk[j];
      const row = rowEls[key];
      if (keep[j] === 0) tbody.insertBefore(row, anchor);
      anchor = row;
    }
    hem.commitOrder();
    // Reuse the old order buffer as scratch next time: nk is the DOM order now.
    const t = curKeys; curKeys = nk; newKeys = t;
  }

  function destroy() {
    if (rootEl) rootEl.replaceChildren();
  }

  return {
    hem, nodes, init, mount, bindCounter, bulkBump, singleBump, reorder, destroy,
    get tbody() { return tbody; },
  };
}
