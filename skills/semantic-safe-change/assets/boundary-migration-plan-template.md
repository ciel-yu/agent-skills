# Semantic-Safe Boundary Migration Plan

Use this template for Variant B `audit` output (or pre-implementation planning on the Full Pipeline in `execute` mode). Fill every applicable section, omit empty caller cohorts, and mark unknowns explicitly.

---

```md
# Semantic-Safe Boundary Migration Plan: <module / package / ownership boundary>

- Date:
- Author:
- Variant: B — Boundary Migration
- Mode: audit | execute
- Current boundary / path:
- Target boundary / path:
- Rollout constraints:

---

## Semantic Surface & Preservation Boundary

- Default-preserve layers: `L2 Shape`, `L3 Behavior`, `L4 Effects`, `L5 Failure`, `L6 Temporal`, `L7 Meaning`
- Allowed-to-change layer: `L1 Discovery` *via temporary compatibility bridge*
- Observers checked (callers, runtime/loader, persistence, downstream, users, integrators):

| ID | Layer | Observed by | Statement (true today) | Evidence | Confidence | Class | Verdict |
|---|---|---|---|---|---|---|---|
| | L1–L7 | | | | high / medium / low | Required / Relied-on incidental / Ambiguous / Dead | Preserve / Decision-required / Free-to-change |

- Module-load / singleton / init-order (`L6`) check:

---

## Consumer Map & Cohort Plan

*(Migrate inner-to-outer `A → B → C → D`; omit any cohort with 0 consumers.)*

- Total consumers:
- Discovery search commands used:

### Cohort A — Isolated internal
- Consumers (count & paths):
- Migration & verification approach:

### Cohort B — Shared internal
- Consumers (count & paths):
- Migration & verification approach:

### Cohort C — Indirect, generated, or dynamic
- Consumers (DI, registries, config strings, barrels, codegen):
- Migration & verification approach:

### Cohort D — External or published boundary
- Consumers (package exports, cross-repo, public contracts):
- Migration & verification approach:

---

## Recommended Migration Shape & Bridge Registry

- Chosen shape (stable re-export / facade / adapter / branch-by-abstraction / staged cohort migration):
- Why this is the smallest safe shape:
- Rollback path:

| Bridge path | Type | Owner | Removal condition | Expected lifetime | Remaining callers |
|---|---|---|---|---|---|
| | Re-export / Facade / Adapter | | | | |

---

## Equivalence Plan

| Preserved layer / ID | Check description | Evidence method & locator | Automation |
|---|---|---|---|
| L1 Discovery (new + bridge) | | | Yes / Partial / No |
| L2 Shape | | | Yes / Partial / No |
| L3–L4 Behavior & Effects | | | Yes / Partial / No |
| L5–L6 Failure & Temporal | | | Yes / Partial / No |

- Manual coverage rationale (if Partial/No):

---

## Gate Notes

- Gate opened (`Decision-required` surface break or unresolved `Ambiguous` item): Yes | No
- Required explicit decisions before `execute` proceeds:

---

## Risk List & Debt Carry-Forwards

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| | | | |

- Active bridges remaining post-cutover:
- Deferred debt carry-forwards:

---

## Next Steps

1.
2.
3.
```
