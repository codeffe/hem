import { h, Fragment } from "./hem_dom.js";
import { initDOM, mount, createContext, useContext, signal } from './hem_dom.js';
const Theme = createContext(signal('light'));
function Consumer() {
  const theme = useContext(Theme);
  return h("span", {
    "class": "ctx-theme"
  }, () => theme());
}
export async function mountCtxTest(root, value) {
  await initDOM('./hem.wasm');
  const theme = value || signal('light');
  let handle;
  function App() {
    return h(Theme.Provider, {
      value: theme
    }, () => [h("div", {
      "class": "ctx-test"
    }, h(Consumer, null), h(Consumer, null), h("button", {
      "class": "ctx-btn",
      onClick: () => theme.set(theme() === 'light' ? 'dark' : 'light')
    }, "toggle"))]);
  }
  handle = mount(root, () => h(App, null));
  handle.theme = theme;
  return handle;
}