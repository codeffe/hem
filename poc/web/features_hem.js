// HEM counterparts for the React feature-mapping benchmarks.
// Each controller mounts the same DOM shape as its React twin.
import { loadHem } from './hem.js';
import { derive } from './derive.js';

const BASE = 1;

function rowTemplate() {
  return document.getElementById('row-template');
}

// --- useState + useMemo -> numeric cell + JS-computed derived cell ---
export async function createHemDerived(wasmUrl) {
  const hem = await loadHem(wasmUrl, { signals: 2 });
  let outNode = null;
  return {
    async init() {},
    mount(rootEl) {
      rootEl.replaceChildren();
      const div = document.createElement('div');
      div.className = 'feat';
      const outEl = document.createElement('output');
      outEl.className = 'out';
      outNode = document.createTextNode('');
      outEl.appendChild(outNode);
      div.appendChild(outEl);
      rootEl.appendChild(div);
      hem.values[0] = 0;
      const y = derive(0);
      hem.values[1] = y;
      outNode.data = String(y);
    },
    setX(v) {
      hem.values[0] = v; // source cell, no DOM binding, no dirty bit
      hem.set(1, derive(v));
      const n = hem.flush();
      const out = hem.out;
      for (let i = 0; i < n; i++) {
        const s = out[i];
        if (s === 1) outNode.data = String(hem.values[s]);
      }
    },
    value() { return outNode.data; },
  };
}

// --- useContext -> broadcast one value to N bound cells ---
export async function createHemContext(wasmUrl, consumers = 2000) {
  const hem = await loadHem(wasmUrl, { signals: BASE + consumers });
  const nodes = new Array(BASE + consumers);
  let v = 0;

  function paint(n) {
    const vals = hem.values, out = hem.out;
    for (let i = 0; i < n; i++) {
      const s = out[i];
      nodes[s].data = vals[s] ? 'dark' : 'light';
    }
  }

  return {
    async init() {},
    mount(rootEl) {
      rootEl.replaceChildren();
      const div = document.createElement('div');
      div.className = 'feat';
      const frag = document.createDocumentFragment();
      for (let i = 0; i < consumers; i++) {
        const span = document.createElement('span');
        span.className = 'theme';
        const t = document.createTextNode('');
        span.appendChild(t);
        nodes[BASE + i] = t;
        frag.appendChild(span);
      }
      div.appendChild(frag);
      rootEl.appendChild(div);
      v = 0;
      hem.values[0] = 0;
      hem.broadcast(0, BASE, consumers);
      paint(hem.flush());
    },
    toggle() {
      v = v ? 0 : 1;
      hem.values[0] = v;
      hem.broadcast(0, BASE, consumers);
      paint(hem.flush());
    },
  };
}

// --- props / className bulk update ---
export async function createHemAttr(wasmUrl, n = 5000) {
  const hem = await loadHem(wasmUrl, { signals: BASE + n });
  const rowEls = new Array(n);
  let on = false;
  let tbody = null;
  return {
    async init() {},
    mount(rootEl) {
      rootEl.replaceChildren();
      const table = document.createElement('table');
      table.className = 'grid';
      tbody = document.createElement('tbody');
      table.appendChild(tbody);
      rootEl.appendChild(table);
      const tpl = rowTemplate();
      const frag = document.createDocumentFragment();
      for (let i = 0; i < n; i++) {
        const tr = tpl.content.firstElementChild.cloneNode(true);
        tr.dataset.id = i;
        tr.className = 'row';
        const cells = tr.children;
        cells[0].textContent = String(i);
        cells[1].textContent = 'item-' + i.toString(36);
        cells[2].textContent = String(100 + (i % 97));
        rowEls[i] = tr;
        frag.appendChild(tr);
      }
      tbody.appendChild(frag);
      on = false;
    },
    toggle() {
      on = !on;
      hem.bump(BASE, n, 0.0); // mark every cell dirty, values unchanged
      const cnt = hem.flush();
      const out = hem.out;
      const cls = on ? 'row on' : 'row';
      for (let i = 0; i < cnt; i++) rowEls[out[i] - BASE].className = cls;
    },
  };
}

// --- keyed list append/remove (500 rows per toggle) ---
export async function createHemDynamicList(wasmUrl, base = 2000, extra = 500) {
  const max = base + extra;
  const hem = await loadHem(wasmUrl, { signals: BASE + max, keys: max });
  const tpl = rowTemplate();
  const rowEls = new Array(max).fill(null);
  const nodes = new Array(BASE + max);
  const names = new Array(max);
  const prices = new Array(max);
  for (let i = 0; i < max; i++) {
    names[i] = 'item-' + i.toString(36);
    prices[i] = 100 + (i % 97);
  }
  let curKeys = new Int32Array(max);
  let nextKeys = new Int32Array(max);
  let curN = 0;
  let more = false;
  let tbody = null;

  function makeRow(key) {
    const tr = tpl.content.firstElementChild.cloneNode(true);
    tr.dataset.id = key;
    const cells = tr.children;
    cells[0].textContent = String(key);
    cells[1].textContent = names[key];
    const text = document.createTextNode('' + prices[key]);
    cells[2].appendChild(text);
    const sig = BASE + key;
    nodes[sig] = text;
    hem.values[sig] = prices[key];
    rowEls[key] = tr;
    return tr;
  }

  function applyOrder(newN) {
    hem.diffOrder(curN, nextKeys, newN);
    const keep = hem.keep;
    let anchor = null;
    for (let j = newN - 1; j >= 0; j--) {
      const key = nextKeys[j];
      let el = rowEls[key];
      if (el === null) {
        // New key: create once and insert at its final position.
        el = makeRow(key);
        tbody.insertBefore(el, anchor);
      } else if (keep[j] === 0) {
        tbody.insertBefore(el, anchor);
      }
      anchor = el;
    }
    hem.commitOrder();
    const t = curKeys; curKeys = nextKeys; nextKeys = t;
    curN = newN;
  }

  return {
    async init() {},
    mount(rootEl) {
      rootEl.replaceChildren();
      const table = document.createElement('table');
      table.className = 'grid';
      tbody = document.createElement('tbody');
      table.appendChild(tbody);
      rootEl.appendChild(table);
      const frag = document.createDocumentFragment();
      for (let k = 0; k < base; k++) {
        curKeys[k] = k;
        frag.appendChild(makeRow(k));
      }
      tbody.appendChild(frag);
      curN = base;
      more = false;
      hem.setOldOrder(curKeys, curN);
    },
    toggle() {
      if (!more) {
        for (let i = 0; i < curN; i++) nextKeys[i] = curKeys[i];
        for (let k = base; k < max; k++) nextKeys[curN + (k - base)] = k;
        applyOrder(base + extra);
        more = true;
      } else {
        for (let k = base; k < max; k++) {
          if (rowEls[k]) {
            rowEls[k].remove();
            rowEls[k] = null;
            nodes[BASE + k] = null;
            hem.values[BASE + k] = 0;
          }
        }
        for (let i = 0; i < base; i++) nextKeys[i] = curKeys[i];
        applyOrder(base);
        more = false;
      }
    },
  };
}

// --- post-flush effect callback on 1,000 rows ---
export async function createHemEffect(wasmUrl, n = 1000) {
  const hem = await loadHem(wasmUrl, { signals: BASE + n });
  const rowEls = new Array(n);
  let on = false;
  return {
    async init() {},
    mount(rootEl) {
      rootEl.replaceChildren();
      const table = document.createElement('table');
      table.className = 'grid';
      const tbody = document.createElement('tbody');
      table.appendChild(tbody);
      rootEl.appendChild(table);
      const tpl = rowTemplate();
      const frag = document.createDocumentFragment();
      for (let i = 0; i < n; i++) {
        const tr = tpl.content.firstElementChild.cloneNode(true);
        tr.dataset.id = i;
        tr.dataset.effect = '0';
        const cells = tr.children;
        cells[0].textContent = String(i);
        cells[1].textContent = 'item-' + i.toString(36);
        cells[2].textContent = String(100 + (i % 97));
        rowEls[i] = tr;
        frag.appendChild(tr);
      }
      tbody.appendChild(frag);
      on = false;
    },
    toggle() {
      on = !on;
      hem.bump(BASE, n, 0.0);
      const cnt = hem.flush();
      const out = hem.out;
      const v = on ? '1' : '0';
      for (let i = 0; i < cnt; i++) rowEls[out[i] - BASE].dataset.effect = v;
    },
  };
}

// --- native click listener -> set + flush + text.data ---
export async function createHemEvents(wasmUrl) {
  const hem = await loadHem(wasmUrl, { signals: 1 });
  let outNode = null;
  let btn = null;
  function onClick() {
    hem.set(0, hem.values[0] + 1);
    const n = hem.flush();
    const out = hem.out;
    for (let i = 0; i < n; i++) {
      const s = out[i];
      outNode.data = String(hem.values[s]);
    }
  }
  return {
    async init() {},
    mount(rootEl) {
      rootEl.replaceChildren();
      const div = document.createElement('div');
      div.className = 'feat';
      btn = document.createElement('button');
      btn.className = 'c-btn';
      btn.textContent = '+1';
      btn.addEventListener('click', onClick);
      const outEl = document.createElement('output');
      outEl.className = 'out';
      outNode = document.createTextNode('0');
      outEl.appendChild(outNode);
      div.appendChild(btn);
      div.appendChild(outEl);
      rootEl.appendChild(div);
      hem.values[0] = 0;
      outNode.data = '0';
    },
    click() { btn.click(); },
    value() { return outNode.data; },
  };
}
