import { h, Fragment } from "./hem_dom.js";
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
  const handle = mount(root, () => h("div", {
    "class": "portal-src"
  }, h("button", {
    "class": "p-inc",
    onClick: () => count.set(count() + 1)
  }, "inc"), h(Portal, {
    target: target
  }, () => [h("div", {
    "class": "portal-box"
  }, "count: ", h("span", {
    "class": "p-count"
  }, () => count()))])));
  return {
    handle,
    count
  };
}
export async function mountFormsTest(root) {
  await ensure();
  const name = signal('alpha');
  const color = signal('red');
  const bio = signal('hello');
  const plan = signal('free');
  const summary = computed(() => name() + '|' + color() + '|' + bio() + '|' + plan());
  const handle = mount(root, () => h("form", {
    "class": "f",
    onSubmit: e => e.preventDefault()
  }, h("input", {
    "class": "f-name",
    value: () => name(),
    onInput: e => name.set(e.target.value)
  }), h("select", {
    "class": "f-color",
    value: () => color(),
    onChange: e => color.set(e.target.value)
  }, h("option", {
    value: "red"
  }, "Red"), h("option", {
    value: "blue"
  }, "Blue"), h("option", {
    value: "green"
  }, "Green")), h("textarea", {
    "class": "f-bio",
    value: () => bio(),
    onInput: e => bio.set(e.target.value)
  }), h("input", {
    type: "radio",
    "class": "f-free",
    name: "plan",
    value: "free",
    checked: () => plan() === 'free',
    onChange: () => plan.set('free')
  }), h("input", {
    type: "radio",
    "class": "f-pro",
    name: "plan",
    value: "pro",
    checked: () => plan() === 'pro',
    onChange: () => plan.set('pro')
  }), h("output", {
    "class": "f-out"
  }, () => summary())));
  return {
    handle,
    name,
    color,
    bio,
    plan
  };
}