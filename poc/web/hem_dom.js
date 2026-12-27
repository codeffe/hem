// HEM v2 DOM runtime: JSX -> real DOM once, reactive bindings through the
// Blood dirty-bitmap engine (hem_mark/hem_flush), keyed lists through hem_lis_seq.
import { loadHem } from './hem.js';
import {
  signal, computed, effect, batch, flushSync, untrack, toGetter, startTransition, deferred,
  createOwner, runWithOwner, disposeOwner, setPostFlush, getOwner, setOwnerDisposeHook,
} from './hem_reactive.js';

export { signal, computed, effect, batch, flushSync, untrack, startTransition, deferred };
export { createOwner, runWithOwner, disposeOwner };

let E = null;
let nextBid = 0;
const bindingApply = [];
const bindingValue = [];
const freeBids = [];

setOwnerDisposeHook((owner) => {
  const bids = owner.bindings;
  if (!bids) return;
  for (let i = 0; i < bids.length; i++) {
    const b = bids[i];
    bindingApply[b] = null;
    bindingValue[b] = undefined;
    freeBids.push(b);
  }
  bids.length = 0;
});

export async function initDOM(wasmUrl = './hem.wasm', { capacity = 131072 } = {}) {
  E = await loadHem(wasmUrl, { signals: capacity, keys: capacity });
  bindingApply.length = 0;
  bindingValue.length = 0;
  nextBid = 0;
  setPostFlush(drainBindings);
  return E;
}

export function getEngine() { return E; }

export function drainBindings() {
  if (!E) return 0;
  const n = E.flush();
  const out = E.out;
  for (let i = 0; i < n; i++) {
    const id = out[i];
    const fn = bindingApply[id];
    if (fn) fn(bindingValue[id]);
  }
  return n;
}

function createBinding(getter, apply) {
  const bid = freeBids.length ? freeBids.pop() : nextBid++;
  if (bid >= E.capSignals) throw new Error('hem: binding capacity exceeded');
  const owner = getOwner();
  if (owner) (owner.bindings || (owner.bindings = [])).push(bid);
  bindingApply[bid] = apply;
  bindingValue[bid] = undefined;
  let first = true;
  effect(() => {
    const v = getter();
    if (first) {
      first = false;
      bindingValue[bid] = v;
      apply(v); // initial DOM value written directly; Blood bitmap used for updates
      return;
    }
    if (Object.is(v, bindingValue[bid])) return;
    bindingValue[bid] = v;
    E.mark(bid);
  });
  return bid;
}

// --- attributes / properties ---
function setStyle(el, value) {
  if (value == null || value === false) {
    el.removeAttribute('style');
  } else if (typeof value === 'object') {
    for (const k in value) {
      const v = value[k];
      if (k.startsWith('--')) el.style.setProperty(k, v == null ? '' : String(v));
      else if (v == null || v === false) el.style[k] = '';
      else el.style[k] = typeof v === 'number' && k !== 'zIndex' && k !== 'opacity' && k !== 'fontWeight' ? v + 'px' : String(v);
    }
  } else {
    el.style.cssText = String(value);
  }
}

function applyAttr(el, name, value) {
  if (name === 'class' || name === 'className') {
    el.className = value == null ? '' : String(value);
  } else if (name === 'style') {
    setStyle(el, value);
  } else if (name === 'value') {
    const s = value == null ? '' : String(value);
    if (el.value !== s) el.value = s;
  } else if (name === 'checked' || name === 'selected' || name === 'disabled' || name === 'indeterminate' || name === 'hidden') {
    el[name] = !!value;
  } else if (name === 'ref') {
    // static only
  } else if (value == null || value === false) {
    el.removeAttribute(name);
  } else if (value === true) {
    el.setAttribute(name, '');
  } else {
    el.setAttribute(name, String(value));
  }
}

function isEventProp(name) {
  return name.length > 2 && name[0] === 'o' && name[1] === 'n' && (name[2] >= 'A' && name[2] <= 'Z' || name.startsWith('on:'));
}

function setStaticProp(el, rawName, value) {
  const name = rawName === 'className' ? 'class' : rawName;
  if (name === 'key') return;
  if (isEventProp(rawName)) {
    const ev = rawName.startsWith('on:') ? rawName.slice(3) : rawName.slice(2).toLowerCase();
    if (typeof value === 'function') {
      el.addEventListener(ev, (e) => {
        // Batch updates inside one event handler (React-like automatic batching).
        let res;
        batch(() => { res = value(e); });
        return res;
      });
    }
    return;
  }
  if (name === 'ref') {
    if (typeof value === 'function') value(el);
    else if (value && typeof value === 'object') value.current = el;
    return;
  }
  if (rawName === 'innerHTML') {
    el.innerHTML = value == null ? '' : String(value);
    return;
  }
  applyAttr(el, name, value);
}

function setReactiveProp(el, rawName, getter) {
  const name = rawName === 'className' ? 'class' : rawName;
  if (name === 'key') return;
  createBinding(getter, (v) => applyAttr(el, name, v));
}

// --- children ---
function materialize(child) {
  if (child == null || child === false || child === true) return null;
  if (child instanceof Node) return child;
  if (typeof child === 'string' || typeof child === 'number') {
    return document.createTextNode(String(child));
  }
  if (typeof child === 'function') {
    const t = document.createTextNode('');
    createBinding(child, (v) => { t.data = v == null ? '' : String(v); });
    return t;
  }
  if (Array.isArray(child)) {
    const frag = document.createDocumentFragment();
    appendChild(frag, child);
    return frag;
  }
  return document.createTextNode(String(child));
}

function appendChild(parent, child) {
  if (child == null || child === false || child === true) return;
  if (Array.isArray(child)) {
    for (let i = 0; i < child.length; i++) appendChild(parent, child[i]);
    return;
  }
  const node = materialize(child);
  if (node) parent.appendChild(node);
}

// --- control flow ---
export function Show(props, ...children) {
  const when = toGetter(props.when);
  const end = document.createComment('/hem-show');
  const frag = document.createDocumentFragment();
  frag.appendChild(end);
  let nodes = null;
  function build() {
    const first = children[0];
    const raw = typeof first === 'function' ? first() : children;
    const list = Array.isArray(raw) ? raw : [raw];
    const arr = [];
    for (const ch of list) {
      const n = materialize(ch);
      if (n) arr.push(n);
    }
    return arr;
  }
  effect(() => {
    const on = !!when();
    if (on) {
      if (!nodes) nodes = build();
      for (const n of nodes) {
        if (!n.parentNode && end.parentNode) end.parentNode.insertBefore(n, end);
      }
    } else if (nodes) {
      for (const n of nodes) {
        if (n.parentNode) n.parentNode.removeChild(n);
      }
    }
  });
  return frag;
}

export function For(props, ...children) {
  const each = toGetter(props.each);
  const factory = children[0] ?? props.children;
  if (typeof factory !== 'function') throw new Error('hem: <For> needs a child function');
  const keyFn = props.key || ((item) => (item && item.id !== undefined ? item.id : item));
  const end = document.createComment('/hem-for');
  const frag = document.createDocumentFragment();
  frag.appendChild(end);
  const entries = new Map(); // key -> { node, item, owner }
  let oldKeys = [];

  effect(() => {
    const src = each();
    const list = Array.isArray(src) ? src : src == null ? [] : Array.from(src);
    const n = list.length;
    const newKeys = new Array(n);
    const oldIndex = new Map();
    for (let i = 0; i < oldKeys.length; i++) oldIndex.set(oldKeys[i], i);
    const seq = new Int32Array(n);
    for (let j = 0; j < n; j++) {
      const k = keyFn(list[j], j);
      newKeys[j] = k;
      const oi = oldIndex.get(k);
      seq[j] = oi === undefined ? -1 : oi;
    }
    E.lisSeq(seq, n);
    const keep = E.keep;
    const anchorParent = end.parentNode;
    if (!anchorParent) return; // For not in DOM yet? initial effect runs before fragment appended
    let anchor = end;
    for (let j = n - 1; j >= 0; j--) {
      const key = newKeys[j];
      const item = list[j];
      let entry = entries.get(key);
      if (entry && entry.item !== item) {
        disposeOwner(entry.owner);
        if (entry.node.parentNode) entry.node.parentNode.removeChild(entry.node);
        entries.delete(key);
        entry = null;
      }
      if (!entry) {
        const owner = createOwner();
        const node = runWithOwner(owner, () => factory(item, j));
        if (!(node instanceof Node)) throw new Error('hem: <For> row factory must return one Node');
        entry = { node, item, owner };
        entries.set(key, entry);
        anchorParent.insertBefore(node, anchor);
      } else if (keep[j] === 0) {
        anchorParent.insertBefore(entry.node, anchor);
      }
      anchor = entry.node;
    }
    const newSet = new Set(newKeys);
    for (const [key, entry] of entries) {
      if (!newSet.has(key)) {
        disposeOwner(entry.owner);
        if (entry.node.parentNode) entry.node.parentNode.removeChild(entry.node);
        entries.delete(key);
      }
    }
    oldKeys = newKeys;
  });
  return frag;
}

// --- components / elements ---
export function h(tag, props, ...children) {
  if (typeof tag === 'function') {
    // Context provider special-case: receives children thunks.
    if (tag.__hemProvider) return tag(props, ...children);
    const p = props ? { ...props } : {};
    if (children.length === 1) p.children = children[0];
    else if (children.length > 1) p.children = children;
    return tag(p, ...children);
  }
  if (tag === Fragment) {
    const frag = document.createDocumentFragment();
    appendChild(frag, children);
    return frag;
  }
  if (typeof tag !== 'string') throw new Error('hem: bad tag');
  const el = document.createElement(tag);
  if (props) {
    for (const rawName in props) {
      const value = props[rawName];
      if (rawName === 'children') continue;
      if (value === undefined) continue;
      // Functions in non-event props are reactive getters (compiler wraps them).
      if (typeof value === 'function' && !isEventProp(rawName) && rawName !== 'ref') {
        setReactiveProp(el, rawName, value);
      } else {
        setStaticProp(el, rawName, value);
      }
    }
  }
  appendChild(el, children);
  return el;
}

export const Fragment = Symbol('hem.fragment');

// Contexts
const ctxStack = [];
export function createContext(defaultValue) {
  const ctx = { defaultValue, stack: [] };
  ctx.Provider = function Provider(props, ...children) {
    const value = props.value;
    ctx.stack.push(value);
    try {
      let out;
      const first = children[0];
      if (typeof first === 'function') out = first();
      else out = first;
      return out;
    } finally {
      ctx.stack.pop();
    }
  };
  ctx.Provider.__hemProvider = true;
  ctx.use = () => (ctx.stack.length ? ctx.stack[ctx.stack.length - 1] : ctx.defaultValue);
  return ctx;
}
export function useContext(ctx) {
  return ctx.use();
}

// Mount a component tree. Calls flushSync so initial bindings land in the DOM.
export function mount(root, build) {
  const owner = createOwner();
  let out;
  runWithOwner(owner, () => { out = build(); });
  if (root) {
    root.replaceChildren();
    appendChild(root, out);
  }
  flushSync();
  drainBindings();
  return {
    root,
    unmount() {
      disposeOwner(owner);
      if (root) root.replaceChildren();
    },
  };
}

export function createApp(root, build) { return mount(root, build); }
