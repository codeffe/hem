// HEM v2 reactive graph: signals, computed, effects, batch, ownership.
// Push-pull: writes invalidate through computed nodes; effects are queued and
// run once per batch; effects compare dependency versions to skip unchanged work.
// DOM bindings are drained by a registered post-flush hook (hem_dom.js).

let activeObserver = null;
let batchDepth = 0;
let flushing = false;
const queue = [];
const queued = new Set();
let postFlush = null;

export function setPostFlush(fn) { postFlush = fn; }
let ownerDisposeHook = null;
export function setOwnerDisposeHook(fn) { ownerDisposeHook = fn; }

function track(node) {
  if (activeObserver) activeObserver.deps.set(node, node.version);
}

function enqueueEffect(node) {
  if (node.disposed || node.queued || node.running) return;
  node.queued = true;
  queued.add(node);
  queue.push(node);
}

function propagate(node) {
  for (const obs of node.observers) {
    if (obs.kind === 'computed') {
      if (!obs.stale) {
        obs.stale = true;
        propagate(obs);
      }
    } else if (obs.kind === 'effect') {
      enqueueEffect(obs);
    }
  }
}

export function signal(initial) {
  const node = { kind: 'signal', value: initial, observers: new Set(), version: 0 };
  const s = (...args) => {
    if (args.length === 0) {
      track(node);
      return node.value;
    }
    return writeSignal(node, args[0]);
  };
  s.set = (v) => writeSignal(node, v);
  s.update = (fn) => writeSignal(node, fn(node.value));
  s.peek = () => node.value;
  s.node = node;
  return s;
}

function writeSignal(node, value) {
  if (Object.is(node.value, value)) return value;
  node.value = value;
  node.version++;
  propagate(node);
  if (batchDepth === 0 && !flushing) flushEffects();
  return value;
}

function recompute(node) {
  if (node.computing) throw new Error('hem: computed cycle');
  const firstRun = !node.initialized;
  const prevObs = activeObserver;
  const newDeps = firstRun ? node.deps : new Map();
  node.computing = true;
  activeObserver = { deps: newDeps };
  let value;
  try {
    value = node.fn();
  } finally {
    activeObserver = prevObs;
    node.computing = false;
  }
  if (!firstRun) {
    for (const dep of node.deps.keys()) if (!newDeps.has(dep)) dep.observers.delete(node);
    node.deps = newDeps;
  }
  for (const dep of newDeps.keys()) dep.observers.add(node);
  node.stale = false;
  const changed = !node.initialized || !Object.is(value, node.value);
  node.value = value;
  node.initialized = true;
  if (changed) {
    node.version++;
    propagate(node);
  }
}

export function computed(fn) {
  const node = {
    kind: 'computed', fn, value: undefined, initialized: false, stale: true,
    computing: false, observers: new Set(), deps: new Map(), version: 0,
  };
  const c = () => {
    if (node.stale) recompute(node);
    track(node);
    return node.value;
  };
  c.peek = () => {
    if (node.stale) recompute(node);
    return node.value;
  };
  c.node = node;
  return c;
}

export function untrack(fn) {
  const prev = activeObserver;
  activeObserver = null;
  try { return fn(); } finally { activeObserver = prev; }
}

function runEffect(node) {
  node.queued = false;
  queued.delete(node);
  if (node.disposed) return;
  // Refresh computed deps and see if any dependency version changed.
  let stale = !node.initialized;
  if (!stale) {
    for (const [dep, ver] of node.deps) {
      if (dep.kind === 'computed' && dep.stale) recompute(dep);
      if (dep.version !== ver) { stale = true; break; }
    }
  }
  if (!stale) return;
  if (node.cleanup) {
    const c = node.cleanup;
    node.cleanup = null;
    c();
  }
  const firstRun = !node.initialized;
  const prevObs = activeObserver;
  const newDeps = firstRun ? node.deps : new Map();
  const prevOwner = currentOwner;
  currentOwner = node.owner;
  node.running = true;
  activeObserver = { deps: newDeps };
  let ret;
  try {
    ret = node.fn();
  } finally {
    activeObserver = prevObs;
    currentOwner = prevOwner;
    node.running = false;
    node.initialized = true;
    if (!firstRun) {
      for (const dep of node.deps.keys()) if (!newDeps.has(dep)) dep.observers.delete(node);
      node.deps = newDeps;
    }
    for (const dep of newDeps.keys()) dep.observers.add(node);
  }
  if (typeof ret === 'function') node.cleanup = ret;
}

function disposeEffect(node) {
  if (node.disposed) return;
  node.disposed = true;
  queued.delete(node);
  if (node.cleanup) {
    const c = node.cleanup;
    node.cleanup = null;
    try { c(); } catch (e) { console.error(e); }
  }
  for (const dep of node.deps.keys()) dep.observers.delete(node);
  node.deps = new Map();
}

// --- ownership scopes (components, list rows) ---
let currentOwner = null;

export function createOwner() {
  return { effects: null, children: null, disposed: false, parent: null };
}

export function runWithOwner(owner, fn) {
  const prev = currentOwner;
  if (owner && currentOwner) {
    (currentOwner.children || (currentOwner.children = [])).push(owner);
    owner.parent = currentOwner;
  }
  currentOwner = owner;
  try { return fn(); } finally { currentOwner = prev; }
}

export function disposeOwner(owner) {
  if (!owner || owner.disposed) return;
  owner.disposed = true;
  const effs = owner.effects;
  if (effs) {
    for (const eff of effs) disposeEffect(eff);
    owner.effects = null;
  }
  const kids = owner.children;
  if (kids) {
    for (const child of kids) disposeOwner(child);
    owner.children = null;
  }
  if (ownerDisposeHook) ownerDisposeHook(owner);
  if (owner.parent) {
    const siblings = owner.parent.children;
    if (siblings) {
      const i = siblings.indexOf(owner);
      if (i >= 0) siblings.splice(i, 1);
    }
    owner.parent = null;
  }
}

export function getOwner() { return currentOwner; }

export function effect(fn, opts = {}) {
  const node = {
    kind: 'effect', fn, deps: new Map(), cleanup: null, disposed: false,
    queued: false, running: false, initialized: false, owner: currentOwner,
  };
  if (currentOwner) (currentOwner.effects || (currentOwner.effects = [])).push(node);
  if (!opts.defer) runEffect(node);
  else enqueueEffect(node);
  return () => disposeEffect(node);
}

export function batch(fn) {
  batchDepth++;
  try {
    return fn();
  } finally {
    batchDepth--;
    if (batchDepth === 0 && !flushing) flushEffects();
  }
}

export function flushSync() {
  flushEffects();
}

export function flushEffects() {
  if (batchDepth > 0 || flushing) return;
  flushing = true;
  try {
    let guard = 0;
    while (queue.length > 0) {
      if (++guard > 1e6) throw new Error('hem: effect loop');
      const node = queue.shift();
      runEffect(node);
    }
  } finally {
    flushing = false;
  }
  if (postFlush) postFlush();
}

export function enqueueJob(fn) {
  // Runs fn after current flush / in a microtask; used by transitions.
  queueMicrotask(() => {
    batch(fn);
  });
}

// Microtask-deferred update (useTransition-like: yields once; no priority lanes).
export function startTransition(fn) {
  queueMicrotask(() => { batch(fn); });
}

// Deferred mirror of a source getter (useDeferredValue-like, microtask lag).
export function deferred(source) {
  const get = toGetter(source);
  const out = signal(get());
  effect(() => {
    const v = get();
    queueMicrotask(() => { batch(() => out.set(v)); });
  });
  return out;
}

export function toGetter(v) {
  return typeof v === 'function' ? v : () => v;
}
