# Advanced Analysis: Hidden Paths and Lineage

Load this reference **only** when signature and export inspection misses caller-observable risk. Do not build formal control-flow or data-flow graphs by default; write a short path inventory only for hidden mechanisms that alter observable `L1–L6` behavior.

---

## When to Load

- **Branch, exception, or retry routing (`L3`, `L5`)**: evaluation order, fallback branches, or partial-failure recovery alter externally visible outputs or error contracts.
- **Module load and initialization order (`L6`)**: importing a file mutates globals, registers plugins/providers/routes, seeds caches, or reads environment config at top level.
- **Async sequencing and lifecycle (`L6`)**: microtask vs macrotask timing, middleware/hook ordering, stream backpressure, or startup/teardown sequence affects correctness.
- **Multi-step value lineage (`L2–L4`)**: inputs, auth context, config, or cached objects undergo multiple normalizations, in-place mutations, or serializations before crossing a boundary.
- **Opaque discovery (`L1`)**: dynamic `import()`, DI containers, string-keyed registries, or generated bindings hide the path from caller to implementation.
- **Non-neutral bridges**: a seemingly pure barrel re-export or adapter changes eager vs lazy evaluation, singleton/`instanceof` identity, or `this` binding.

---

## Two Practical Lenses

- **Control-flow lens**: trace module evaluation order, registration sequence, branch/exception exits, async handoffs, and teardown hooks that observers rely on.
- **Data-flow lens**: trace how critical values (config, normalized inputs, cached state, persisted fields, error payloads) enter, mutate, cache, or cross boundaries.

---

## Path Inventory Record

For each risky path, capture six concise items:

1. **Trigger**: input, module import event, lifecycle hook, or failure condition activating the path.
2. **Execution route**: discovery entry point through intermediate handlers to return value or side effect.
3. **Value lineage**: where key data is defaulted, mutated in place, cached, stripped, or serialized.
4. **Observable guarantee (`L1–L7`)**: exact output, side effect, error shape, singleton identity, or ordering property an observer detects.
5. **Class & verdict**: `Required`, `Relied-on incidental`, `Ambiguous`, or `Dead` → `Preserve`, `Decision-required`, or `Free-to-change` ([surface-and-delineation.md](./surface-and-delineation.md)).
6. **Bridge constraint**: eager-import, shared-singleton, or adapter requirement needed during coexistence.

---

## Preservation Rules and Downstream Feeds

- **Preserve observable outcomes, not internal topology.** Merge or flatten tangled branches whenever `L3` outputs, `L4` effects, `L5` errors, and `L6` ordering remain identical.
- **Treat top-level side effects as `L6` surface.** Moving code behind a lazy dynamic import or pruning an "unused" import breaks registries and polyfills that rely on eager evaluation.
- **Protect singleton and class identity.** Dual specifiers (CJS + ESM, or old file + copied file instead of a single re-export target) instantiate duplicate state and break `instanceof`.
- **Feed findings directly into:** Phase A/B surface tables ([surface-and-delineation.md](./surface-and-delineation.md)), seam/bridge design, and fresh-process smoke or characterization tests ([verification-and-cutover.md](./verification-and-cutover.md)).
