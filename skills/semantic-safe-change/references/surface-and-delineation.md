# Semantic Surface Extraction and Delineation

Extract what is externally observable **today** (Phase A), then delineate what must stay stable for the active variant (Phase B). Never merge the two phases: record existing behavior before deciding whether it survives.

---

## 1. Intent Detection and Evidence Priority

Infer intent at three distinct levels before touching code:

1. **User intent** — what the prompt asks to change, preserve, or avoid (pay closest attention to constraints and non-goals, not just verbs like *refactor* or *upgrade*).
2. **Artifact intent** — what the target unit, handler, or module is responsible for in the domain.
3. **System intent** — wider architectural, persistence, SLA, or cross-service invariants enforced around the unit.

When sources disagree, rank evidence strictly in this order and **record conflicts instead of averaging or guessing**:

1. Explicit user/human constraints for this task
2. Tests and fixtures encoding behavior, edge cases, or domain rules
3. External contracts: API specs, schemas, event definitions, protocols at system boundaries
4. Code at call sites and persistence boundaries (how real observers consume the unit)
5. Domain docs, ADRs, and product specs
6. Inline comments and naming intent
7. Implementation details (lowest trust — shows *how* old code works, not *what must hold*)

---

## 2. Phase A — Surface Extraction (`L1–L7`)

A property belongs to the **semantic surface** only if it is **observable** outside the unit's internals and **meaning-bearing** to at least one external observer:

| Observer | What it depends on |
|---|---|
| **Callers** | Discovery paths, callable signatures, return shapes, error types |
| **Runtime / loader** | Module resolution, top-level init order, DI/registry wiring, lifecycle hooks |
| **Persistence** | Stored schemas, field encodings, migration/idempotency assumptions |
| **Downstream systems** | Emitted events, HTTP/RPC payloads, headers, retry/error contracts |
| **End users** | Rendered output, status messages, observable state transitions, latency bounds |
| **Integrators / tests** | Published package exports, documented examples, test-locked quirks |

### Step A0 — Frame the unit boundary
State what sits **inside** the unit under change (file, module, package, subsystem) and where the **outer edge** meets observers. Internal helpers and local variables that never cross that edge are not surface.

### Step A1 — Sweep the 7 layers in order

| Layer | Question to answer | Typical elements |
|---|---|---|
| **L1 Discovery** | How does every observer locate or activate this unit? | Static imports, barrels/re-exports, `package.json` `exports`, dynamic `import()`, HTTP routes, DI tokens, plugin/registry keys, config strings, codegen bindings, CLI commands |
| **L2 Shape** | What is the callable or consumable contract? | Exported names, arity, parameter types/defaults, overloads, generics, return shapes, event schemas, sync vs async, nullability, class/`instanceof` identity |
| **L3 Behavior** | What output or state transition occurs per input? | Computed results, branch outcomes, rounding/normalization rules, domain invariants |
| **L4 Effects** | What crosses into external state or I/O? | DB writes, network calls, emitted events, cache mutations, structured logs/metrics, resource allocation/cleanup |
| **L5 Failure** | How do errors surface or recover? | Error classes, status codes, error body shapes/messages, retry vs swallow vs transform vs propagate, partial-failure and timeout semantics |
| **L6 Temporal** | What ordering or timing guarantee do observers rely on? | Module-load initialization side effects, registration order, async sequencing, transactions, idempotency, startup/teardown lifecycle, SLA bounds |
| **L7 Meaning** | What domain concepts and canonical names live here? | Ubiquitous-language terms, state-machine stages, ownership boundaries, semantically loaded public identifiers |

### Step A2 — Confirm against real observers
Never extract the surface from declarations or `export` statements alone. Cross-check against call sites, tests, runtime bootstrap, persistence reads/writes, and consumer configs (see [verification-and-cutover.md](./verification-and-cutover.md)):

- Real usage **reveals** hidden surface (e.g., a caller relying on top-level `L6` registration when importing a module, or parsing a specific `L5` error field).
- Real usage **demotes** unused exports toward `Dead` once non-reliance is proven.
- When observable behavior depends on hidden branch order, module-init order, async handoffs, or multi-step value lineage, load [advanced-analysis.md](./advanced-analysis.md) and write a compact path inventory.

### Step A3 — Record evidence and confidence
Capture each extracted property using a consistent record:

```md
- id:          <stable handle, e.g. L5.createOrder.invalidPayload>
- layer:       L1 Discovery | L2 Shape | L3 Behavior | L4 Effects | L5 Failure | L6 Temporal | L7 Meaning
- observed-by: <callers | runtime | persistence | downstream | users | integrators>
- statement:   <what holds true today>
- evidence:    <ranked source + file:line>
- confidence:  high (tests/explicit constraints) | medium (contracts/call sites/docs) | low (names/comments/code shape)
```

No evidence means the item is an unverified hypothesis: mark `confidence: low` and classify as `Ambiguous` in Phase B until verified.

---

## 3. Phase B — Preservation Delineation

### Step B1 — Apply the variant's preservation boundary

Use the Variant A / B / C layer split selected via the Boundary Test in `SKILL.md`:

- **Variant A (Implementation Refactor):** preserve `L1–L7`; change internal mechanics only.
- **Variant B (Boundary Migration):** preserve `L2–L7`; change `L1 Discovery` *only via a temporary compatibility bridge* ([strategies-and-bridges.md](./strategies-and-bridges.md)).
- **Variant C (Technology Migration):** preserve `L3–L7` (behavioral contract + domain meaning); change `L1–L2` (`Surface-Only` discovery and shape) intentionally.

If a hybrid task does not fit one variant cleanly, declare preserved vs changeable layers explicitly per layer and justify the split.

### Step B2 — Classify each surface element

Assign one of four classes to every extracted element:

| Class | Definition | Reliance signals & rules |
|---|---|---|
| **Required** | Designed, documented, or tested property on a preserved layer that in-scope observers depend on. | Explicit tests, boundary schemas, direct caller usage, user constraints. |
| **Relied-on incidental** | Undocumented or accidental quirk (including apparent bugs, load-order side effects, or payload quirks) that real callers or tests currently depend on. | **The accidental-reliance trap:** never silently "fix" a relied-on bug during a semantic-safe change. Treat as `Required` for preservation; add a note and route any fix through a separate Gate decision. Note: mere age or code presence without observer dependence is a weak signal, not proof of reliance. |
| **Ambiguous** | Thin or conflicting evidence (e.g., test vs spec mismatch), or unclear whether a change alters `L3–L7` behavior. | Never upgrade a guess to a fact. Gather observer evidence or escalate to the Gate. |
| **Dead** | Exported, documented, or coded property with **proven non-reliance** across static callers, dynamic/DI/config lookups, codegen, and external consumers. | Safe to drop only after confirming zero reliance; document what was dropped. If legacy debt is too risky to remove now, carry it forward explicitly with a code comment and plan note. |

### Step B3 — Assign a preservation verdict

Combine the variant's layer rules (B1) with the element class (B2):

- **`Preserve`** — `Required` or `Relied-on incidental` on a default-preserve layer. Must be backed by equivalence evidence before cutover.
- **`Decision-required`** — Any change that alters a preserved layer (`L1–L7` in A; `L2–L7` or unbridged `L1` in B; `L3–L7` `Behavioral` breaking change in C), alters shared/published contracts, error/retry guarantees, persisted data meaning, or lasting architecture, **or** any unresolved `Ambiguous` element.
- **`Free-to-change`** — Elements on layers the variant permits to change (`L1` covered by a bridge in Variant B; `Surface-Only` `L1–L2` syntax/signatures in Variant C) **or** `Dead` elements with confirmed non-reliance.

---

## 4. Step B4 — The Gate and Decision Records

Any `Decision-required` verdict opens the **Gate**:

- In **`audit`** mode: list every `Decision-required` item explicitly as a blocking human/architectural decision; do not present the change as purely semantic-preserving.
- In **`execute`** mode: **STOP** work on affected elements until an explicit decision exists and is recorded. Expected variant surface changes (`L1` with a bridge in B; `Surface-Only` `L1–L2` in C) do **not** open the Gate.

### Safe vs Gate-Required Quick Check

- **Gate NOT required:** splitting private helpers, replacing internal algorithms with identical `L3–L6` behavior, moving files behind a faithful `L1` re-export (after confirming `L6` load-order safety), removing proven `Dead` branches, converting `Surface-Only` framework syntax in Variant C.
- **Gate REQUIRED:** renaming public concepts or payload fields in A/B, removing/redirecting published `L1` imports without a bridge in B, changing `L5` error status codes/envelope shapes or retry contracts in any variant, altering `L6` init/middleware/transaction ordering, or retiring a `Relied-on incidental` quirk.

### Gate Record A — Architecture / Semantic ADR (Variant A or lasting architectural/domain change)

```md
# ADR-XXXX: <semantic or architectural delta>
- Status: Proposed | Accepted
- Date: YYYY-MM-DD
- Context: <why the change cannot remain strictly semantic-preserving>
- Existing Preserved Contract: <current L1–L7 guarantees affected>
- Proposed Delta: <exact behavioral, contract, or ownership change>
- Options Considered: <preserve via adapter vs change contract>
- Consequences & Affected Cohorts: <callers, persistence, downstream impact, rollback>
```

### Gate Record B — Surface / Behavioral-Risk Decision (Variant B surface break or Variant C `Behavioral` change)

```md
# Gate Decision: <unit or breaking change>
- Date: YYYY-MM-DD
- Affected Elements & Layers: <e.g., L5 error response envelope on POST /orders>
- Proposed Delta: <old behavior/surface vs new behavior/surface>
- Affected Cohorts: <Cohort A / B / C / D counts and locations>
- Mitigation / Bridge Plan: <adapter, custom serializer, versioned endpoint, or coordinated cutover>
- Owner & Cleanup Target: <owner + removal condition if bridged>
```

---

## 5. Compact Output Tables

```md
## Semantic Surface & Preservation Boundary — <unit>
Unit boundary: <inside vs outside> | Variant: <A | B | C>
Observers checked: <callers, runtime, persistence, downstream, users, integrators>
Preserve layers: <…> | Allowed-to-change layers: <…>

| ID | Layer | Observed by | Statement (true today) | Evidence | Confidence | Class | Verdict |
|---|---|---|---|---|---|---|---|
| L3.calc | L3 | callers, tests | Half-even rounding to 2 decimals | pricing.test.ts:42 | high | Required | Preserve |

Gate items (`Decision-required`): <list or "None">
Residue / carry-forwards: <relied-on incidental quirks kept, confirmed Dead items dropped, deferred debt>
```
