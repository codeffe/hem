// HEM compiled data-grid app: signals per row, computed total, keyed For reorder.
import { initDOM, mount, For, signal, computed, batch } from './hem_dom.js';

let ready = null;
function ensureDOM() {
  if (!ready) ready = initDOM('./hem.wasm');
  return ready;
}

function GridRow({ item }) {
  return (
    <tr data-id={item.id}>
      <td class="c-id">{item.id}</td>
      <td class="c-name">{item.name}</td>
      <td class="c-price">{item.price()}</td>
    </tr>
  );
}

export function GridApp({ initial }) {
  const items = initial.map((r) => ({ id: r.id, name: r.name, price: signal(r.price) }));
  const list = signal(items);
  const total = computed(() => {
    let s = 0;
    for (const it of list()) s += it.price();
    return s;
  });
  let shufSeed = 12345;
  function bumpAll() {
    batch(() => {
      for (const it of list()) it.price.set(it.price() + 1);
    });
  }
  function bumpOne() {
    const arr = list();
    arr[0].price.set(arr[0].price() + 1);
  }
  function reverse() {
    list.set([...list()].reverse());
  }
  function shuffle() {
    const a = [...list()];
    for (let i = a.length - 1; i > 0; i--) {
      shufSeed = (Math.imul(shufSeed, 1664525) + 1013904223) | 0;
      const j = ((shufSeed >>> 8) % (i + 1)) | 0;
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    list.set(a);
  }
  return (
    <div class="gridapp">
      <div class="controls">
        <button class="g-bulk" onClick={bumpAll}>+all</button>
        <button class="g-one" onClick={bumpOne}>+1</button>
        <button class="g-rev" onClick={reverse}>rev</button>
        <button class="g-shuf" onClick={shuffle}>shuf</button>
        <output class="g-total">{total()}</output>
      </div>
      <table class="grid">
        <tbody>
          <For each={list()}>
            {(item) => <GridRow item={item} />}
          </For>
        </tbody>
      </table>
    </div>
  );
}

export async function mountGridApp(root, { initial = [] } = {}) {
  await ensureDOM();
  return mount(root, () => <GridApp initial={initial} />);
}
