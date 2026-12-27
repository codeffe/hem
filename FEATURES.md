# React 19.3.1 feature map → HEM

What HEM implements, what is measured, and what it does **not** do yet. No speedup
is claimed for anything marked ✗ or ◐. Measured numbers: Apple M5, macOS 27.3,
headless Chrome 159.0.8154.113, React 19.3.1 production build, 10,000-row base
suite, 3 fresh-run medians (ranges in parentheses). Raw data:
`poc/evidence/verify/*.json`.

Legend: ✅ mapped + measured · ◐ mapped, no separate timing (same primitive path or
zero runtime) · ◑ partial/sync-only · ✗ not in POC.

> **v2 update (see bottom):** JSX compiler, reactive graph (signal/computed/effect/
> owners), `<For>`/`<Show>`/context, controlled text/checkbox inputs and microtask
> `startTransition`/`deferred` now exist and were ported to TodoMVC + a compiled
> data-grid. Rows below are updated; compiled-app numbers are in "v2 compiled
> framework" at the end.

## Measured feature speedups (arm64 native, 10k base rows)

| React feature | HEM mechanism | workload | HEM | React 19.3.1 | speedup |
|---|---|---|---:|---:|---:|
| Function components + mount | `<template>` clone + flat cells | mount 10,000 rows | 13.7 ms | 23.3 ms | **1.7×** (1.7–1.7) |
| `useState` / `useReducer` bulk | `hem_bump` + dirty bitmap + `flush` | +1 on all 10,000 rows | 0.500 ms | 7.80 ms | **15.3×** (14.8–15.6) |
| `useState` single (idiomatic) | `hem_set` + 1 dirty bit + `flush` | 1 of 10,000 rows | 65 ns | 1.60 ms | **24,192×** (23,796–25,728) |
| `useState` single (React best: per-row `useSyncExternalStore`) | same | 1 of 10,000 rows, only owning row re-renders | 65 ns | 0.678 ms | **10,411×** (5,577–10,752) |
| Keyed list reverse | LIS keep bits + minimal `insertBefore` | 10,000 keys reversed | 2.30 ms | 305.1 ms | **133.2×** (126.8–134.6) |
| Keyed list shuffle | LIS + minimal moves | 10,000 keys shuffled | 2.80 ms | 115.2 ms | **40.7×** (40.0–41.6) |
| Keyed add/remove | dynamic `hem_lis` + create/insert/remove | 2,000 ↔ 2,500 rows (±500) | 0.335 ms | 0.825 ms | **2.5×** (2.4–2.9) |
| `useMemo` derived state | source cell + derived cell, no hook re-render | input → derived output, tiny component | 67 ns | 0.87 µs | **13.0×** (12.9–13.2) |
| `useContext` fan-out | `hem_broadcast` → 2,000 cells + bitmap flush | theme change, 2,000 consumers | 49.2 µs | 0.588 ms | **11.9×** (11.6–12.0) |
| `memo` props / `className` | direct `row.className = …` after flush | toggle class on 5,000 rows | 0.338 ms | 3.50 ms | **10.4×** (10.3–10.5) |
| `useLayoutEffect` sync post-commit | post-flush callback loop | toggle attribute on 1,000 rows | 0.114 ms | 0.980 ms | **8.6×** (8.5–8.7) |
| Events / `onClick` | native `addEventListener` + set/flush | 1 click → counter text | 686 ns | 3.89 µs | **5.6×** (5.5–6.3) |

Notes that keep the table honest:

- The two `useState` single-row numbers depend on React's tree size. On a 10k-row
  table, idiomatic root state re-renders the table's memoized children list
  (~1.6 ms); even the per-row `useSyncExternalStore` variant still spends ~0.68 ms
  in React's update/commit path (only one `StoreRow` renders, so the cost scales
  with the mounted fiber tree, not with the component being updated). On a tiny
  component React's commit is ~0.9 µs — see the `useMemo` row, where the gap drops
  to 13×.
- `onClick` React handler uses `flushSync` so its commit lands inside the click;
  plain `setState` in a programmatic `.click()` commits at the microtask instead.
- Keyed add/remove is the smallest win (2.5×): both sides must create/remove 500
  DOM nodes plus reconcile keys. HEM still does LIS + minimal moves, but template
  clone + `insertBefore`/`remove` dominate.
- All measured rows also pass DOM-parity checks: both panels are compared
  element-by-element after a deterministic operation sequence (`verify: true` in
  every run).

## Full React 19.3.1 surface → HEM status

### Rendering / components

| React feature | HEM status | Notes |
|---|---|---|
| JSX / `createElement` / `cloneElement` / `Children` | ✅/◑ | `poc/compiler/compile.mjs` compiles JSX subset -> `h()` + reactive thunks; no `cloneElement`/`Children` API; no spread children |
| Function components, props, children | ✅/◐ | Compiled components run once; props become cells/attrs/thunks; hand-wired mount 1.7×, compiled app mount 0.69–0.76× on large lists |
| Fragments / conditional rendering | ◐ | No VDOM; template fragments/conditional DOM branches; no separate timing |
| Class components / lifecycles | ✗ | Functions + setup/teardown only |
| `memo` / `PureComponent` | ◐ | Unnecessary with direct bindings; React baselines use `memo` rows; bulk/attr measured |
| Portals | ✅ | Compiled `<Portal target={el|selector}>` renders into another DOM node, owner-disposal cleanup; verified in `extras_test.jsx` / `test_extras.mjs` |
| Error boundaries | ◑ | `try/catch` around mount/flush possible; no boundary fallback API |
| `StrictMode` | ✗ | Dev-only React behavior |
| `Suspense`, `lazy`, `use()` | ✗ | No async boundary/suspension machinery |
| `<Activity>` / offscreen | ✗ | Not implemented |
| RSC / Server Functions / Flight | ✗ | Not implemented |
| SSR (`renderToString`, streaming, prerender) / hydration | ✗ | Not implemented |
| Document metadata / asset preload / stylesheet precedence | ✗ | Static HTML only |

### State & hooks

| React feature | HEM status | Notes |
|---|---|---|
| `useState` | ✅ | Flat f64 cells; single/bulk measured |
| `useReducer` | ◐ | Same cell write path + JS reducer function; same speed class as `useState` |
| `useMemo` | ✅ | Computed node; JS-computed derived cell measured 13× on tiny component |
| `useCallback` | ◐ | Setup runs once; stable functions by construction, no hook slot array |
| `useRef`, ref-as-prop, `forwardRef`, `useImperativeHandle` | ◐ | Direct DOM refs / closure variables; ref callback supported; no hook slot array |
| `useContext` / `Context.Provider` / `<Context>` | ✅ | Compiled `<Ctx.Provider>` + `useContext` (reactive signal value verified in `ctx_test.jsx`); hand fan-out 11.9× on 2k consumers |
| `useEffect` | ◑ | Reactive `effect()` with cleanup + owner disposal; no separate passive-effect phase |
| `useLayoutEffect` | ✅ | Synchronous post-flush reactive effect; measured 8.6× on 1k rows |
| `useInsertionEffect` | ✗ | Not implemented |
| `useId` | ◐ | Static ids, no hydration matching needed yet |
| `useSyncExternalStore` | ◐ | HEM already is an external store; React's external-store path used as best-case baseline (10,411× slower for 1 of 10k cells) |
| `useTransition`, `startTransition`, `useDeferredValue` | ◑ | `startTransition`/`deferred` microtask yield (batch once, one microtask lag); no priority lanes, cancellation or interruptible render |
| `useActionState`, `useOptimistic`, `useFormStatus`, form Actions | ✗ | Not implemented |
| `useDebugValue`, `useEffectEvent`, `cacheSignal` | ✗ | Not implemented |

### DOM, events, lists

| React feature | HEM status | Notes |
|---|---|---|
| Keyed list reorder | ✅ | Hand POC LIS 133×/40.7×; compiled `<For>` grid reverse 9.14×/shuffle 5.19×; TodoMVC filter switch 6.33–6.86× via detached-row cache |
| Keyed list add/remove | ✅ | Dynamic LIS + create/insert/remove; hand POC 2.5×; compiled TodoMVC add todo 2.86–3.12× |
| Synthetic event system (`onClick`, `onChange`, …) | ◑ | Native listeners + automatic per-event batching; click 5.6×; TodoMVC toggle 5.7–7.1×, toggle-all 2.8–3.1× |
| Controlled inputs / forms / select / textarea | ✅/◑ | Controlled text `<input>`, checkbox, `<select>`, `<textarea>`, radio via reactive `value`/`checked` + native events (TodoMVC + `extras_test.jsx`); `<form action>`/server actions not implemented |
| `className`, `style`, attributes, ARIA, `data-*` | ◐ | Direct DOM writes; `className` bulk measured 10.4×; style/ARIA share the path |
| SVG | ◐ | Same DOM binding path; not benchmarked |
| `dangerouslySetInnerHTML` | ✗ | Not implemented |
| Portals / refs / focus & selection management | ✅/◐ | `Portal` compiled + tested; refs are direct DOM callbacks; no React-style selection abstraction |
| `flushSync` / automatic batching | ◐ | Caller-driven synchronous flush; repeated writes coalesce via dirty bits (same cell = 1 DOM write); no microtask/raf batching |
| Unkeyed lists | — | HEM requires dense i32 keys; unkeyed React not compared |

### Ecosystem / tooling

| React feature | HEM status | Notes |
|---|---|---|
| React Compiler | ✗ | No compiler; bindings are explicit |
| DevTools / Profiler / Performance Tracks | ✗ | Evidence via Blood `profile --asm` + CDP timing instead |
| `act()` / React Testing Library | ✗ | Blood tests + `test_core.mjs` + CDP `test_demo.mjs` used |
| React Native / R3F / other renderers | ✗ | Browser DOM only |
| Server Actions / RSC / hydration | ✗ | Not implemented |

## Is the speedup real across hardware? Verification matrix

12 runs, each with full DOM parity checks. All 12 runs: **every verify flag true,
every measured feature speedup > 1**. Raw JSON: `poc/evidence/verify/`.

| run group | environment |
|---|---|
| `arm64-t1-n10000-r1..3` | Apple M5, Chrome 159 arm64 native, CPU throttle 1×, 3 fresh runs |
| `arm64-t4-n10000-r1..2` | same, CDP CPU throttle 4× |
| `arm64-t8-n10000-r1` | same, CDP CPU throttle 8× |
| `arm64-t1-n5000-r1`, `arm64-t1-n1000-r1` | same, base rows 5,000 / 1,000 |
| `x86-t1-n10000-r1..2`, `x86-t1-n5000-r1`, `x86-t4-n10000-r1` | same Mac, Chrome x86_64 slice under Rosetta 2 (`arch -x86_64`) — x64 V8/Wasm codegen path |

Arm64 native, speedup medians under CPU throttling (10k rows):

| feature | 1× | 4× | 8× |
|---|---:|---:|---:|
| mount | 1.7× | 1.7× | 1.7× |
| useState bulk | 15.3× | 15.4× | 15.7× |
| useState single (store best-case) | 10,411× | 5,744× | 5,177× |
| keyed reverse | 133.2× | 123.9× | 122.4× |
| keyed shuffle | 40.7× | 36.4× | 34.9× |
| useMemo derived | 13.0× | 15.2× | 14.9× |
| useContext 2k | 11.9× | 12.7× | 13.0× |
| className 5k | 10.4× | 10.8× | 10.2× |
| keyed add/remove 500 | 2.5× | 3.4× | 3.4× |
| useLayoutEffect 1k | 8.6× | 8.7× | 8.9× |
| click | 5.6× | 6.1× | 6.9× |

x86_64 Rosetta (t1, 10k, 2-run medians) and minimum over all 12 runs:

| feature | x86_64 Rosetta | min over all 12 runs (where) |
|---|---:|---:|
| mount | 7.3× | 1.66× (arm64 t4) |
| useState bulk | 17.0× | 8.50× (x86 t4) |
| useState single (idiom) | 829× | 783× (x86 t1) |
| useState single (store) | 6,192× | 12.8× (x86 t4) |
| keyed reverse | 96.1× | 6.03× (arm64 n=1000) |
| keyed shuffle | 37.5× | 3.97× (arm64 n=1000) |
| derived | 47.3× | 8.40× (x86 t1) |
| context 2k | 20.4× | 11.56× (arm64 t1) |
| className 5k | 12.9× | 10.19× (arm64 t8) |
| keyed add/remove 500 | 4.1× | 2.33× (arm64 n=1000) |
| useLayoutEffect 1k | 21.0× | 7.98× (arm64 n=5000) |
| click | 11.4× | 5.45× (arm64 n=1000) |

Size scaling at arm64 t1:

| rows | mount | bulk | single (store) | reverse | shuffle |
|---:|---:|---:|---:|---:|---:|
| 1,000 | 2.2× | 21.4× | 690× | 6.0× | 4.0× |
| 5,000 | 1.8× | 21.4× | 2,871× | 50.4× | 20.1× |
| 10,000 | 1.7× | 15.6× | 10,411× | 133.2× | 41.6× |

What this does and does not prove:

- **Does:** ratios persist under 4×/8× renderer slow-down, across 1k–10k sizes,
  across 3 fresh processes, and in a second codegen path (x86_64 Chrome under
  Rosetta). Direction is architectural (no VDOM, bitmap flush, LIS), not timer
  noise or a single run. All functional checks pass in every run.
- **Does not:** test a second physical machine or a non-Chromium browser. The
  Windows laptop was unreachable (cloudflared tunnel hostname no longer resolves),
  no Firefox is installed, and Safari WebDriver was not enabled. Rosetta 2 is x86
  translation on the same Apple M5 silicon and Google explicitly marks x86 Chrome
  on Arm as unsupported; its absolute timings are quantized/noisy (0.1 ms timer
  ticks), so treat Rosetta numbers as direction checks, not precise magnitudes.
- CPU throttling slows the renderer main thread; it is a proxy for slower CPUs,
  not a different microarchitecture. Absolute HEM-core numbers on native arm64
  (0.51 ns/cell bulk, 10 ns single set+flush, cache-miss curve 4.9→21.5 ns) are
  in `README.md` and `poc/evidence/native_bench.txt`.
- Browser timings cover synchronous DOM mutation only; no layout/paint, offscreen
  containers, single tab, headless Chrome.

## v2 compiled framework results

Compiler + reactive graph + DOM runtime (`poc/compiler/compile.mjs`,
`poc/web/hem_reactive.js`, `poc/web/hem_dom.js`). Compiled apps:
`todo_app.jsx -> todo_app.gen.js` (TodoMVC) and `grid_app.jsx -> grid_app.gen.js`
(data-grid). Tests: `node test_reactive.mjs` (graph/batch/owners/deferred),
`node test_todo.mjs` (15 interaction steps, HEM vs React DOM parity OK),
`ctx_test.jsx` compiled Provider/useContext reactive check (light->dark->light).
Evidence: `poc/evidence/todo/*.json`, `poc/evidence/grid/*.json`.

### Compiled TodoMVC (same DOM, 3-run medians; 1 app per page)

| op | n=3 HEM | n=3 React | speedup | n=1000 HEM | n=1000 React | speedup |
|---|---:|---:|---:|---:|---:|---:|
| mount | 0.10 ms | 0.10 ms | 1.00× | 3.50 ms | 3.40 ms | 0.97× |
| add todo | 35 µs | 105 µs | 3.00× | 160 µs | 480 µs | 3.00× |
| toggle one | 10 µs | 66 µs | 6.60× | 30 µs | 240 µs | 8.00× |
| toggle all | 105 µs | 345 µs | 3.29× | 520 µs | 1.54 ms | 2.96× |
| filter switch | 46 µs | 298 µs | 6.48× | 210 µs | 1.41 ms | 6.71× |
| edit commit | 170 µs | 300 µs | 1.76× | 560 µs | 1.04 ms | 1.86× |

After profiling: event delegation, `For` detached-row cache, compiler static-expression
hoisting, lazy owner arrays, first-run dep-map reuse, view kept CSS-hidden while
editing, one shared edit `<input>` appended into the editing row (removes per-row
edit Show effect/fragment/comment). Mount is parity (0.97–1.00×, 1.07× @4×); state
interactions win 1.8–8.2×. Static template extraction (HTML clone + path slots) was
implemented and measured, regressed mount on these dynamic-heavy rows (grid 5.2 vs
4.0 ms), and was reverted.

### Compiled data-grid (2,000 rows, 3-run medians, totalOk true, 4× throttle in parens)

| op | HEM | React | speedup |
|---|---:|---:|---:|
| mount | 4.00 ms | 4.10 ms | 1.02× |
| bulk +1 all | 0.60 ms | 1.50 ms | 2.50× (2.75× @4×) |
| single row | 40 µs | 250 µs | 6.25× (5.58× @4×) |
| reverse | 0.70 ms | 6.35 ms | 9.07× (8.55× @4×) |
| shuffle | 0.80 ms | 4.10 ms | 5.13× (4.45× @4×) |

### Still not implemented after v2

Suspense, `lazy`, `use()`, `<Activity>`, SSR/hydration/streaming, RSC/Server
Functions/Flight, form actions (`useActionState`/`useOptimistic`/`useFormStatus`),
class components, error-boundary fallback UI, document metadata/preload, React
Compiler, DevTools/Profiler/`act`, `<select>`/radio/`<form>` controlled semantics,
static template hoisting (mount gap), priority-lane concurrent rendering.
