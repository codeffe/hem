// React 19 baseline panels. Same DOM shapes as the HEM panels, idiomatic React:
// memoized rows, immutable updates, flushSync so commits land inside timed regions.
import { memo, useState, useRef, useMemo, useContext, createContext, useSyncExternalStore, useLayoutEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { derive } from './derive.js';

const Row = memo(function Row({ id, name, price }) {
  return (
    <tr data-id={id}>
      <td className="c-id">{id}</td>
      <td className="c-name">{name}</td>
      <td className="c-price">{price}</td>
    </tr>
  );
});

let api = null;

function Table({ initial }) {
  const [rows, setRows] = useState(initial);
  api = {
    bulkBump(delta) {
      flushSync(() => setRows((rs) => rs.map((r) => ({ ...r, price: r.price + delta }))));
    },
    singleBump(position, delta) {
      flushSync(() =>
        setRows((rs) => rs.map((r, i) => (i === position ? { ...r, price: r.price + delta } : r)))
      );
    },
    reorder(posPerm) {
      flushSync(() =>
        setRows((rs) => {
          const next = new Array(rs.length);
          for (let i = 0; i < rs.length; i++) next[i] = rs[posPerm[i]];
          return next;
        })
      );
    },
  };
  return (
    <table className="grid">
      <tbody>
        {rows.map((r) => (
          <Row key={r.id} id={r.id} name={r.name} price={r.price} />
        ))}
      </tbody>
    </table>
  );
}

export function createReactPanel() {
  let root = null;
  let apis = null;
  return {
    async init() {},
    mount(rootEl, rows) {
      api = null;
      if (root) root.unmount();
      root = createRoot(rootEl);
      flushSync(() => root.render(<Table initial={rows} />));
      apis = api;
      this.tbody = rootEl.querySelector('tbody');
    },
    bulkBump(delta) { apis.bulkBump(delta); },
    singleBump(position, delta) { apis.singleBump(position, delta); },
    reorder(perm) { apis.reorder(perm); },
    destroy() { if (root) { root.unmount(); root = null; } apis = null; },
  };
}

// --- Optimized React baseline: per-row external store (useSyncExternalStore) ---
// React's best case for a single-cell update: only the owning row re-renders.
function makeStore(initial) {
  let value = initial;
  const subs = new Set();
  return {
    get: () => value,
    set(v) { value = v; for (const f of subs) f(); },
    subscribe(f) { subs.add(f); return () => subs.delete(f); },
  };
}

const StoreRow = memo(function StoreRow({ id, name, store }) {
  const price = useSyncExternalStore(store.subscribe, store.get);
  return (
    <tr data-id={id}>
      <td className="c-id">{id}</td>
      <td className="c-name">{name}</td>
      <td className="c-price">{price}</td>
    </tr>
  );
});

function StoreTable({ initial, apiOut }) {
  const rowsRef = useRef(null);
  if (!rowsRef.current) {
    rowsRef.current = initial.map((r) => ({ id: r.id, name: r.name, store: makeStore(r.price) }));
  }
  const rows = rowsRef.current;
  apiOut.bulkBump = (delta) => {
    flushSync(() => { for (const r of rows) r.store.set(r.store.get() + delta); });
  };
  apiOut.singleBump = (position, delta) => {
    flushSync(() => {
      const s = rows[position].store;
      s.set(s.get() + delta);
    });
  };
  return (
    <table className="grid">
      <tbody>
        {rows.map((r) => <StoreRow key={r.id} id={r.id} name={r.name} store={r.store} />)}
      </tbody>
    </table>
  );
}

export function createReactStorePanel() {
  let root = null;
  const out = {};
  return {
    async init() {},
    mount(rootEl, rows) {
      if (root) root.unmount();
      rootEl.replaceChildren();
      root = createRoot(rootEl);
      flushSync(() => root.render(<StoreTable initial={rows} apiOut={out} />));
      this.tbody = rootEl.querySelector('tbody');
    },
    bulkBump(d) { out.bulkBump(d); },
    singleBump(p, d) { out.singleBump(p, d); },
    destroy() { if (root) { root.unmount(); root = null; } },
  };
}

// --- Feature panels ---

// useState + useMemo
function DerivedApp({ apiOut }) {
  const [x, setX] = useState(0);
  const y = useMemo(() => derive(x), [x]);
  apiOut.setX = (v) => flushSync(() => setX(v));
  return (
    <div className="feat">
      <output className="out">{y}</output>
    </div>
  );
}

export function createReactDerived() {
  let root = null;
  const out = {};
  return {
    async init() {},
    mount(rootEl) {
      if (root) root.unmount();
      rootEl.replaceChildren();
      root = createRoot(rootEl);
      flushSync(() => root.render(<DerivedApp apiOut={out} />));
      this.rootEl = rootEl;
    },
    setX(v) { out.setX(v); },
    destroy() { if (root) { root.unmount(); root = null; } },
  };
}

// useContext fan-out
const ThemeCtx = createContext('light');
const Consumer = memo(function Consumer() {
  const theme = useContext(ThemeCtx);
  return <span className="theme">{theme}</span>;
});
const consumerIds = Array.from({ length: 2000 }, (_, i) => i);

function ContextApp({ apiOut }) {
  const [theme, setTheme] = useState('light');
  apiOut.toggle = () => flushSync(() => setTheme((t) => (t === 'light' ? 'dark' : 'light')));
  return (
    <ThemeCtx.Provider value={theme}>
      <div className="feat">
        {consumerIds.map((i) => <Consumer key={i} />)}
      </div>
    </ThemeCtx.Provider>
  );
}

export function createReactContext() {
  let root = null;
  const out = {};
  return {
    async init() {},
    mount(rootEl) {
      if (root) root.unmount();
      rootEl.replaceChildren();
      root = createRoot(rootEl);
      flushSync(() => root.render(<ContextApp apiOut={out} />));
      this.rootEl = rootEl;
    },
    toggle() { out.toggle(); },
    destroy() { if (root) { root.unmount(); root = null; } },
  };
}

// className / props bulk update
const AttrRow = memo(function AttrRow({ id, active }) {
  const name = 'item-' + id.toString(36);
  const price = 100 + (id % 97);
  return (
    <tr data-id={id} className={active ? 'row on' : 'row'}>
      <td className="c-id">{id}</td>
      <td className="c-name">{name}</td>
      <td className="c-price">{price}</td>
    </tr>
  );
});

function AttrTable({ count, apiOut }) {
  const [on, setOn] = useState(false);
  const ids = useMemo(() => Array.from({ length: count }, (_, i) => i), [count]);
  apiOut.toggle = () => flushSync(() => setOn((v) => !v));
  return (
    <table className="grid">
      <tbody>
        {ids.map((id) => <AttrRow key={id} id={id} active={on} />)}
      </tbody>
    </table>
  );
}

export function createReactAttr(count) {
  let root = null;
  const out = {};
  return {
    async init() {},
    mount(rootEl) {
      if (root) root.unmount();
      rootEl.replaceChildren();
      root = createRoot(rootEl);
      flushSync(() => root.render(<AttrTable count={count} apiOut={out} />));
      this.tbody = rootEl.querySelector('tbody');
    },
    toggle() { out.toggle(); },
    destroy() { if (root) { root.unmount(); root = null; } },
  };
}

// Keyed list add/remove
const ListRow = memo(function ListRow({ r }) {
  return (
    <tr data-id={r.id}>
      <td className="c-id">{r.id}</td>
      <td className="c-name">{r.name}</td>
      <td className="c-price">{r.price}</td>
    </tr>
  );
});

function DynList({ base, extra, apiOut }) {
  const [more, setMore] = useState(false);
  const rows = useMemo(() => (more ? base.concat(extra) : base), [more, base, extra]);
  apiOut.toggle = () => flushSync(() => setMore((v) => !v));
  return (
    <table className="grid">
      <tbody>
        {rows.map((r) => <ListRow key={r.id} r={r} />)}
      </tbody>
    </table>
  );
}

export function createReactDynamicList(base, extra) {
  let root = null;
  const out = {};
  const meta = (id) => ({ id, name: 'item-' + id.toString(36), price: 100 + (id % 97) });
  const baseRows = Array.from({ length: base }, (_, i) => meta(i));
  const extraRows = Array.from({ length: extra }, (_, i) => meta(base + i));
  return {
    async init() {},
    mount(rootEl) {
      if (root) root.unmount();
      rootEl.replaceChildren();
      root = createRoot(rootEl);
      flushSync(() => root.render(<DynList base={baseRows} extra={extraRows} apiOut={out} />));
      this.tbody = rootEl.querySelector('tbody');
    },
    toggle() { out.toggle(); },
    destroy() { if (root) { root.unmount(); root = null; } },
  };
}

// useLayoutEffect: post-commit DOM sync on 1,000 rows
const EffectRow = memo(function EffectRow({ id, active }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (ref.current) ref.current.dataset.effect = active ? '1' : '0';
  }, [active]);
  return (
    <tr ref={ref} data-id={id}>
      <td className="c-id">{id}</td>
      <td className="c-name">{'item-' + id.toString(36)}</td>
      <td className="c-price">{100 + (id % 97)}</td>
    </tr>
  );
});

function EffectTable({ count, apiOut }) {
  const [on, setOn] = useState(false);
  const ids = useMemo(() => Array.from({ length: count }, (_, i) => i), [count]);
  apiOut.toggle = () => flushSync(() => setOn((v) => !v));
  return (
    <table className="grid">
      <tbody>
        {ids.map((id) => <EffectRow key={id} id={id} active={on} />)}
      </tbody>
    </table>
  );
}

export function createReactEffect(count) {
  let root = null;
  const out = {};
  return {
    async init() {},
    mount(rootEl) {
      if (root) root.unmount();
      rootEl.replaceChildren();
      root = createRoot(rootEl);
      flushSync(() => root.render(<EffectTable count={count} apiOut={out} />));
      this.tbody = rootEl.querySelector('tbody');
    },
    toggle() { out.toggle(); },
    destroy() { if (root) { root.unmount(); root = null; } },
  };
}

// Synthetic click events
function ClickApp({ apiOut }) {
  const [n, setN] = useState(0);
  const btnRef = useRef(null);
  apiOut.click = () => btnRef.current.click();
  return (
    <div className="feat">
      <button
        ref={btnRef}
        className="c-btn"
        onClick={() => flushSync(() => setN((v) => v + 1))}
      >+1</button>
      <output className="out">{n}</output>
    </div>
  );
}

export function createReactEvents() {
  let root = null;
  const out = {};
  return {
    async init() {},
    mount(rootEl) {
      if (root) root.unmount();
      rootEl.replaceChildren();
      root = createRoot(rootEl);
      flushSync(() => root.render(<ClickApp apiOut={out} />));
      this.rootEl = rootEl;
    },
    click() { out.click(); },
    destroy() { if (root) { root.unmount(); root = null; } },
  };
}

window.BloodReact = {
  createReactPanel,
  createReactStorePanel,
  createReactDerived,
  createReactContext,
  createReactAttr,
  createReactDynamicList,
  createReactEvents,
  createReactEffect,
};
