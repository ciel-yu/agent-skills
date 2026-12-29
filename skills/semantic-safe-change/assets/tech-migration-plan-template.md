# Semantic-Safe Technology Migration Plan

Use this template for Variant C `audit` output (or pre-implementation planning on the Full Pipeline in `execute` mode). Fill every applicable section, omit empty caller cohorts, and mark unknowns explicitly.

---

```md
# Semantic-Safe Technology Migration Plan: <target scope>

- Date:
- Author:
- Variant: C — Technology Migration
- Mode: audit | execute
- Source tech / version:
- Target tech / version:
- Scope:
- Rollout constraints:

---

## Behavioral Contract (`L3–L7` Preserved; `L1–L2` Change Intentionally)

What must survive regardless of technical surface change:

- Domain purpose & canonical terms (`L7`):
- Representative inputs & validation rules (`L3`):
- Outputs, response shapes, & invariants (`L3`):
- Side effects — persistence, events, external I/O, caches (`L4`):
- Error status codes, error payload shapes, & retry/timeout semantics (`L5`):
- Middleware/hook ordering, module init, idempotency, & SLA guarantees (`L6`):
- User-visible behavior:
- Known ambiguities:

---

## Breaking Change Inventory

| Breaking change | Source | Layer(s) | Class | Affected consumers | Automation / tool | Verdict & action |
|---|---|---|---|---|---|---|
| | Guide / changelog / typecheck | L1–L7 | Surface-Only / Behavioral / Ambiguous | | Codemod / Manual | Free-to-change / Decision-required |

Gate items (`Behavioral` and `Ambiguous` changes — decisions required before `execute` proceeds):

1.
2.

---

## Consumer Map

- Total consumers:
- Cohort A (isolated internal): N — [paths or search command]
- Cohort B (shared internal): N — [paths or search command]
- Cohort C (indirect, generated, or dynamic): N — [paths or search command]
- Cohort D (external or published boundary): N — [paths or search command]
- Automation available: Yes / Partial / No
- Codemod / lint / AST tooling:

---

## Recommended Migration Strategy

- Strategy (codemod-first / strangler / branch-by-abstraction / feature-flag / big-bang):
- Why this strategy fits scope, behavioral risk, coexistence, and rollback:
- Codemod steps vs manual steps:
- Rollback path:

---

## Compatibility Layer Plan / Bridge Registry

| Bridge | Type | Owner | Removal condition | Expected lifetime | Remaining callers |
|---|---|---|---|---|---|
| | Re-export / Polyfill / Adapter / Version bridge / Facade / Deprecation wrapper | | | | |

---

## Cohort Migration Plan

*(Migrate inner-to-outer `A → B → C → D`; omit any cohort with 0 consumers.)*

### Cohort A — Isolated internal
- Files / modules:
- Migration approach:
- Verification method:

### Cohort B — Shared internal
- Files / modules:
- Migration approach:
- Verification method:

### Cohort C — Indirect, generated, or dynamic
- Files / modules:
- Migration approach:
- Verification method:

### Cohort D — External or published boundary
- Files / modules:
- Migration approach:
- Verification method:

---

## Equivalence Plan

| Preserved contract item (`L3–L7`) | Old path checked | New path checked | Evidence method & locator | Automation |
|---|---|---|---|---|
| | | | | Yes / Partial / No |

- Manual coverage plan (if Partial/No):

---

## Risk List

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| | | | |

---

## Debt Carry-Forwards

Items remaining after migration completes (active bridges, dual dependencies, preserved quirks):

---

## Next Steps

1.
2.
3.
```
