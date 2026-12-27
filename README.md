# HEM — no virtual DOM, no fibers, values in linear memory

Small React-alternative POC. Fine-grained runtime core written in **Blood 0.0.25**
(`anomalyco/blood`, pre-alpha), compiled to **wasm32-unknown-unknown** and to a
**native arm64 macOS binary**. A thin JS host clones `<template>` rows and writes
`textNode.data` directly. A React 19.3.1 production panel with the same DOM shape
is mounted beside it for comparison.

**POC, not a framework yet.** What exists: signal cells, range bump, dirty bitmap
with `ctz` drain, keyed-list LIS reconciliation, direct DOM binding, benchmarks,
native + wasm builds, tests. What does not: JSX/compiler, computed/effects graph,
multi-subscriber signals, general insert/remove list diff, scheduler.

---

## Headline numbers

10,000 rows, Apple M5 (4P + 6E, 16 GB, macOS 27.3 / Darwin 27.3.0), headless Chrome
159.0.8154.113, React 19.3.1 production + `memo` rows + immutable updates +
`flushSync`. Same `<table><tbody><tr><td>` markup in both panels. Median of 3
fresh runs (ranges in parentheses); batched samples so headless timer granularity
does not skew fast ops. No layout or paint forced; DOM mutation cost only.
Full React feature map + 12-run verification matrix: [`FEATURES.md`](FEATURES.md).

| op (10k rows) | HEM | React 19.3.1 | speedup |
|---|---:|---:|---:|
| mount | 13.7 ms | 23.3 ms | 1.7× (1.7–1.7) |
| bulk +1 all | 0.500 ms | 7.80 ms | **15.3×** (14.8–15.6) |
| single row (idiomatic root state) | 65 ns | 1.60 ms | **24,192×** (23,796–25,728) |
| single row (React best: per-row `useSyncExternalStore`) | 65 ns | 0.678 ms | **10,411×** (5,577–10,752) |
| reverse (keyed) | 2.30 ms | 305.1 ms | **133.2×** (126.8–134.6) |
| shuffle (keyed) | 2.80 ms | 115.2 ms | **40.7×** (40.0–41.6) |

Feature workloads beyond the base table (all DOM-parity verified; details and
complete React API mapping in [`FEATURES.md`](FEATURES.md)):

| feature | workload | HEM | React | speedup |
|---|---|---:|---:|---:|
| `useMemo` derived | tiny component, input → derived | 67 ns | 0.87 µs | 13.0× |
| `useContext` | theme change, 2,000 consumers | 49.2 µs | 0.588 ms | 11.9× |
| props / `className` | toggle class on 5,000 rows | 0.338 ms | 3.50 ms | 10.4× |
| `useLayoutEffect` | sync post-commit on 1,000 rows | 0.114 ms | 0.980 ms | 8.6× |
| keyed add/remove | 2,000 ↔ 2,500 rows (±500) | 0.335 ms | 0.825 ms | 2.5× |
| events / `onClick` | 1 click → counter text | 686 ns | 3.89 µs | 5.6× |

Scaling (same machine, same script; full JSON in `poc/evidence/bench_react_*.json`):

| rows | mount H/R | bulk H/R (ms) | single H/R | reverse H/R (ms) | shuffle H/R (ms) |
|---:|---:|---:|---:|---:|---:|
| 1,000 | 1.2 / 2.7 ms | 0.033 / 0.71 | 0.067 µs / 0.15 ms | 0.23 / 1.4 | 0.24 / 1.0 |
| 5,000 | 6.1 / 11.5 ms | 0.162 / 3.50 | 0.067 µs / 0.72 ms | 1.15 / 41.9 | 1.38 / 21.4 |
| 10,000 | 12.7 / 23.0 ms | 0.517 / 7.60 | 0.074 µs / 1.60 ms | 2.27 / 295 | 2.73 / 110 |

Core only (Blood wasm, no DOM), in Chrome:

- bulk `bump + flush`: **0.51 ns/cell** (10k cells = 5.1 µs of core inside the ~500 µs DOM-bound op)
- single `set + flush` across the JS↔wasm boundary: **10–11 ns**
- LIS on a shuffled 10k list: **31–46 ns/item** (0.31–0.46 ms)
- wasm init (fetch + instantiate + allocate buffers): **0.9–1.3 ms**

Payload (gzip -9):

| file | raw | gzip |
|---|---:|---:|
| `hem.wasm` | 10,865 B | 3,960 B |
| `hem.js` (host runtime) | 3,454 B | 1,329 B |
| **HEM runtime total** | | **~5.2 KB** |
| `react_bundle.js` (React 19.3.1 + ReactDOM + all panels) | 230,522 B | 71,515 B |

Fairness caveats, stated plainly:

- The single-row React gap is huge because idiomatic React state lives at the table
  root: a single row change still reconciles 10k memoized children. A per-row
  `useSyncExternalStore` React variant (only the owning row renders) is still
  ~0.68 ms on the 10k-row tree — measured in the table above. On a tiny component
  React's commit is ~0.9 µs (`useMemo` row), where the gap is 13×.
- Reverse on React is superlinear here (1.4 ms → 42 ms → 295 ms); keyed moves on a
  live 10k table are expensive inside React's commit phase. HEM moves only non-LIS
  nodes via `insertBefore`.
- Offscreen containers, no paint, single-threaded, headless Chrome. Real frame cost
  also includes style/layout/paint (shared by both once DOM is mutated).
- At 1k rows the reorder gap is 4–6×, not 100×. The gap grows with list size.
- "Irrespective of hardware": verified across arm64 native Chrome vs x86_64 Chrome
  under Rosetta 2, 1×/4×/8× CPU throttling, 1k–10k rows, 3 fresh runs, 12 runs
  total — every measured feature stays faster in every run. Not a second physical
  machine or non-Chromium browser; see [`FEATURES.md`](FEATURES.md) for limits.

---

## v2: compiled framework — JSX compiler + reactive graph + scheduler

`poc/compiler/compile.mjs` (Babel AST pass) compiles JSX into direct DOM-building
calls with fine-grained bindings. Components run **once**; dynamic children and DOM
attributes become reactive thunks; `<For>` diffs keys through Blood `hem_lis_seq`;
`<Show>` builds children lazily and toggles anchors; `<Ctx.Provider>` defers children
into a context thunk.

```jsx
// source            compiled
<span>{count()}</span>
//  -> h("span", null, () => count())
<tr class={active() ? "on" : ""}>
//  -> h("tr", { class: () => active() ? "on" : "" })
<For each={visible()}>{(t) => <Row item={t} />}</For>
//  -> h(For, { each: () => visible() }, t => h(Row, { item: t }))
```

Runtime (`poc/web/hem_reactive.js`, `hem_dom.js`, `hem_jsx` via compiler):

- **Reactive graph**: `signal`, `computed`, `effect`, push-pull invalidation,
  dependency-version checks (computed that ends with the same value skips downstream
  effects), ownership scopes with disposal, binding-id pooling.
- **DOM bindings through Blood**: updates mark binding ids with `hem_mark`; a
  coalesced `hem_flush` drains dirty ids and writes text/attrs/classes directly.
  Initial values are written during construction; steady-state updates cross the
  bitmap. Controlled text/checkbox inputs work via reactive `value`/`checked` +
  native events.
- **Scheduler**: synchronous `batch()` coalescing, automatic per-event batching,
  `flushSync()`, microtask `startTransition()` / `deferred()` (yield-once; no
  priority lanes or interruptible rendering). Effect queue drains once per batch,
  then bindings flush once.
- **Built-ins**: `For` (keyed LIS, add/remove/move, owner disposal), `Show` (lazy
  children, single anchor), `createContext` / `useContext` / `<Ctx.Provider>`
  (reactive when the context value is a signal/getter), `Fragment`.

### Compiled TodoMVC vs React 19.3.1 TodoMVC

Both apps use the same DOM structure and classes; 15 scripted DOM interactions
(add, toggle, toggle-all, dblclick edit, commit, Escape cancel, filters, clear,
delete, add-from-empty) produce **identical semantic DOM snapshots** (`poc/test_todo.mjs`,
`poc/evidence/todo/parity.txt`). One app per page load; median of 3 runs.
HEM bundles to 13.6 KB raw / 5.38 KB gz (+ 4.58 KB gz wasm); React TodoMVC is
227 KB raw / 71.0 KB gz.

| TodoMVC op | n=3 HEM | n=3 React | speedup | n=1000 HEM | n=1000 React | speedup |
|---|---:|---:|---:|---:|---:|---:|
| mount | 0.10 ms | 0.10 ms | 1.00× | 3.50 ms | 3.40 ms | 0.97× |
| add todo | 35 µs | 105 µs | **3.00×** | 160 µs | 480 µs | **3.00×** |
| toggle one | 10 µs | 66 µs | **6.60×** | 30 µs | 240 µs | **8.00×** |
| toggle all | 105 µs | 345 µs | **3.29×** | 520 µs | 1.54 ms | **2.96×** |
| filter switch | 46 µs | 298 µs | **6.48×** | 210 µs | 1.41 ms | **6.71×** |
| edit commit | 170 µs | 300 µs | **1.76×** | 560 µs | 1.04 ms | **1.86×** |

Optimizations applied after profiling: root-level event delegation (one document
listener per event type), `For` detached-row cache (filtered rows stay alive and are
reattached instead of destroyed/recreated), static-expression hoisting in the
compiler (expressions with no call like `item.id`/`item.name` are evaluated once,
not bound), lazy owner arrays + first-run dep-map reuse in the reactive graph,
`todo.html` view kept CSS-hidden while editing instead of unmounted, and one shared
edit `<input>` appended into the editing row's `<li>` (removes the per-row edit
`Show` effect/fragment/comment; only one row can be edited at a time).

At 4× CPU throttle, n=1000: mount 1.07×, add 4.21×, toggle one 7.81×, toggle all
2.89×, filter 6.66×, edit 1.75×. Mount is parity; state edits win 1.8–8.2×.

Tried Solid-style static template extraction (HTML string + cloneNode + path slots)
after this; it regressed mount on these dynamic-heavy rows (grid 5.2 vs 4.0 ms) and
was reverted. Rows are too small/dynamic for cloneNode to beat direct `h()`;
template hoisting would need larger static skeletons.

### Compiled data-grid vs React 19.3.1 (2,000 rows)

Same DOM/buttons; HEM signals per row, `computed` total, `<For>` over a list signal
with LIS reorder; React memo rows + immutable updates. 3-run medians, `totalOk` true;
at 4× CPU throttle speedups were 2.81× / 6.29× / 9.83× / 5.29×.

| op | HEM | React | speedup |
|---|---:|---:|---:|
| mount | 4.00 ms | 4.10 ms | 1.02× |
| bulk +1 all | 0.60 ms | 1.50 ms | **2.50×** |
| single row | 40 µs | 250 µs | **6.25×** |
| reverse | 0.70 ms | 6.35 ms | **9.07×** |
| shuffle | 0.80 ms | 4.10 ms | **5.13×** |

HEM grid bundle: 11.2 KB raw / 4.54 KB gz (+ wasm) vs React 225 KB / 70.4 KB gz.

**New in this pass:** compiled `Portal` (children rendered into another DOM node,
owner-disposal cleanup) and controlled `<select>` / `<textarea>` / radio inputs
(plus existing text/checkbox) — verified in `poc/test_extras.mjs`: portal mount,
reactive update, unmount cleanup; form initial values, input/change/radio events,
and programmatic signal→select value update. `h()` now appends children before
applying props so `<select value>` binds after its `<option>` children exist.

### v2 limits

- Compiler emits `h()` runtime calls; no static HTML template extraction/Solid-style
  clone optimization yet. No-call expressions are hoisted; mount is now parity
  (TodoMVC n=1000 1.00×, grid 0.98×) while updates/reorders remain faster.
- No Suspense/lazy/`use()`, SSR/hydration, RSC/Server Functions, form actions,
  `useOptimistic`/`useActionState`, class components, error-boundary UI, React
  Compiler, DevTools. `startTransition`/`deferred` are microtask-yield approximations,
  not priority lanes. See [`FEATURES.md`](FEATURES.md).

---

## Layout

```
blood-ui/
├── README.md, FEATURES.md          # architecture + full React feature map/verification
├── bin/wasm-ld                      # zig 0.17.1 `wasm-ld` wrapper (LLD 22.1.8)
├── vendor/blood/                    # Blood 0.0.25 macos-arm64 (verified sha256)
└── poc/
    ├── blood-core/
    │   ├── hem.blood                # kernels + native bench + 5 Blood tests
    │   ├── package.blood            # name "hem", ffi symbols ["hem_*"]
    │   ├── hem.wasm                 # built wasm32-unknown-unknown cdylib
    │   ├── hem_native               # native arm64 binary (benchmark driver)
    │   └── test_core.mjs            # assert-based wasm ABI/semantics check
    ├── compiler/
    │   ├── compile.mjs              # JSX -> h() + reactive thunks compiler
    │   ├── package.json, bun.lock
    ├── web/
    │   ├── index.html, features.html, todo.html, todo_bench.html, grid_bench.html
    │   ├── hem.js                   # host runtime over hem.wasm (cells, LIS, mark)
    │   ├── hem_reactive.js          # signal/computed/effect/batch/owners/transition
    │   ├── hem_dom.js               # h(), Show, For, context, bindings via Blood
    │   ├── todo_app.jsx -> todo_app.gen.js   # compiled HEM TodoMVC
    │   ├── react_todo.jsx, todo_hem_entry.js, todo_seq_test.js, todo_bench.js
    │   ├── grid_app.jsx -> grid_app.gen.js   # compiled data-grid app
    │   ├── react_grid.jsx, grid_hem_entry.js, grid_bench.js
    │   ├── ctx_test.jsx -> ctx_test.gen.js   # compiled Provider/useContext check
    │   ├── hem_panel.js, react_panel.jsx, react_bundle.js
    │   ├── derive.js, features_hem.js, features.js, bench.js, app.js
    │   ├── *_bundle.js, hem.wasm, package.json, bun.lock
    ├── bench_node.mjs               # Node: Blood wasm core vs hand-written JS
    ├── run_chrome.mjs               # CDP driver: run ?bench=1 (base suite)
    ├── run_features_chrome.mjs      # CDP driver: run feature suite
    ├── run_todo_bench.mjs           # CDP: TodoMVC interaction bench
    ├── run_grid_bench.mjs           # CDP: compiled grid bench
    ├── test_demo.mjs, test_todo.mjs, test_reactive.mjs
    └── evidence/
        ├── verify/*.json            # 12-run matrix (arm64/x86, throttle, sizes)
        ├── todo/*.json, todo/parity.txt   # compiled TodoMVC vs React
        ├── grid/*.json              # compiled data-grid vs React
        ├── bench_react_*.json, demo_check.json
        ├── native_bench.txt, bench_node.txt
        ├── asm_hem_flush.txt, asm_hem_set.txt, asm_hem_lis.txt, asm_internal_bump.txt
        ├── static_profile.txt, hem.wat
        └── screenshot_demo*.png, screenshot_bench*.png
```

---

## How it works

Three kernels in `poc/blood-core/hem.blood`, all operating on caller-allocated
buffers in wasm linear memory (no allocation on the hot path):

1. **Cells** — `values: [f64]`, one 8-byte slot per signal; `dirty: [u32]` with one
   bit per signal; `range: [u32; 2]` holds `[lo_word, hi_word)` touched since last
   flush. In this POC each cell maps 1:1 to one bound DOM text node.
   - `hem_set(values, dirty, range, sig, v)`: compare, store, set bit, widen range.
     Equal value is a no-op.
   - `hem_bump(values, dirty, range, base, count, delta)`: add delta to a contiguous
     run, then OR precomputed masks into each touched dirty word. Bitmap work is
     `ceil(count/32)` word ops instead of `count` bit ops.
   - `hem_broadcast(values, dirty, range, src, dst_base, count)`: copy one source
     value into a contiguous run of bound cells and mark the range dirty
     (multi-subscriber / context fan-out in one call).
   - `hem_mark(dirty, range, id)`: mark one binding id dirty without a value (the v2
     runtime keeps arbitrary text/attr values in JS and uses Blood for the bitmap);
     `hem_lis_seq(seq, tails, parent, keep)` runs the same LIS over old-position
     sequences so `<For>` supports arbitrary key types.
2. **Flush** — `hem_flush(dirty, range, out)` walks only words in `[lo, hi)`.
   Nonzero word: clear it, then emit each set bit low-to-high using
   `w.trailing_zeros()` and `w &= w - 1`; return count. JS loops `out[0..n)` and
   writes `textNode.data = '' + values[id]`. No diff, no VDOM, no allocation.
3. **Keyed reorder** — `hem_lis(old_keys, new_keys, ...)` maps dense i32 keys to old
   positions, runs patience-sorting LIS (`tails` + parent links), sets
   `keep[j] = 1` for new positions that stay put. JS walks the new order backwards
   and calls `insertBefore` only where `keep[j] == 0` (Vue/Solid-style minimal
   moves). `commitOrder` swaps the old/new key buffers, zero copy.

Memory layout for 10,000 cells (128-byte cache lines as reported by `hw.cachelinesize`):

| buffer | bytes | cache lines | notes |
|---|---:|---:|---|
| `values` f64×10,000 | 80,000 | 625 | sequential in `bump` |
| `dirty` u32×313 | 1,252 | 10 | 1 bit/cell; 1 word = 32 cells |
| `out` u32×10,000 | 40,000 | 313 | only `n_dirty` entries read |
| key scratch (7 arrays) | ~240,000 | — | touched only on reorder |

A single-cell update touches 1 value line + 1 dirty line; `bump` over 10k touches
~948 lines (121 KB) which overflows the reported 64 KiB L1D and streams from L2.
`set` coalesces repeated writes to the same cell via the dirty bit (last value wins;
multi-set same cell = 1 DOM write at flush).

---

## Hardware + assembly notes

Host facts (`sysctl`): Apple M5, 4 performance + 6 efficiency cores, 16 GB,
`hw.cachelinesize = 128`, `hw.l1dcachesize = 65536`, `hw.l2cachesize = 6291456`
(as reported by macOS for this machine). Tools: Blood 0.0.25 (`blood profile --asm`
uses llvm-objdump on the produced Mach-O), `BLOOD_CPU=native`, Node 22.23.2,
Chrome 159.0.8154.113.

### Native Blood microbenchmark (`poc/evidence/native_bench.txt`)

| test | size | result |
|---|---|---:|
| sparse set+flush, random cell | 1,024 cells (8 KB values) | 4.9 ns/iter |
| | 65,536 (512 KB) | 4.7 ns/iter |
| | 1,048,576 (8 MB > 6 MB L2) | 6.1 ns/iter |
| | 16,777,216 (128 MB) | **21.5 ns/iter** (DRAM/L3 miss dominates) |
| dense bump+flush | 1k / 16k / 64k / 1M | 0.79 / 0.70 / 0.64 / 0.64 ns/cell |
| LIS reverse | 1k / 10k / 100k / 1M | 4.3 / 3.7 / 4.4 / 3.8 ns/item |
| LIS shuffle | 1k / 10k / 100k | 16.8 / 22.2 / 27.6 ns/item |

The 4.7 ns → 21.5 ns step between 1M and 16M cells is the cache boundary: 128 MB of
values cannot fit L2, so each random `values[sig]` load pays a miss. Dirty bitmap
scan stays O(touched words) regardless of N because of `[lo, hi)`.

### ARM64 inner loop of `hem_flush` (`evidence/asm_hem_flush.txt`)

Registers: `x24` = dirty ptr, `x9` = word index `i`, `w12` = `dirty[i]`, `x23` = out
ptr, `x25` = count `n`, `x19` = out length.

```asm
29d8:  ldr   w12, [x24, x9, lsl #2]   ; dirty[i]
29dc:  cbz   w12, skip                ; skip empty word
29e0:  str   wzr, [x24, x9, lsl #2]   ; clear touched word
...
29e4:  cmp   x19, x25                 ; bounds check (out[n])
29e8:  csel  x8, x19, x25, hi
29ec:  b.ls  trap_bounds
2a00:  rbit  w17, w12                 ; tz = ctz(w): reverse bits...
2a04:  clz   w17, w17                 ; ...then count leading zeros
2a08:  orr   w17, w17, w13            ; id = (i << 5) | tz
2a0c:  str   w17, [x16]               ; out[n] = id
2a14:  sub   w17, w12, #0x1
2a18:  ands  w12, w17, w12            ; w &= w - 1; flags set
2a1c:  b.eq  next_word
```

ARM64 has no `tzcnt`; `rbit`+`clz` is the two-instruction lowering (x86 would be a
single `tzcnt`/`bsf`). Each dirty bit costs ~10 instructions plus two bounds
branches. The `cmp/csel/b.ls` before the store and the `cmp x9, x1; b.eq` at the top
are Blood's checked-slice bounds checks — visible, predictable, not free.
`w &= w - 1` clears the lowest set bit in two instructions (`sub` + `ands`).

### `hem.bump` — scalar values loop, NEON bitmap loop (`evidence/asm_internal_bump.txt`)

```asm
 24:  ldr   d1, [x0, x8, lsl #3]   ; values[idx]
 28:  fadd  d1, d0, d1             ; + delta
 2c:  str   d1, [x0, x8, lsl #3]
 ...
 d4:  dup.2d v0, x8                ; LLVM auto-vectorizes the dirty-word range OR
 ec:  ldr   q2, [x13]              ; 128-bit NEON load
 f0:  add.2d v2, v3, v2
 ...
```

The values loop is scalar f64 with per-iteration overflow check (`adds/b.hs`) and
slice bounds check (`cmp/b.ls`) — hence 0.64 ns/cell. The dirty-word mask loop got
auto-vectorized to 128-bit NEON (`ldr q`, `dup.2d`, `add.2d`, `cmeq.2d`, `uzp1.4s`).
Bump could go faster with unchecked raw pointers + vectorized f64 add, but the core
is already ~0.5 ns/cell in wasm and the browser bulk op is DOM-bound.

### Export prologue cost (the `@export` slice tax)

Blood validates every mutable slice passed across `@export`: pointer+length overflow,
null+non-zero length, and disjointness between slices. In `evidence/hem.wat`,
`hem_set` is ~295 lines of WAT (one instruction per line) mostly prologue before the
10-instruction body; `hem_flush` is ~406 lines; `hem_bump` ~792; `hem_broadcast`
~803; `hem_lis` ~1,456. `blood profile --static` reports `hem.lis` 1,216 B machine
code, 13 trap sites. This is safe Rust-like FFI checking and it shows up on tiny
calls:

Node 22 microbenchmark, Blood wasm core vs hand-written JS on flat typed arrays doing
the same work (`evidence/bench_node.txt`):

| test | wasm | JS | winner |
|---|---:|---:|---|
| sparse set+flush, 1,024 | 12.9 ns | 4.2 ns | JS (2 export prologues dominate) |
| sparse set+flush, 1,048,576 | 15.3 ns | 9.3 ns | JS |
| dense bump+flush, 65,536 | **0.55 ns/cell** | 1.26 ns/cell | wasm **2.3×** |
| dense bump+flush, 1,048,576 | **0.56 ns/cell** | 1.14 ns/cell | wasm **2.0×** |
| LIS reverse, 10,000 | **2.86 ns/item** | 4.49 ns/item | wasm 1.6× |
| LIS shuffle, 10,000 | 30.6 ns/item | 15.9 ns/item | JS (checked slices vs JIT) |

Wasm does not automatically beat V8 on tiny calls; it wins on tight bulk loops and
gives compact, GC-free, fixed-layout memory. The 17–128× browser wins come mostly
from the architecture: no VDOM, no re-render, bitmap coalescing, LIS moves.

### WASM notes

- `hem.wasm` exports `memory`, `hem_set`, `hem_bump`, `hem_flush`, `hem_lis` plus
  `blood_alloc`/`blood_free`/`__wasm_call_ctors`. No imports. SIMD128 is enabled by
  default in Blood wasm builds; `i32.ctz` in `hem.wat` lowers to `rbit+clz` natively.
- JS reads `values` through a `Float64Array` view of wasm memory — zero-copy signal
  reads; only writes that change state cross the boundary.
- `blood_alloc` grows/initialises once at mount; JS views are created after all
  allocations so no stale-view bug during the hot path.

---

## Blood 0.0.25 experience

- Verified release tarball SHA-256 against `SHA256SUMS.txt`; installed under
  `vendor/blood/` instead of running the installer. `blood` binary is 45.8 MB and
  works standalone with its shipped `std-store`.
- `blood new` gives a flat package (`package.blood` + `.blood` at package root).
- Wasm cdylib build needed `ffi: Ffi { symbols: ["hem_*"] }` in `package.blood` and
  a `wasm-ld` on PATH / `BLOOD_WASM_LD`. There is no `wasm-ld` on this machine and
  the Rust toolchain is broken (missing `libLLVM.dylib`), so `bin/wasm-ld` wraps the
  linker bundled in the `ziglang` PyPI wheel (`zig wasm-ld`, LLD 22.1.8).
- Build commands: `blood build hem --release --target wasm32-unknown-unknown --emit
  cdylib -o hem.wasm`; native: `BLOOD_CPU=native blood build hem.main --release
  --opt 3 -o hem_native`.
- `blood test` ran 5 tests. `blood profile hem.main --release --asm --fn hem_flush`
  produced source-interleaved assembly; `--static` produced the trap/size census.
  `--mca` needs llvm-mca which was not installed.
- Language notes: `let` is mutable by default; `.trailing_zeros()` maps to an
  intrinsic; `mut [T]` borrows need `mut` repeated at call sites; `Vec.filled<T>`
  avoids uninitialised reads; `@export` functions are checked wrappers around
  internal functions (bump wrapper calls `hem.bump`).
- Pre-alpha caveats: single-threaded wasm runtime (`Tasks.width() == 1`), slice
  validation prologue overhead, no `blood install` needed here. Worked well enough
  to write, test, disassemble and benchmark the whole core in one sitting.

---

## Run it

Prebuilt `poc/web/hem.wasm`, `poc/blood-core/hem.wasm`, and `poc/web/react_bundle.js`
are committed, so the demo runs without the Blood compiler. Rebuilding needs
Blood 0.0.25 and a `wasm-ld`:

```sh
# fresh clone setup for rebuilds (not needed for the demo):
# 1. Blood 0.0.25 macos-arm64 tarball (sha256 d480f13c805a11a829297fd5dcc9cb0cef71fbcbbacae87725dd3edaabdbe566)
#    extract its `blood` binary + std-store into vendor/blood/
#    https://github.com/anomalyco/blood/releases/tag/v0.0.25
# 2. wasm-ld via zig's bundled LLD:
python3 -m venv .venv && .venv/bin/pip install ziglang
#    (or `brew install lld` / set BLOOD_ZIG to a zig binary for bin/wasm-ld)
```

```sh
# static server
cd ~/blood-ui/poc/web && python3 -m http.server 8765
# open http://127.0.0.1:8765/index.html
# auto-benchmark: http://127.0.0.1:8765/index.html?bench=1&n=10000
# feature map suite: http://127.0.0.1:8765/features.html?run=1&n=10000
```

Headless Chrome + CDP scripts (used to produce `poc/evidence/`):

```sh
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new \
  --remote-debugging-port=9340 --user-data-dir=/tmp/hem-chrome-profile \
  --no-first-run --no-default-browser-check --disable-gpu about:blank &
cd ~/blood-ui/poc
node test_demo.mjs evidence/screenshot_demo.png     # counter, demo buttons, HEM/React DOM parity
node run_chrome.mjs evidence/screenshot_bench.png > evidence/bench_react.json
node run_features_chrome.mjs > evidence/features_10000.json   # feature-map suite
CPU_THROTTLE=4 CDP_PORT=9340 node run_features_chrome.mjs      # verification variant
node bench_node.mjs                                  # wasm core vs JS core

# x86_64 codegen check: Chrome universal slice under Rosetta 2 on CDP 9341
arch -x86_64 "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --no-sandbox --disable-gpu --remote-debugging-port=9341 \
  --user-data-dir=/tmp/hem-chrome-profile-x86b about:blank &
CDP_PORT=9341 node run_features_chrome.mjs
```

Rebuild Blood core:

```sh
cd ~/blood-ui
export PATH="$PWD/vendor/blood:$PWD/bin:$PATH"
export BLOOD_WASM_LD="$PWD/bin/wasm-ld"
cd poc/blood-core
blood test
blood build hem --release --target wasm32-unknown-unknown --emit cdylib -o hem.wasm
cp hem.wasm ../web/hem.wasm
BLOOD_CPU=native blood build hem.main --release --opt 3 -o hem_native
./hem_native                      # native numbers (cache curve)
node test_core.mjs                # wasm ABI assert check
```

Rebuild React baseline and compiled HEM apps:

```sh
cd ~/blood-ui/poc/web
bun install
bun build react_panel.jsx --minify --format=iife \
  --define 'process.env.NODE_ENV="production"' --outfile=react_bundle.js
bun build react_todo.jsx --minify --format=iife \
  --define 'process.env.NODE_ENV="production"' --outfile=todo_react_bundle.js
bun build react_grid.jsx --minify --format=iife \
  --define 'process.env.NODE_ENV="production"' --outfile=grid_react_bundle.js
cd ../compiler && bun install
node compile.mjs ../web/todo_app.jsx ../web/todo_app.gen.js
node compile.mjs ../web/grid_app.jsx ../web/grid_app.gen.js
node compile.mjs ../web/ctx_test.jsx ../web/ctx_test.gen.js
cd ../web
bun build todo_hem_entry.js --minify --format=iife --outfile todo_hem_bundle.js
bun build grid_hem_entry.js --minify --format=iife --outfile grid_hem_bundle.js
bun build ctx_entry.js --minify --format=iife --outfile ctx_hem_bundle.js
```

---

## What is deliberately not here / next

Full API-by-API status is in [`FEATURES.md`](FEATURES.md). Headline gaps:

- **Cell = binding.** Each cell maps 1:1 to one DOM text node; fan-out is an
  explicit contiguous `hem_broadcast`. A general dependency graph (one signal → many
  arbitrary bindings, computed → computed, automatic effects) is not written.
- **Dense i32 keys.** Dynamic add/remove and reorder are wired through
  `hem_lis`; arbitrary key types and insert-in-middle key hashing are not.
- **Caller-driven synchronous flush.** Repeated writes coalesce in the dirty bitmap;
  no microtask batching, priority lanes, transitions, or `requestAnimationFrame`.
- **No Suspense/lazy/use(), SSR, hydration, RSC, controlled forms, class components,
  React Compiler, DevTools.** These are listed as ✗ in `FEATURES.md`; no speedup is
  claimed for them.
- **Checked slices.** Removing bounds checks (raw `MutPtr` exports, or a single state
  struct pointer) and specializing same-key LIS as a permutation pass are the
  obvious core wins left on the table (~2–10 ns/item on LIS, ~5 ns on sparse set).
- **Compiler exists but emits runtime DOM calls.** `poc/compiler/compile.mjs` does
  JSX -> `h()` + reactive thunks, lazy `<Show>`, keyed `<For>` via Blood LIS. No
  Solid-style static template extraction/cloning yet; that is why compiled mount is
  ~0.7× React on large lists while updates are 2.7–9.9× faster. Also no JSX spread
  children, class components, Suspense/SSR/RSC/forms-actions.
- **No layout/paint measurement.** Browser numbers are DOM mutation time only.
- **Hardware verification scope.** 12 runs cover arm64 vs x86_64 Rosetta, 4×/8× CPU
  throttling and 1k–10k rows, all faster; no second physical machine or non-Chromium
  browser was available.

## Sources (Blood)

- [anomalyco/blood — compiler, std, examples](https://github.com/anomalyco/blood)
- [Blood cheatsheet (devhints, Dec 2026)](https://devhints.io/blood)
- [orhun/awesome-blood](https://github.com/orhun/awesome-blood)
- [Blood v0.0.25 release](https://github.com/anomalyco/blood/releases/tag/v0.0.25)
- [Blood opens pre-alpha (App Developer Magazine)](https://appdevelopermagazine.com/blood-programming-language-opens-pre-alpha/)
