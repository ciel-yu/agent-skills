---
name: review-pattern-match
description: 'Review repository, diff/PR, or selected-file code against an explicitly named development-pattern or architecture Markdown document, returning evidence-linked findings and a 0-100 dimension match score. Use only when the user specifies the governing pattern, conventions, or layering document to audit against. Do not use for generic PR or best-practices reviews without a named governing document, implied codebase conventions, ESLint/formatting checks, or code and document edits.'
---

# Review Pattern Match

Evaluate how closely code matches an explicitly specified development-pattern, conventions, or architecture Markdown document. Normalize the document into deterministic rules, halt at the Ambiguity Gate when guidance is too abstract to judge objectively, and otherwise return severity-ordered findings with a dimensioned `0-100` match score.

## Scope

- **Explicit governing document required:** Run only when the user names or supplies the controlling pattern/architecture Markdown file. If no governing document is specified, ask which document governs before reviewing.
- **Review-only:** Report alignment, divergences, and concise remediation direction. Do not edit source code or rewrite the governing pattern document unless explicitly requested as a separate step.
- **Excludes:** generic PR/code review, unwritten team habits inferred only from existing code, named industry paradigms (`clean architecture`, `SOLID`) with no governing document, and style-only linter/formatter checks.

## Pipeline

`intake → extract rules → map code evidence ──[AMBIGUITY GATE]──▶ score & format findings → deliver`

- **Fast path:** For a small diff or single file checked against a short conventions doc, extract only rules governing the touched layer or constructs rather than cataloging unrelated subsystems, while preserving evidence-strength tags, the Ambiguity Gate check, and the four-dimension score summary.

## Workflow

### 1. Identify Review Surface

Classify and state the active review surface explicitly in output—never present a partial audit as `repo`-wide:

- **`repo`:** inspect top-level directory layout, entrypoints, core modules, and representative implementations across the repository or named subsystem.
- **`diff`:** inspect changed files/hunks first; read adjacent callers, interfaces, or owners only when required to verify a documented rule.
- **`selected files`:** stay within the user-supplied files unless reading an immediate dependency is necessary to judge compliance.

### 2. Extract and Normalize Pattern Rules

Read the governing pattern document before inspecting code. Extract required structures, forbidden dependencies/practices, naming and API-shape contracts, module organization rules, and mandatory implementation idioms (ignore purely cosmetic preferences unless the document makes them structural). Convert prose into testable constraints—for example, *"handlers must not import repositories directly"* rather than *"keep modules clean and scalable."*

Normalize each rule with:

- **Rule ID:** short stable label (for example `ARCH-01`, `API-02`).
- **Pattern source:** exact quote, section heading, or concise inference note.
- **Dimension:** `Architecture`, `Code Organization`, `Naming & API Design`, or `Idiomatic Implementation`.
- **Determinism:** `deterministic` (objectively verifiable in code) or `needs clarification`.

### 3. Map Code Evidence and Tag Strength

Collect direct code evidence—module boundaries, imports and dependency direction, public signatures, file/folder placement, repeated implementation idioms, and tests only when they materially prove a pattern—and assign one evidence-strength tag per finding:

- **`Exact`:** maps to a verbatim quote or unmistakable clause.
  - *Example:* pattern states *"Handlers must depend on services, not repositories"* and `src/handlers/createOrder.ts` imports `orderRepository`.
- **`Section-level`:** maps to a clear section-level responsibility boundary without a single verbatim rule sentence.
  - *Example:* *"Layering and responsibilities"* section vs route files combining HTTP parsing, validation, and SQL persistence.
- **`Inferred`:** strongly implied by the document without an explicit statement, when still informative.
  - *Requirements:* label as `Inferred`, state the inference in one clause, lower score confidence, apply the `79` dimension cap in [references/scoring-rubric.md](./references/scoring-rubric.md), and never base the entire review on inferred rules.

### 4. Ambiguity Gate (Hard Stop)

Open the Ambiguity Gate and **stop before grading** when any of these conditions hold:

- core rules are mostly aspirational prose (`clean`, `scalable`, `modern`, `ergonomic`, `well-structured`) with no operational constraints;
- sections contradict each other on boundaries, ownership, or layering;
- the document states high-level goals without reviewable code constraints;
- the target review surface (`repo`, `diff`, `selected files`) cannot be determined from the prompt or context;
- unstated or implied rules would materially swing the score.

When opening the gate, ask only the minimum clarifying questions needed to unblock review, such as:

- Which review surface controls the score: `repo`, `diff`, or `selected files`?
- Which implied rules are mandatory versus optional preferences?
- Which conflicting section governs boundaries or ownership?
- When legacy code diverges from the new document, should untouched code be scored against the new document or excluded?

**Hard rule:** Do **not** assign a `0-100` match score or present a completed review while the Ambiguity Gate is open. Return only:

1. deterministic rules extracted so far (if any),
2. the exact ambiguous or conflicting clauses blocking objective review, and
3. the minimum clarifying questions required to proceed.

### 5. Grade Match and Format Findings

Once the Ambiguity Gate passes, load [references/scoring-rubric.md](./references/scoring-rubric.md) to order findings by severity, format each finding with the required 7-field template, and compute the `0-100` total and four dimension scores (`Architecture`, `Code Organization`, `Naming & API Design`, `Idiomatic Implementation`) after writing findings.

## Core Rules

- **Document-bound judgment:** evaluate strictly against the named document; never deduct for generic preferences absent from it.
- **Architecture over cosmetics:** prioritize boundaries, dependency flow, module responsibilities, API contracts, and mandated idioms over formatting.
- **Evidence before score:** write concrete findings first so the score summarizes observed evidence rather than replacing it.
- **One rule per finding:** keep findings terse with concrete code citations, pattern linkage, and one-sentence remediation.

## Deliverables

When the Ambiguity Gate passes, return:

1. **Findings** — ordered by severity using the 7-field template in [references/scoring-rubric.md](./references/scoring-rubric.md), or an explicit **No findings** statement when all applicable rules pass.
2. **Match Score** — `0-100` total, four dimension scores with one-line justifications, confidence (`High`, `Medium`, `Low`), and any explicit weight adjustments.
3. **Coverage Notes** — active surface (`repo`, `diff`, `selected files`), inspected vs uninspected scope, and `Exact` vs `Inferred` reliance.
4. **Open Questions** — only residual questions that would materially change the score or recommendation.

## Verification

- [ ] Governing pattern document and review surface (`repo`, `diff`, `selected files`) are explicitly named.
- [ ] Rules were normalized before code grading; generic unlisted best-practice nitpicks are excluded.
- [ ] Ambiguous or purely aspirational documents halt at the Ambiguity Gate with zero final score.
- [ ] Every finding includes all 7 template fields, concrete file evidence, rule linkage, and `Exact` / `Section-level` / `Inferred` tag.
- [ ] Compliant reviews state **No findings** explicitly and still report the `0-100` score, dimension breakdown, confidence, and coverage notes.
