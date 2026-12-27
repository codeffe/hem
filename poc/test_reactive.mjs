// Self-check for the reactive graph + batching + deferred updates (Node, no DOM).
import assert from 'node:assert/strict';
import { signal, computed, effect, batch, deferred, startTransition, createOwner, runWithOwner, disposeOwner } from './web/hem_reactive.js';

const a = signal(1);
const b = signal(2);
const sum = computed(() => a() + b());
let seen = [];
const dispose = effect(() => { seen.push(sum()); });
assert.deepEqual(seen, [3]);

// batched writes -> one effect run
let runs = 0;
const off = effect(() => { a(); b(); runs++; });
runs = 0;
batch(() => { a.set(10); b.set(20); });
assert.equal(runs, 1);
assert.deepEqual(seen, [3, 30]);

// computed that ends with same value skips downstream effect
const parity = computed(() => a() % 2);
let parityRuns = 0;
const off2 = effect(() => { parity(); parityRuns++; });
parityRuns = 0;
a.set(12); // 12 % 2 === 0, same as 10 % 2
assert.equal(parityRuns, 0, 'same computed value should skip effect');

// owner disposal stops effects
const owner = createOwner();
let owned = 0;
runWithOwner(owner, () => { effect(() => { b(); owned++; }); });
owned = 0;
b.set(21);
assert.equal(owned, 1);
disposeOwner(owner);
b.set(22);
assert.equal(owned, 1, 'disposed owner effect must not run');

// deferred mirrors after a microtask
const src = signal('x');
const later = deferred(src);
assert.equal(later(), 'x');
src.set('y');
assert.equal(later(), 'x');
await Promise.resolve(); await Promise.resolve();
assert.equal(later(), 'y');

// startTransition batches in a microtask
let tr = 0;
const off3 = effect(() => { a(); tr++; });
tr = 0;
startTransition(() => { a.set(100); a.set(101); });
assert.equal(tr, 0);
await Promise.resolve(); await Promise.resolve();
assert.equal(tr, 1);
assert.equal(a(), 101);

dispose(); off(); off2(); off3();
console.log('test_reactive: ok');
