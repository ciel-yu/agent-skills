# Split Heuristics

Load this reference during the **analyze**, **plan**, and **verify** steps of a `split` operation.

---

## Identifying Split Points

Prefer keeping one skill with on-demand `references/*.md` files unless distinct concerns genuinely require **independent discovery and invocation**.

### Signal 1: Independent Concerns

A skill bundles two or more workflows that users ask for independently.

**Detection**:
- Top-level `SKILL.md` sections (`##`) form 2–3 clusters with zero cross-references between clusters.
- Trigger conditions span unrelated user intents, personas, or artifacts.
- Companion files in `references/`, `assets/`, or `scripts/` partition cleanly by cluster with minimal overlap.
- **Counter-signal (single sequential pipeline):** If sections represent ordered stages of one end-to-end workflow (`preflight → version → publish → verify`) where later stages consume earlier stages' outputs, that is **one pipeline skill**, not four separate skills—keep one skill and move stage-specific depth into `references/`.

**Boundary rating**:
- **Clear** — independent user-invocable workflows with 0 shared companion files.
- **Possible** — independent user-invocable workflows sharing 1–2 companion files.
- **Reject** — sequential stages of one pipeline, fuzzy topic clusters, or 3+ shared companion files.

### Signal 2: Size Pressure Beyond Progressive Disclosure

The skill remains overloaded even after moving reference material out of `SKILL.md`.

**Thresholds**:
- `SKILL.md` exceeds ~400 lines after trimming generic prose.
- More than 6 companion files serving multiple distinct workflows.
- Subsections inside `SKILL.md` each define their own intake, workflow, and verification checklist.

Size alone never justifies a split. If one coherent workflow simply has deep reference material, extract `references/*.md` files instead (`polish-skill-md`).

### Signal 3: Routing Conflict

One `description` tries to route across unrelated task classes.

**Symptoms**:
- `description` chains 3+ unrelated task domains with `or`.
- `description` approaches the 1024-character ceiling despite concise phrasing.
- Near-miss prompts for task A activate instructions built around task B, or `Do not use for...` exclusions outgrow positive triggers.

---

## Validating Split Boundaries

Every proposed target skill must pass all three checks before proposing a split:

### Cohesion Check

1. **Independent invocation:** Users realistically ask for this skill's task on its own, without needing the sibling sub-skills to complete the job.
2. **Complete workflow:** The sub-skill owns a full intake-to-verification loop rather than an isolated phase of a parent pipeline.
3. **Standalone routing:** Its `description` (≤1024 chars) states what it does and when to use it clearly on its own.

If any candidate fails cohesion, fold it back into its sibling or reject the split.

### Coupling Check

For every pair of proposed sub-skills, count:

- Shared companion files (`references/`, `assets/`, `scripts/`) required by both.
- Cross-section dependencies where workflow A requires state or artifacts defined in workflow B.
- Duplicated pipeline gates or shared validation scripts.

**Decision rule**:
- **0 shared items** → clean split.
- **1–2 shared files** → acceptable if workflows are genuinely independent; copy shared files into each target skill so every skill stays self-contained.
- **3+ shared items or sequential stage coupling** → **reject the split**. Recommend keeping a single skill and using `references/` with explicit load cues.

### Description Discrimination Check

1. No two resulting skills share the same primary trigger phrase.
2. Where sibling sub-skills touch adjacent tasks in the same domain (for example schema DDL vs. query plan tuning), each includes a targeted `Do not use for...` boundary pointing to its sibling.
3. Together, the resulting descriptions cover 100% of the original skill's intended user requests with zero routing gaps.

---

## Companion File Redistribution

Assign every file in `references/`, `assets/`, `scripts/`, and `evals/`:

| Condition | Action |
|---|---|
| Referenced only by sections moving to sub-skill A | Move to `sub-skill-a/` (preserving `references/` or `assets/` subdirectory) |
| Referenced by independent workflows in both A and B (≤2 files) | Copy full file to both directories (unless cleanly splittable along the same boundary) |
| Output template used by one sub-skill | Move to that sub-skill's `assets/*.md` (migrate out of `templates/` if legacy) |
| Unreferenced orphan file | Flag in the plan for explicit user confirmation before deleting |

Never create relative links reaching outside a skill's own directory (`../other-skill/...`).

---

## Reverse Trigger Testing

Verify that the resulting skills partition the original skill's trigger surface cleanly with zero dropped intents.

**Procedure**:

1. Collect 4–6 representative user prompts spanning every distinct capability of the original skill.
2. Route each prompt against the surviving skills' `description` fields.
3. Confirm each prompt matches exactly one intended target skill—neither matching zero skills (coverage gap) nor matching multiple sibling skills equally (ambiguity).

**Example**:

```text
Original skill: db-ops (schema migrations + query performance tuning)

Prompt 1: "Add a nullable tenant_id column to invoices with a zero-downtime backfill and rollback plan"
Expected target: db-schema-migration
Result: ✓ matches DDL changes, expand/contract backfills, and migration rollback; excluded from db-query-tuning

Prompt 2: "Inspect this Postgres EXPLAIN ANALYZE output and fix the sequential scan on orders"
Expected target: db-query-tuning
Result: ✓ matches execution plan analysis and index tuning; excluded from db-schema-migration

Prompt 3: "Check whether adding this foreign key will take an ACCESS EXCLUSIVE lock on users"
Expected target: db-schema-migration
Result: ✓ lock impact during DDL belongs to db-schema-migration; ensure lock/DDL terms appear in its description
```

If any prompt falls through or triggers both sub-skills, tighten the descriptions or reconsider the split boundary before completing verification.
