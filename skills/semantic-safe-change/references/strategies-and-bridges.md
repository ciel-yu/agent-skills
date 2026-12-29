# Seam Selection, Migration Strategies, and Compatibility Bridges

Choose the smallest clean mechanism that isolates new code, preserves the delineated contract ([surface-and-delineation.md](./surface-and-delineation.md)), and keeps rollback cheap.

---

## 1. Variant A — Implementation Refactor Seams

Do not treat seams as equal menu choices. Prefer the earliest option in this sequence that fits caller spread and rollout risk:

| Order | Seam | Use when | Avoid when |
|---|---|---|---|
| **1 (Default)** | **New module behind same interface** | Public `L1–L2` contract stays stable; one clear entry point exists; equivalence can be proven directly at that boundary. | Callers reach deep into internal state with no single entry point. |
| **2** | **Façade** | Callers are scattered across files and you need one stable entry point to centralize cutover over legacy + new paths. | One clean interface already fronts all callers. |
| **3** | **Adapter** | Cleaner internal data/call shape differs from legacy argument order or payload shape. Translates `L2` shape only. | Used to paper over an unapproved `L3–L7` semantic change (route to Gate instead). |
| **4** | **Branch-by-abstraction** | Multiple caller groups must move in stages with brief coexistence and fast per-caller rollback. | Abstraction grows wider than the behavior being replaced. |
| **5** | **Strangler path** | Replacing a coarse subsystem or multi-step workflow where traffic/routes shift incrementally. | Target is a single cohesive module. |
| **6** | **Feature flag** | Design seam already exists, and runtime release exposure or instant prod toggle is the primary risk. | Used as a substitute for a clean architectural boundary, or scattered as `if (flag)` inside legacy functions. |

### Variant A `execute` Sequence

1. **Isolate:** Write the replacement in a new file or isolated function path driven by the preserved `L1–L7` contract — do not copy tangled legacy control flow line-for-line.
2. **Test against contract:** Run existing tests and add characterization tests for `Relied-on incidental` quirks before switching callers.
3. **Wire minimally:** Touch legacy code only at the single seam, façade, or adapter entry point. Do not accrete new conditional branches inside legacy internals.
4. **Verify & cut over:** Prove equivalence ([verification-and-cutover.md](./verification-and-cutover.md)), switch the entry point, and remove dead legacy code once observation/rollback requirements are met.

---

## 2. Variant B — Boundary Migration Shapes

When moving a module, package, path, or ownership boundary while keeping `L2–L7` stable, prefer shapes in this order:

1. **Stable re-export (default)** — Move the implementation to the target boundary and leave a thin re-export (`export *` / explicit symbol re-exports) at the old `L1` path until callers migrate.
   - *Trap check (`L6`):* Verify whether importing the old module triggered top-level side effects (provider registration, env setup, singleton creation) or whether re-exporting creates duplicate module instances across CJS/ESM or monorepo paths.
2. **Facade** — Expose a single canonical package/module entry point that delegates to reorganized internal submodules.
3. **Adapter** — Translate legacy parameter/return shapes at the old boundary while internal consumers adopt the new boundary contract.
4. **Branch-by-abstraction** — Introduce a narrow interface when both boundary ownership and consumer wiring must shift across stages.
5. **Staged cohort migration** — Keep the `L1` bridge active while migrating callers inner-to-outer (`Cohort A → B → C → D`; see [verification-and-cutover.md](./verification-and-cutover.md)).

### Variant B `execute` Sequence & Guardrails

1. Create the target boundary and verify `L2–L7` parity.
2. Install the thinnest viable `L1` compatibility bridge at the legacy path (recording all 4 mandatory bridge properties below).
3. Migrate non-empty caller cohorts one cohort at a time, verifying after each cohort.
4. Delete the legacy bridge only after confirming zero remaining static, dynamic, generated, or external callers.
- **Never** combine path moves with undocumented `L2–L7` API or behavioral edits in the same step.

---

## 3. Variant C — Technology Migration Inventory and Strategy

In Variant C, `L1–L2` technical surfaces change intentionally while `L3–L7` behavior must survive. Classify every breaking change **before** choosing a strategy or running transforms.

### Step C1 — Enumerate and Classify Breaking Changes

Inspect sources in order: (1) official migration guide, (2) changelog/release notes, (3) official/community codemods (`--dry-run`), (4) runtime/compiler deprecation warnings, (5) local type/lint errors under the target version, (6) ecosystem upgrade docs.

| Breaking-change class | Layer impact | Verdict & Gate rule |
|---|---|---|
| **`Surface-Only`** | `L1–L2` syntax, import specifiers, hook/method names, or handler signatures change; `L3–L7` runtime behavior is identical. | `Free-to-change` — check automation and proceed to cohort migration. |
| **`Behavioral`** | `L3–L7` outputs, validation status codes, error payload shapes, middleware/hook execution order, null coercion, or lifecycle semantics differ. | `Decision-required` — **STOP at Gate** until an explicit decision (preserve via adapter/config vs accept contract change) is recorded. |
| **`Ambiguous`** | Docs and local types do not settle whether runtime behavior changes for existing inputs. | `Decision-required` — write a minimal reproduction test or escalate at Gate before migrating. |

Zero unclassified breaking changes may enter `execute`. For each `Surface-Only` item, check automation in order: **official codemod → community codemod/AST transform → compiler/lint autofix → manual edit** (always review codemod diffs; document why manual work was chosen if a codemod existed).

### Step C2 — Select the Migration Strategy

| Strategy | Best when | Execution pattern |
|---|---|---|
| **1. Codemod-first** | Official/AST codemods reliably cover most `Surface-Only` changes across many files. | Run codemod per cohort, inspect diffs, apply manual fixes/adapters for residuals, run equivalence suite. |
| **2. Incremental — Strangler** | Old and new frameworks/libraries can coexist at route, service, component, or package boundaries. | Mount new tech alongside old; migrate routes/modules cohort by cohort; retire old runtime last. |
| **3. Incremental — Branch-by-abstraction** | Swapping an HTTP client, ORM/data layer, queue client, or state library behind a domain port. | Introduce narrow domain port; implement target tech behind it; switch callers; remove legacy implementation. |
| **4. Incremental — Feature flag / dual-version** | Runtime upgrades or library swaps require per-tenant/per-route rollout and instant live fallback. | Route at boundary via config/flag; prove parity under representative load; remove flag + old dependency post-cutover. |
| **5. Big-bang** | Scope is small and isolated, `Behavioral` risk is low or fully resolved, test/equivalence coverage is complete, and rollback is immediate. | Convert full scope in one atomic pass, run full `L3–L7` verification, cut over with verified revert path. |

**Incremental vs Big-Bang Decision Rule:** Prefer incremental strategies whenever scope spans multiple packages/teams, `Behavioral` breaking changes exist, equivalence coverage is partial, or rollback touches external consumers/persistence. Choose Big-bang only when all four safety conditions hold.

---

## 4. Temporary Compatibility Bridges (All Variants)

Compatibility layers let migrated and unmigrated cohorts coexist safely. Choose the thinnest bridge type:

- **Re-export shim:** keeps legacy `L1` import path resolving to the new module (`export { fn } from '@new/pkg'`).
- **Adapter:** translates legacy `L2` call arguments, callbacks, or error serializers to/from the new contract without altering `L3–L7` outcomes.
- **Facade:** single entry point routing callers cleanly across coexisting old and new subsystems.
- **Version bridge / Polyfill:** bridges dual library versions (e.g., `react-dom` roots) or missing runtime primitives during staged upgrades.
- **Deprecation wrapper:** delegates to the new entry point while emitting structured deprecation telemetry or warnings.

### Mandatory Bridge Properties

Every temporary shim, re-export, polyfill, facade, or adapter **must** record four fields in the plan or code header. A bridge missing any field is untracked permanent debt:

1. **Owner** — named team, role, or maintainer accountable for deleting it.
2. **Removal condition** — exact, verifiable trigger (e.g., `"0 matches for rg 'from \"@/legacy/auth\"'"` or `"Cohort D v2 sunset"`).
3. **Expected lifetime** — target PR sequence, milestone, release version, or date.
4. **Remaining callers** — explicit file count/list or exact search command to enumerate remaining consumers.

### Bridge Anti-Patterns

- **Semantic smuggling:** an adapter that satisfies TypeScript `L2` types while silently altering `L5` error payloads, `L4` writes, or `L6` ordering.
- **Stacked bridges:** wrapping a shim around another shim instead of pointing directly to the canonical implementation.
- **Orphan shims:** leaving compatibility files behind when `Remaining callers` is already zero.

```md
## Compatibility Bridge Registry
| Bridge path | Type | Owner | Removal condition | Expected lifetime | Remaining callers |
|---|---|---|---|---|---|
| `src/auth/token.ts` | Re-export shim | @core-auth | `rg "src/auth/token"` returns 0 callers | Sprint 42 / v3.1 | 4 (`Cohort C` codegen) |
```
