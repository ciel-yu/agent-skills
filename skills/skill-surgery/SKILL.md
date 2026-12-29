---
name: skill-surgery
description: 'Merge multiple Agent Skills into one or split an overloaded skill into focused skills while preserving companion resources, internal links, and routing accuracy. Use when consolidating overlapping skill directories or decomposing a multi-concern skill into independently invocable skills. Do not use for reviewing or tightening a single skill (use polish-skill-md), creating a brand-new skill from scratch (use skill-creator), or splitting and moving application code modules (use semantic-safe-change).'
---

# Skill Surgery

Restructure Agent Skill directories through controlled merges or splits while preserving companion resources, relative links, specification compliance, and trigger accuracy.

## Operating Modes

- **`merge`** — consolidate two or more overlapping skills into one self-contained skill.
- **`split`** — decompose a multi-concern skill into two or more independently invocable skills (or reject the split when one skill with progressive disclosure is stronger).

If target skills or desired mode are ambiguous, ask before planning.

## Pipeline

`intake → analyze → plan ──[GATE: explicit user approval]──▶ execute & cut over → verify`

Load conditional references by mode:

1. **Same-filename semantic checks, merge strategies, and description conflict detection:** [references/merge-strategies.md](./references/merge-strategies.md) — load during `analyze`, `plan`, and `verify` for `merge` (and during `verify` whenever checking sibling trigger overlap).
2. **Split signals, boundary validation, resource redistribution, and reverse trigger testing:** [references/split-heuristics.md](./references/split-heuristics.md) — load during `analyze`, `plan`, and `verify` for `split`.

## Step 1: Intake

For every source skill directory involved:

- Read `SKILL.md` completely.
- Inventory all companion files (`references/`, `assets/`, `scripts/`, `evals/`) with their roles and internal schemas.
- Map inbound and outbound internal links across `SKILL.md` sections and companion files.

Present a compact intake table:

| Skill | Description chars | Companion files | Primary workflow / scope | Cross-links |
|---|---|---|---|---|
| `<name>` | `<N>` | `<paths>` | `<summary>` | `<internal/external refs>` |

## Step 2: Analyze

### For `merge`

Load [references/merge-strategies.md](./references/merge-strategies.md) and evaluate compatibility directly across three criteria:

1. **Domain and workflow cohesion:** Do the source skills address one coherent problem space or closely related modes, rather than unrelated workflows forced together?
2. **Companion-file compatibility:** Build the cross-reference heat map and run the mandatory [Same-Filename Semantic Collision](./references/merge-strategies.md#same-filename-semantic-collision) check on any matching or similarly named paths (for example `assets/migration-plan-template.md` or `references/workflow.md`) **before** assigning `Keep` or `Keep stronger`.
3. **Routing feasibility:** Can one synthesized `description` (1–1024 chars) cover all retained intents without keyword stuffing or colliding with surviving sibling skills?

Classify compatibility as **Compatible**, **Compatible with caveats** (state specific trade-offs), or **Do not merge** (explain why keeping separate skills or tightening one skill via `polish-skill-md` is better).

### For `split`

Load [references/split-heuristics.md](./references/split-heuristics.md) and test candidate boundaries on three signals:

1. **Independent concerns:** Top-level sections and user prompts partition into workflows invoked independently rather than sequential stages of one pipeline.
2. **Size pressure beyond progressive disclosure:** `SKILL.md` exceeds ~400 lines or accumulates >6 companion files across distinct concerns even after moving reference detail out of `SKILL.md`.
3. **Routing conflict:** One `description` joins unrelated intents or triggers false positives across distinct tasks.

Validate every candidate boundary per [Validating Split Boundaries](./references/split-heuristics.md#validating-split-boundaries):

- **Cohesion:** Each proposed skill has an independent trigger context, a complete workflow (never a single stage of one sequential pipeline), and a ≤1024-char description.
- **Coupling:** `0` shared companion files/steps = clean; `1–2` = copy into each target skill to stay self-contained; `3+` shared files or sequential stage dependencies = **reject the split** and keep one skill with on-demand `references/`.
- **Discrimination:** Sub-skills have distinct primary triggers and cover the original skill's entire trigger surface with zero gaps.

Rate each boundary **clear**, **possible**, or **reject**.

## Step 3: Plan

If analysis concludes **Do not merge** or **reject**, report the evidence and recommended alternative without proposing file churn. Otherwise present a concrete restructuring plan.

### Merge plan contents

```text
Compatibility: <Compatible | Compatible with caveats> — <cohesion & routing rationale>

Cross-reference & collision map:
  <path> ← <N> links in <skill-a>, <M> in <skill-b> [merge-critical: yes/no] [schema collision: yes/no → strategy]

Target layout: skills/<target-skill>/
├── SKILL.md
├── references/
│   └── <guide>.md              [keep | keep-stronger | merge | demote | rename]
└── assets/
    └── <variant>-template.md   [templates live in assets/, never templates/]

Source & section mapping:
  <skill-a>/... + <skill-b>/... → <target-skill>/...
  SKILL.md sections: <keep | merge | move to references/ | delete>

Clean cutover:
  Remove superseded directories: skills/<skill-a>/, skills/<skill-b>/
  Update repository indexes: <README.md or catalog paths>

Description draft (≤1024 chars): "<synthesized description>"
Sibling conflict check: <✓ none | ⚠ overlap + resolution>
```

### Split plan contents

```text
Boundaries:
  <sub-skill-a>: [clear | possible] — Cohesion: ✓  Coupling: <0–2 shared>  Discrimination: ✓
  <sub-skill-b>: [clear | possible] — Cohesion: ✓  Coupling: <0–2 shared>  Discrimination: ✓

Target layout & resource mapping:
  § <sections> → skills/<sub-skill-a>/SKILL.md
  <companion-file> → <move to A | move to B | copy to both | delete confirmed orphan>

Clean cutover:
  Remove superseded directory: skills/<original-skill>/ (unless retained as narrowed target)
  Update repository indexes: <README.md or catalog paths>

Description drafts (≤1024 chars each):
  <sub-skill-a>: "<synthesized description>"
  <sub-skill-b>: "<synthesized description>"

Reverse trigger map:
  "<representative prompt 1>" → <sub-skill-a>
  "<representative prompt 2>" → <sub-skill-b>
```

## Step 4: Approval Gate

Present the intake summary, compatibility or boundary analysis, full file and cutover plan, description drafts, and verification checks.

**Hard gate: do not create, edit, move, or delete any files until the user explicitly approves the plan.** If the user requests adjustments or asks to retain an original skill side-by-side, revise the plan and re-confirm before executing.

## Step 5: Execute and Clean Cutover

Once the user explicitly approves:

1. **Create or update target skill directories** with `references/` for conditional guides and `assets/` for reusable output templates.
2. **Migrate companion files** per approved strategies in [references/merge-strategies.md](./references/merge-strategies.md) or [references/split-heuristics.md](./references/split-heuristics.md). Keep every skill self-contained—never link across sibling skill directories.
3. **Write each `SKILL.md`** with valid frontmatter (`name` matching parent directory, approved `description`), clear workflow, and explicit when-to-load cues for every bundled resource.
4. **Execute clean cutover:** Verify all target files and relative links exist, then **remove superseded original skill directories** (unless the user explicitly asked to retain them) and update repository skill indexes or catalogs (such as `README.md`) so installers and routers do not advertise duplicate colliding skills.
5. **Leave zero temporary artifacts:** Never write `migration-manifest.json`, backup files, or surgery logs inside published skill directories.

## Step 6: Verify

### Specification and structure

- [ ] `name` is 1–64 chars (`a-z`, `0-9`, `-` only; no leading, trailing, or consecutive hyphens) and matches its parent directory name.
- [ ] `description` is 1–1024 chars stating what the skill does and when to use it (concise third-person capability phrasing and `Use when...` clauses are both valid; include `Do not use for...` boundaries when near-miss overlap exists—do not force imperative phrasing or artificial negative scope on unambiguous skills).
- [ ] `SKILL.md` stays focused (well under ~500 lines), templates live in `assets/`, and every internal relative link resolves with zero orphan files or temporary manifests.
- [ ] Superseded source skill directories are removed (unless retention was explicitly requested) and repository skill indexes reflect the cutover.

### Routing and discovery

- **Description conflict detection:** Run [Description Conflict Detection](./references/merge-strategies.md#description-conflict-detection) across all surviving skills in the repository; refine descriptions if overlap remains.
- **Reverse trigger testing:** Run [Reverse Trigger Testing](./references/split-heuristics.md#reverse-trigger-testing) against representative prompts from every source skill and confirm zero routing gaps.
- **Installer discovery:** When the repository publishes via the skills CLI, confirm surviving skills register cleanly (`npx skills add "<repo-root>" --list`) with no ghost or duplicate entries.

## Core Rules

- **Gate before mutation, cut over cleanly after approval.** Never mutate before approval; never leave superseded skills behind to collide with their replacements unless explicitly requested.
- **Compare schemas before deduplicating same-named files.** Identical paths often hide variant-specific contracts—preserve both via variant rename or structured merge.
- **Synthesize descriptions; keep skills self-contained.** Write cohesive routing text rather than concatenating old descriptions, and copy shared files rather than cross-linking sibling skills.
- **Name for durable domains.** Prefer domain-centered kebab-case (`db-schema-migration`, `code-migration`) over verb-chained names (`create-and-apply-db-migration`).
