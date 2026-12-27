import { initDOM, mount, Portal, signal, computed } from './hem_dom.js';

let ready = null;
function ensure() {
  if (!ready) ready = initDOM('./hem.wasm');
  return ready;
}

export async function mountPortalTest(root, target) {
  await ensure();
  target.replaceChildren();
  const count = signal(0);
  const handle = mount(root, () => (
    <div class="portal-src">
      <button class="p-inc" onClick={() => count.set(count() + 1)}>inc</button>
      <Portal target={target}>
        <div class="portal-box">count: <span class="p-count">{count()}</span></div>
      </Portal>
    </div>
  ));
  return { handle, count };
}

export async function mountFormsTest(root) {
  await ensure();
  const name = signal('alpha');
  const color = signal('red');
  const bio = signal('hello');
  const plan = signal('free');
  const summary = computed(() => name() + '|' + color() + '|' + bio() + '|' + plan());
  const handle = mount(root, () => (
    <form class="f" onSubmit={(e) => e.preventDefault()}>
      <input class="f-name" value={name()} onInput={(e) => name.set(e.target.value)} />
      <select class="f-color" value={color()} onChange={(e) => color.set(e.target.value)}>
        <option value="red">Red</option>
        <option value="blue">Blue</option>
        <option value="green">Green</option>
      </select>
      <textarea class="f-bio" value={bio()} onInput={(e) => bio.set(e.target.value)}></textarea>
      <input type="radio" class="f-free" name="plan" value="free" checked={plan() === 'free'} onChange={() => plan.set('free')} />
      <input type="radio" class="f-pro" name="plan" value="pro" checked={plan() === 'pro'} onChange={() => plan.set('pro')} />
      <output class="f-out">{summary()}</output>
    </form>
  ));
  return { handle, name, color, bio, plan };
}
