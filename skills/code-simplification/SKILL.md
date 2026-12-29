---
name: code-simplification
description: 'Reduce local code complexity and improve readability within existing module boundaries and contracts without changing behavior. Use when cleaning up deep nesting, long functions, unclear names, boolean parameter flags, dead wrappers, or duplicated logic in working code. Do not use for new feature implementation, cross-module boundary moves, subsystem rewrites, or framework migrations (use semantic-safe-change), performance-critical hot paths where simpler forms regress latency or allocations, or unfamiliar code before comprehension.'
---

# Code Simplification

Reduce reading and maintenance cost inside existing module contracts while keeping inputs, outputs, error types and order, side effects, and performance characteristics unchanged. Optimize for comprehension speed, not fewer lines.

## Scope and Guardrails

- **Stay inside existing boundaries.** Default to recently modified or explicitly requested functions and files. Do not perform drive-by cleanups in neighboring functions, move cross-module boundaries, or alter public signatures unless asked.
- **Follow repository conventions.** Match `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`, and adjacent code for naming, import style, error idioms, and type annotations rather than imposing external style preferences.
- **Rule of 500.** If a mechanical simplification would touch more than 500 lines, use AST transforms or codemods instead of manual edits.

## Workflow

`comprehend → identify → apply → verify`

1. **Comprehend before editing (gate).** Trace callers, callees, edge cases, error paths, and existing tests; inspect `git log -S` or `git blame` when an unusual check or workaround may guard a non-obvious bug or platform quirk. If you cannot state why a construct exists, read more context before touching it.
2. **Identify concrete signals.** Target specific structural, naming, or redundancy smells below. Leave already-clear code alone.
3. **Apply focused simplifications.** Make reviewable changes within the requested scope. Keep refactoring commits separate from feature or bug-fix commits when committing.
4. **Verify narrowly.** Run the narrowest tests, typechecks, and linters covering the touched code and its direct callers. Revert any edit that alters behavior, forces test expectation changes, or reads worse than the original.

## Simplification Signals

### Structural complexity

| Signal | Problem | Simplification |
|---|---|---|
| Deep nesting (3+ levels) | Control flow requires tracking stacked conditions | Flatten into ordered guard clauses or small helpers |
| Long multi-purpose function (50+ lines) | Mixes parsing, validation, state updates, and formatting | Split into single-responsibility helpers with clear inputs/outputs |
| Chained ternaries or dense one-line folds | Requires a mental stack to parse | Replace with `if/else`, `switch`/`match`, lookup table, or explicit loop |
| Boolean parameter flags (`run(x, true, false)`) | Call sites hide what each flag toggles | Use named options or separate purpose-named functions |
| Repeated multi-part conditionals | Same domain check duplicated across branches | Extract a well-named predicate function |

### Naming and comments

| Signal | Problem | Simplification |
|---|---|---|
| Generic names (`data`, `res`, `temp`, `val`, `item`) | Obscures domain meaning and shape | Rename for content and role (`invoiceTotals`, `validationErrors`) |
| Cryptic abbreviations (`usr`, `cfg`, `evt`) | Slows scanning outside tiny lambdas | Expand to full words unless universal (`id`, `url`, `api`) |
| Misleading verb (`get*` or `is*` with side effects) | Hides mutation, caching, or I/O | Rename to expose behavior (`ensureSession`, `fetchAndCacheUser`) |
| Comments restating syntax (`// increment count`) | Adds visual noise that drifts from code | Delete "what" comments and commented-out blocks |
| Comments recording constraints (`// API drops >64 headers`) | Captures intent syntax cannot express | Preserve "why", invariant, and workaround comments |

### Redundancy and dead wrappers

| Signal | Problem | Simplification |
|---|---|---|
| Duplicated 5+ line blocks sharing one reason to change | Parallel bug fixes drift apart | Extract a shared local helper |
| Pass-through wrappers | Wrapper adds indirection without policy, naming clarity, or test seam | Inline the wrapper and call the underlying function directly |
| Single-case abstractions | Factory-for-one-type or strategy-with-one-implementation obscures direct flow | Replace with the concrete call until a second real implementation exists |
| Confirmed dead code | Unreachable branches, unused bindings, or commented-out blocks clutter reading | Delete after verifying no dynamic, reflection, or external callers |
| Redundant casts and annotations | Type cast or annotation duplicates what the compiler already infers | Remove the redundant cast or annotation |

## Semantic Equivalence Traps

Agents routinely break behavior during "cleanup" on these patterns—treat every one as a hard stop:

- **Removing `async` or `return await`:** Keeping `async` or `return await` is load-bearing whenever the callee can throw synchronously before returning a Promise (removing `async` turns a rejected Promise into a synchronous throw for callers) or when the call sits inside `try/catch/finally` or scoped disposal (`using` / `with`), where returning an unawaited Promise bypasses local `catch`/`finally` on rejection.

```ts
// UNSAFE "cleanup": rejected Promise bypasses catch/recordFailure, and sync throw escapes un-promised
function loadConfig(id: string) {
  try { return fetchConfig(id); } catch (err) { recordFailure(id, err); throw err; }
}
// SAFE: keep async + return await
async function loadConfig(id: string) {
  try { return await fetchConfig(id); } catch (err) { recordFailure(id, err); throw err; }
}
```

- **Swapping nullish checks for truthiness:** Never replace `=== undefined`, `!= null`, or `??` with `||` or `if (!x)` when `0`, `""`, `false`, or `NaN` are valid domain inputs.

```ts
// UNSAFE: overrides valid retryLimit = 0 and prefix = ""
const retryLimit = opts.retryLimit || 3;
const prefix = opts.prefix || "[Default] ";
// SAFE: falls back only on null or undefined
const retryLimit = opts.retryLimit ?? 3;
const prefix = opts.prefix ?? "[Default] ";
```

- **Reordering conditions, side effects, or iteration:** Preserving set membership is insufficient. Keep exact evaluation order whenever operands short-circuit (`user != null && user.canEdit()`), mutate state, perform I/O, or produce arrays/maps whose element or key order callers observe.
- **Changing error precedence during guard flattening:** When turning nested `if/else` trees into guard clauses, invert conditions in the exact outer-to-inner sequence so invalid inputs produce the identical error class, code, and message first.

## Over-Simplification Traps

- **Aggressive inlining:** Keep small helpers whose names document a domain concept at the call site.
- **Premature deduplication:** Do not merge two functions that merely look structurally similar today if they enforce independent business rules that will evolve separately; clear duplication beats a flag-ridden helper.
- **Removing intentional seams:** Preserve thin adapters or interfaces required for dependency injection, test isolation, or module boundary stability.
- **Line-count golfing:** Prefer explicit control flow over compact expressions that require a second read.

## Verification Checklist

- [ ] Targeted checks and tests for the touched code and its callers pass without modifying behavioral assertions.
- [ ] Error types, messages, nullish handling (`0`, `""`, `false`, `NaN`), async rejection semantics, and side-effect ordering match the original.
- [ ] Diff stays strictly within requested scope and follows repository conventions.
- [ ] Every edit makes control flow or intent faster to read than before.
