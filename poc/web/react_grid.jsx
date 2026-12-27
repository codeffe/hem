// React 19 baseline for the compiled data-grid app (memo rows, immutable updates).
import { memo, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';

const GridRow = memo(function GridRow({ item }) {
  return (
    <tr data-id={item.id}>
      <td className="c-id">{item.id}</td>
      <td className="c-name">{item.name}</td>
      <td className="c-price">{item.price}</td>
    </tr>
  );
});

function GridApp({ initial }) {
  const [items, setItems] = useState(initial);
  const total = useMemo(() => items.reduce((s, it) => s + it.price, 0), [items]);
  const shufSeedRef = useMemo(() => ({ s: 12345 }), []);
  const bumpAll = () => setItems((its) => its.map((it) => ({ ...it, price: it.price + 1 })));
  const bumpOne = () => setItems((its) => its.map((it, i) => (i === 0 ? { ...it, price: it.price + 1 } : it)));
  const reverse = () => setItems((its) => [...its].reverse());
  const shuffle = () => setItems((its) => {
    const a = [...its];
    for (let i = a.length - 1; i > 0; i--) {
      shufSeedRef.s = (Math.imul(shufSeedRef.s, 1664525) + 1013904223) | 0;
      const j = ((shufSeedRef.s >>> 8) % (i + 1)) | 0;
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  });
  return (
    <div className="gridapp">
      <div className="controls">
        <button className="g-bulk" onClick={bumpAll}>+all</button>
        <button className="g-one" onClick={bumpOne}>+1</button>
        <button className="g-rev" onClick={reverse}>rev</button>
        <button className="g-shuf" onClick={shuffle}>shuf</button>
        <output className="g-total">{total}</output>
      </div>
      <table className="grid">
        <tbody>
          {items.map((item) => <GridRow key={item.id} item={item} />)}
        </tbody>
      </table>
    </div>
  );
}

export function mountGridApp(rootEl, { initial = [] } = {}) {
  const root = createRoot(rootEl);
  flushSync(() => root.render(<GridApp initial={initial} />));
  return {
    root: rootEl,
    unmount() { root.unmount(); },
  };
}

window.GridReact = { mountGridApp };
