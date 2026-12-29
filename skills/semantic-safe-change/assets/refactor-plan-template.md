# Semantic-Safe Implementation Refactor Plan

Use this template for Variant A `audit` output (or pre-implementation planning on the Full Pipeline in `execute` mode). Fill every applicable section; mark unknowns explicitly rather than leaving blanks.

---

```md
# Semantic-Safe Implementation Refactor Plan: <target module / service / subsystem>

- Date:
- Author:
- Variant: A — Implementation Refactor
- Mode: audit | execute

---

## Target Unit & Boundary

- Unit boundary (inside vs outside):
- Entry points (`L1` / `L2`):
- Observers checked (callers, runtime, persistence, downstream, users, integrators):

---

## Detected Intent

- User intent:
- Artifact intent:
- System intent:
- Confidence: high | medium | low
- Ranked evidence sources:

---

## Preservation Boundary

- Default-preserve layers: `L1 Discovery`, `L2 Shape`, `L3 Behavior`, `L4 Effects`, `L5 Failure`, `L6 Temporal`, `L7 Meaning`
- Layers allowed to change (internal mechanics only unless gated):

---

## Semantic Surface & Legacy Behavior Inventory

| ID | Layer | Observed by | Statement (true today) | Evidence | Confidence | Class | Verdict |
|---|---|---|---|---|---|---|---|
| | L1–L7 | | | | high / medium / low | Required / Relied-on incidental / Ambiguous / Dead | Preserve / Decision-required / Free-to-change |

---

## Semantic Contract Summary

- Domain purpose & canonical terms (`L7`):
- Inputs & callable shape (`L1–L2`):
- Outputs & invariants (`L3`):
- Side effects (`L4`):
- Error & retry behavior (`L5`):
- Ordering, init, & lifecycle guarantees (`L6`):
- Known ambiguities:

---

## Replacement Seam & Bridge Plan

- Chosen seam (same-interface module / façade / adapter / branch-by-abstraction / strangler / flag):
- Why this is the smallest clean seam:
- Legacy touchpoints:
- Rollback path:

| Bridge (if any) | Type | Owner | Removal condition | Expected lifetime | Remaining callers |
|---|---|---|---|---|---|
| | | | | | |

---

## Equivalence Plan

| Preserved ID / Layer | Evidence method | Locator / command | Automation |
|---|---|---|---|
| | existing test / characterization / fixture diff / transcript | | Yes / Partial / No |

- Manual coverage rationale (if Partial/No):

---

## Gate / ADR Requirement

- Gate opened (`Decision-required` items present): Yes | No
- Blocking decisions / draft ADR summary (if Yes):

---

## Risk List & Debt Carry-Forwards

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| | | | |

- Relied-on incidental quirks preserved:
- Confirmed Dead behaviors dropped:
- Deferred debt carry-forwards:

---

## Next Steps

1.
2.
3.
```
