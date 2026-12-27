import { initDOM, mount, createContext, useContext, signal } from './hem_dom.js';
const Theme = createContext(signal('light'));
function Consumer() {
  const theme = useContext(Theme);
  return <span class="ctx-theme">{theme()}</span>;
}
export async function mountCtxTest(root, value) {
  await initDOM('./hem.wasm');
  const theme = value || signal('light');
  let handle;
  function App() {
    return (
      <Theme.Provider value={theme}>
        <div class="ctx-test">
          <Consumer />
          <Consumer />
          <button class="ctx-btn" onClick={() => theme.set(theme() === 'light' ? 'dark' : 'light')}>toggle</button>
        </div>
      </Theme.Provider>
    );
  }
  handle = mount(root, () => <App />);
  handle.theme = theme;
  return handle;
}
