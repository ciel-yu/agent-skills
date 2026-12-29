---
name: semantic-safe-change
description: "Refactor implementations, move module or package boundaries, and migrate frameworks, runtimes, library versions, or module systems without breaking observable behavior. Use when rewriting internals behind a stable interface, relocating exports or ownership across paths or packages, or upgrading technology stacks where behavioral semantics, side effects, error contracts, and load-order invariants must survive. Do not use for local readability cleanup (use code-simplification), style-only formatting, greenfield work, or intentional product redesigns."
---

# Semantic-Safe Change

Preserve externally observable behavior while replacing an implementation, moving a module or package boundary, or migrating technology. Extract what observers rely on today across seven semantic layers (`L1–L7`), delineate what must stay stable, gate unapproved behavioral shifts, and prove equivalence with concrete evidence.

## Semantic Surface Layers (`L1–L7`)

- **`L1 Discovery`** — how callers or loaders reach the unit (import paths, `package.json` `exports`, routes, DI tokens, registries, config keys, CLI commands)
- **`L2 Shape`** — callable/consumable contract (exported names, signatures, defaults, return types, event schemas, sync vs async, nullability, `instanceof` identity)
- **`L3 Behavior`** — computed outputs, branch outcomes, rounding/normalization/validation rules, domain invariants
- **`L4 Effects`** — DB writes, network calls, emitted events, cache mutations, structured logs, resource lifecycle
- **`L5 Failure`** — error classes, status codes, error payload shapes/messages, retry/swallow/timeout/partial-failure semantics
- **`L6 Temporal`** — module-load initialization side effects, registration/middleware ordering, async sequencing, transactions, idempotency, SLAs
- **`L7 Meaning`** — domain concepts, canonical terms, state-machine stages, ownership boundaries

## Boundary Test (Select Variant)

Select the variant by identifying the **primary axis of change**:

| Primary change | Variant | Default-preserve layers | Allowed to change |
|---|---|---|---|
| Internal implementation behind an unchanged interface, boundary, and tech stack | **Variant A: Implementation Refactor** | `L1–L7` (all observable layers) | Internal mechanics only |
| Module, package, file path, or ownership boundary | **Variant B: Boundary Migration** | `L2–L7` | `L1 Discovery` *via temporary compatibility bridge* |
| Framework, runtime, major version, module system, or programming model | **Variant C: Technology Migration** | `L3–L7` (behavior + domain meaning) | `L1 Discovery`, `L2 Shape` (`Surface-Only` changes) |

When multiple axes change together, route by the highest caller-risk driver:
- **Technology change + implementation rewrite or boundary move** → **Variant C** (technical surface churn and breaking-change risk drive the plan).
- **Boundary move + implementation rewrite** → **Variant B** when caller discovery/cohorts carry the main risk; **Variant A** when complex internal logic behind a single stable boundary carries the main risk.

## Operating Modes

- **`audit`** — inspect the current surface, classify legacy quirks or breaking changes, surface Gate decisions, and output a plan using the variant's `assets/*-template.md` without editing files.
- **`execute`** — delineate the contract, halt on unresolved Gate items, implement behind a clean seam or bridge, migrate non-empty cohorts, and prove equivalence.

Default to **`audit`** when the user asks for an assessment/plan or leaves edit scope ambiguous.

## Fast Path (Small Blast Radius)

In **`execute`** mode, skip plan templates, `Cohort A–D` tables, and full cutover checklists when **all five** conditions hold:

1. `<= 5` call sites, all within a single package.
2. Static import discovery only (no DI tokens, runtime registries, config strings, codegen, or published external exports).
3. Existing automated tests already cover core `L3` behavior and `L5` failure paths.
4. Zero `Decision-required` or `Ambiguous` items (`L3–L7` semantics stay identical).
5. Immediate local rollback (single-commit or single-entry-point revert).

**Fast Path procedure:**
1. Record a compact inline preservation note before editing:
   ```md
   **Preservation Note (`Variant <A|B|C>` — Fast Path)**
   - Callers (`<= 5`): <paths>
   - Preserved (`L1–L7`): <key signature, edge/rounding rules, side effects, error types, L6 init check>
   - Allowed change: <internal algorithm | bridged path | local syntax>
   - Equivalence check: <test command / file>
   ```
2. Implement the replacement behind the existing interface or a thin re-export without accreting branches inside legacy internals.
3. Run the existing tests plus any targeted edge-case or import-resolution check, map passing checks to preserved layers, and note any residual shim.

Escalate to the **Full Pipeline** immediately if an undocumented quirk, `L6` module-load side effect, `Ambiguous` behavior, or `Behavioral` breaking change surfaces.

## Shared Pipeline and Gate (Full Path)

```text
Intake → Extract Surface (L1–L7) → Delineate Boundary ──[GATE]──▶ Design Seam/Strategy → Implement & Bridge → Migrate Cohorts → Verify Equivalence & Cut Over
```

1. **Intake** — locate target units, tests, schemas, ADRs, and upgrade guides; rank conflicting evidence strictly as `user constraints → tests → boundary contracts → call sites → docs → comments → implementation`.
2. **Extract Surface (`L1–L7`)** — capture what is observable *today* confirmed against real observers (callers, runtime/loader, persistence, downstream, users, integrators), never exports alone.
3. **Delineate Boundary** — classify each surface element (`Required`, `Relied-on incidental`, `Ambiguous`, `Dead`) and assign a verdict (`Preserve`, `Decision-required`, `Free-to-change`). In Variant C, classify every breaking change (`Surface-Only`, `Behavioral`, `Ambiguous`).
4. **Gate (Hard Stop)** — opens on **any** `Decision-required` verdict: altering a preserved layer (`L1–L7` in A; `L2–L7` or unbridged `L1` in B; `L3–L7` `Behavioral` change in C), changing a shared/published contract or persisted data meaning, retiring a `Relied-on incidental` quirk, or leaving an `Ambiguous` item unresolved.
   - In **`audit`**: report every Gate item as an explicit blocking decision.
   - In **`execute`**: **STOP** on gated items until an explicit decision or ADR is recorded. Expected variant surface changes (`L1` with bridge in B; `Surface-Only` `L1–L2` in C) pass through.
5. **Design Seam / Strategy** — pick the smallest isolating mechanism:
   - **Variant A:** same-interface module (default) → façade → adapter → branch-by-abstraction → strangler → feature flag.
   - **Variant B:** stable re-export (default, verifying `L6` load-order safety) → facade → adapter → branch-by-abstraction → staged cohort migration.
   - **Variant C:** codemod-first → strangler → branch-by-abstraction → feature-flag/dual-version → big-bang (only when small, low-risk, fully covered, and instantly reversible).
6. **Implement & Bridge** — write new code in an isolated path; touch legacy files only for seams, adapters, or temporary compatibility bridges.
7. **Migrate Cohorts** — move non-empty consumer cohorts inner-to-outer (`Cohort A` isolated internal → `Cohort B` shared internal → `Cohort C` indirect/generated/dynamic → `Cohort D` external/published), verifying after each cohort and omitting empty cohorts.
8. **Verify Equivalence & Cut Over** — map passing checks to every `Preserve` element, complete cutover checks, delete zero-caller bridges, and report residue.

## Resources (Load on Demand)

Load only the files required for the active path:

1. **Extraction nuances, reliance traps, and Gate/ADR record formats:** [references/surface-and-delineation.md](./references/surface-and-delineation.md) — load on the Full Pipeline during `Extract Surface` and `Delineate Boundary`, when resolving conflicting evidence, or when drafting a Gate/ADR record.
2. **Seam selection criteria, breaking-change inventory, strategy matrices, and bridge rules:** [references/strategies-and-bridges.md](./references/strategies-and-bridges.md) — load during `Design Seam/Strategy` or whenever introducing a compatibility shim, re-export, polyfill, facade, or adapter.
3. **Consumer cohort tracing (`A–D`), `L1–L7` equivalence methods, and cutover/rollback checklists:** [references/verification-and-cutover.md](./references/verification-and-cutover.md) — load when tracing consumers beyond the Fast Path, designing equivalence proof, or cutting over.
4. **Hidden control-flow, module init-order, async sequencing, and value lineage:** [references/advanced-analysis.md](./references/advanced-analysis.md) — load *only* when top-level side effects (`L6`), retry/exception routing (`L5`), or multi-step value transformations hide caller-observable risk behind a matching signature.
5. **`audit` mode plan templates** (load only the active variant's template):
   - Variant A: [assets/refactor-plan-template.md](./assets/refactor-plan-template.md)
   - Variant B: [assets/boundary-migration-plan-template.md](./assets/boundary-migration-plan-template.md)
   - Variant C: [assets/tech-migration-plan-template.md](./assets/tech-migration-plan-template.md)

## Core Rules

- **Extract before delineating.** Record what observers rely on today before deciding what survives; cross-check declarations against call sites, runtime bootstrap, and tests.
- **Default incidental reliance to `Preserve`.** Never silently "fix" a bug, payload quirk, or `L6` load-order side effect that callers or tests depend on; preserve it with a note or stop at the Gate.
- **Prove non-reliance before dropping `Dead` code.** Check dynamic imports, DI registries, config keys, codegen, and package exports before deleting apparent dead branches.
- **Isolate replacements instead of accreting branches.** Prefer a clean seam or new module over tangling new conditionals into legacy internals.
- **Track every temporary bridge with four fields.** Every re-export, adapter, polyfill, or facade must state **owner**, **removal condition**, **expected lifetime**, and **remaining callers**.
- **Prove equivalence with execution or diffs, never inspection alone.** Map tests, characterization suites, transcript diffs, or bootstrap smoke checks to every `Preserve` element; otherwise state `"equivalence not yet proven"`.

## Deliverables

### `audit`
- Completed variant plan template ([refactor-plan-template.md](./assets/refactor-plan-template.md), [boundary-migration-plan-template.md](./assets/boundary-migration-plan-template.md), or [tech-migration-plan-template.md](./assets/tech-migration-plan-template.md)) with ranked intent evidence, `L1–L7` surface/contract, classified behaviors or breaking changes, non-empty `Cohort A–D` map, seam/strategy + bridge registry, equivalence plan, Gate decisions, and carry-forward debt. Zero repository edits.

### `execute`
- **Fast Path:** compact inline `L1–L7` preservation note, isolated replacement/re-export edit, test/equivalence results mapped to preserved layers, and any residual shim note.
- **Full Pipeline:** isolated replacement and minimal seam/bridge edits (with all 4 bridge fields), cohort-ordered caller updates, equivalence evidence table, Gate decision record (if applicable), and post-cutover residue / rollback summary.

## Verification

- [ ] Variant (`A`, `B`, or `C`), mode (`audit` or `execute`), and Fast Path vs Full Pipeline eligibility were explicitly stated.
- [ ] `L1–L7` surface elements were confirmed against real observers using ranked evidence (`1–7`).
- [ ] Every notable legacy behavior (`Required`, `Relied-on incidental`, `Ambiguous`, `Dead`) and Variant C breaking change (`Surface-Only`, `Behavioral`, `Ambiguous`) was classified before coding.
- [ ] Any `Decision-required` change on a preserved layer stopped at the Gate rather than shipping silently.
- [ ] Every temporary compatibility bridge documents owner, removal condition, expected lifetime, and remaining callers.
- [ ] Non-empty caller cohorts migrated inner-to-outer (`A → B → C → D`) without empty-cohort boilerplate.
- [ ] Concrete equivalence checks pass for every `Preserve` element, and residual shims or debt carry-forwards are explicitly listed.
