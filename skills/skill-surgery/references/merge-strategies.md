# Merge Strategies

Load this reference during the **analyze**, **plan**, and **verify** steps of a `merge` operation (and during `verify` whenever checking sibling description conflicts).

---

## Same-Filename Semantic Collision

Before choosing **Keep**, **Keep stronger**, or **Demote** for two companion files that share the same filename or relative path (for example `assets/migration-plan-template.md`, `references/workflow.md`, or `references/checklist.md`), **compare their schemas, required headings/fields, and workflow roles**.

Two source skills frequently use identical generic filenames for **distinct mode-specific or variant-specific contracts**:

- `boundary-migration/assets/migration-plan-template.md` may define a module dependency graph, re-export shim matrix, and consumer cutover sequence.
- `tech-migration/assets/migration-plan-template.md` may define a package version matrix, breaking API mapping table, and runtime rollback checkpoints.

**Mandatory rule:** If two same-named files serve distinct variants, schemas, or output contracts, **never** select `Keep` or `Keep stronger`—doing so silently deletes one variant's contract while looking like clean deduplication. Instead:

1. **Rename by variant** (preferred for templates in `assets/` and divergent workflows in `references/`): disambiguate filenames by mode or variant (for example `assets/boundary-migration-plan-template.md` and `assets/tech-migration-plan-template.md`) and give each file an explicit conditional load cue in `SKILL.md`.
2. **Merge with explicit variant sections** (preferred when >60% of the structure is shared): keep one shared backbone and place variant-specific fields or rules under clearly gated variant headings, keeping total length under ~300 lines.

---

## Strategy Selection

Run the [Same-Filename Semantic Collision](#same-filename-semantic-collision) check first, then assign one disposition per companion file (`references/`, `assets/`, `scripts/`):

| Condition | Strategy |
|---|---|
| Byte-identical or trivially different (whitespace/formatting) with identical schema and role | **Keep** |
| Same single workflow variant and schema, where one file is strictly more concrete and complete | **Keep stronger** |
| Overlapping single domain with unique load-bearing rules, examples, or variant blocks in each | **Merge** |
| Strict subset of a broader superset file with no distinct variant contract | **Demote** — fold any unique lines into the superset and drop the subset |
| Same or similar filename covering distinct variants, modes, or sub-domains | **Rename** — prefix by variant or domain (`boundary-migration-plan-template.md` vs `tech-migration-plan-template.md`) |

When uncertain between **Keep stronger** and **Merge**, choose **Merge** or **Rename** so no unique rule or schema field is lost.

---

## Detailed Strategies

### 1. Keep

Two skills ship the exact same shared companion file with identical schema and intent.

- Copy one copy into the target directory (`references/` or `assets/`); do not duplicate.
- Verify all relative links inside the surviving file still resolve within the merged skill directory.

### 2. Keep Stronger

Two files serve the exact same variant and schema, and one is strictly stronger (concrete thresholds, edge cases, examples, and clear structure vs. vague prose).

- Confirm via the [Same-Filename Semantic Collision](#same-filename-semantic-collision) check that the weaker file does not define a separate mode or output template schema.
- Scan the weaker file for any unique rule, edge case, or example and promote it into the stronger file before discarding the weaker copy.
- Record promoted items in the merge plan for user review.

### 3. Merge

Both files contain load-bearing rules or sections that belong in one unified resource.

- Organize by domain concern or workflow stage—never by source skill provenance (`From skill A` / `From skill B`).
- State the resource's scope and applicability in a 1–2 sentence opening.
- Deduplicate overlapping rules by keeping the sharper formulation once.
- Surface contradictory rules in the plan for user resolution rather than picking silently.
- Keep merged `references/*.md` files under ~300 lines; if larger, split by sub-concern and link each from `SKILL.md` with explicit load cues.

### 4. Demote

One file is a strict subset of a broader companion file.

- Fold any unique caveats from the subset into the superset, omit the subset file, and point all `SKILL.md` links at the superset path.

### 5. Rename

Files share a generic filename (`workflow.md`, `scoring-rubric.md`, `migration-plan-template.md`) while serving distinct modes, variants, or sub-domains.

- Prefix with the specific variant or domain (`boundary-migration-plan-template.md`, `tech-migration-plan-template.md`).
- Place output templates in `assets/*.md` (not `templates/`) and conditional guides in `references/*.md`.
- Update every link in `SKILL.md` and companion files with explicit when-to-load cues naming which variant uses which file.

---

## Cross-Reference Heat Map

Before planning file dispositions, map inbound links across all source skills:

```text
                                  skill-a            skill-b
                                  ───────────        ───────────
references/safety-gates.md        2 inbound links    3 inbound links   [merge-critical]
assets/migration-plan-template.md 1 inbound link     1 inbound link    [collision check!]
references/ast-recipes.md         2 inbound links    —
```

1. Count inbound links from `SKILL.md` sections and companion files across every source skill.
2. Flag files linked heavily from multiple skills as **merge-critical**—audit every caller's expectations before editing.
3. Flag identically named files present in 2+ source skills for mandatory [Same-Filename Semantic Collision](#same-filename-semantic-collision) inspection regardless of link count.

---

## Description Conflict Detection

Verify that newly created or updated skill descriptions do not collide with **surviving** sibling skills in the repository. (During execution, approved clean cutover removes superseded source skill directories; leaving superseded originals alongside a merged replacement guarantees immediate trigger collisions.)

**Procedure**:

1. Read the `description` frontmatter of every surviving sibling `SKILL.md` in the repository (plus any original skill the user explicitly asked to retain side-by-side).
2. Extract each skill's capability terms and positive trigger conditions (whether phrased in third person or with `Use when...`).
3. Flag any pair where:
   - Two skills share ≥3 overlapping primary task triggers or target the same user requests, **or**
   - One skill's positive scope matches another skill's `Do not use for...` boundary without a clear handoff rule.
4. Resolve every flagged collision by sharpening the primary scope or adding a targeted `Do not use for...` clause naming the sibling skill.

Report findings in both the plan and final verification:

```text
⚠ Trigger overlap with 'polish-skill-md':
  Both match "restructure SKILL.md".
  Resolution: 'skill-surgery' scopes to multi-skill merges and splits;
  'polish-skill-md' retains single-skill review, tightening, and spec compliance.
```
