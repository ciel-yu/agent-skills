---
name: design-md
description: 'Create, extract, apply, and review DESIGN.md UI design-system contracts containing YAML design tokens and Markdown usage rules. Use when authoring a DESIGN.md from brand or product constraints, extracting current-state UI tokens from Web/XAML/native code, mapping DESIGN.md tokens into CSS variables or Tailwind/framework themes, or linting, diffing, and auditing DESIGN.md files for broken references and contrast regressions. Do not use for software architecture, system-design, or RFC DESIGN.md documents, UI or CSS edits unrelated to a DESIGN.md contract, freeform visual redesigns during extraction, or SKILL.md files.'
---

# DESIGN.md Lifecycle

Create, extract, apply, and review `DESIGN.md`: an agent-readable UI design contract pairing portable YAML design tokens with operational Markdown usage rules.

## Scope

- Covers UI design-system `DESIGN.md` files across token authoring, current-state code extraction, theme/UI implementation, and readiness or regression review.
- Excludes software architecture, distributed-systems, or technical RFC documents named `DESIGN.md`. If a target file documents system architecture rather than UI tokens and visual usage rules, stop and report the scope mismatch instead of applying UI token checks.
- Excludes `DESIGN.md`-independent UI styling, unrequested visual redesigns during extraction, and `SKILL.md` authoring or polishing.

## Operating Modes

| Mode | Trigger condition | Output |
|---|---|---|
| `create` | Author a new design contract from product constraints, screenshots, notes, or brand rules. | `DESIGN.md` with exact YAML tokens, visual thesis, and usage prose. |
| `extract` | Existing UI code, theme resources, or rendered surfaces are the source of truth. | Current-state `DESIGN.md` with `Observed` and `Inferred` rationale labeled. |
| `apply` | Change UI or theme code to implement an existing `DESIGN.md`. | Styling-system token mapping plus verified UI edits. |
| `review` | Validate, lint, audit, or diff `DESIGN.md` files without unrequested edits. | Severity-ordered findings (or explicit **No findings**) plus check status. |

When a request spans multiple modes, execute in dependency order: `create` or `extract` → `review` → `apply`.

## Pipeline

`intake → select mode ──[MODE GATE]──▶ load mode reference → execute → verify → deliver`

- **MODE GATE:** Determine the active mode from explicit user intent and repository evidence before creating or editing `DESIGN.md` or UI files. When multiple modes are plausible (for example, `DESIGN.md` and CSS diverge without stating which is authoritative), stop and ask one concise mode-selection question before editing.
- **Lightweight path:** For a narrow task—such as updating a single token value, wiring one new CSS variable, or running a quick `lint` or `diff` check—confirm the mode gate and run only the affected check instead of full multi-section authoring or full-app audit ceremony:
  - verify sRGB hex syntax (`"#RRGGBB"`), dimension units, and `{path.to.token}` resolution on touched keys;
  - keep interactive states as sibling component entries (`button-primary-hover`) without duplicating raw values;
  - check WCAG AA contrast (`4.5:1` body text, `3:1` large text and UI controls) on changed foreground/background pairs;
  - run `lint` or `diff` (or manual equivalent) on the touched contract only.

## Execution

Load only the single reference file matching the active mode:

1. **Create:** [references/create.md](./references/create.md) — when authoring a new `DESIGN.md` or checking the canonical YAML token schema and allowed component properties.
2. **Extract:** [references/extract.md](./references/extract.md) — when inventorying and normalizing tokens from Web CSS/Tailwind, WPF XAML, Avalonia AXAML, or native UI code.
3. **Apply:** [references/apply.md](./references/apply.md) — when mapping `DESIGN.md` tokens into CSS custom properties, Tailwind v3/v4, component state variants, or theme providers.
4. **Review:** [references/review.md](./references/review.md) — when running readiness checks, mapping lint diagnostics, auditing usage prose, or diffing `DESIGN.md` revisions.

### CLI Commands

Use `@google/design.md` when available in the environment:

```bash
npx @google/design.md lint DESIGN.md
npx @google/design.md diff before.md after.md
npx @google/design.md export --format css-tailwind DESIGN.md
npx @google/design.md export --format json-tailwind DESIGN.md
```

If the CLI is unavailable or the path differs, adjust paths or run the equivalent manual schema, reference, contrast, diff, and mapping checks defined in the active mode reference and report the manual fallback explicitly.

## Core Rules

- **Preserve exact values.** Keep exact sRGB hex colors, dimensions, typography values, and `{path.to.token}` references; never approximate.
- **Map into the host styling system.** Target the project's existing CSS variables, Tailwind config/`@theme`, XAML dictionaries, or theme provider without creating a parallel theme layer.
- **Never redesign during `extract`.** Document observed values faithfully, preserve clear project token names, and label inferred intent as `Inferred`.
- **Treat `DESIGN.md` as single contract.** YAML frontmatter defines portable token values; Markdown prose defines role hierarchy, placement, and prohibited combinations.
- **Write operational prose.** Specify which tokens govern actions, surfaces, typography roles, spacing density, and states; avoid generic filler such as `modern`, `clean`, or `intuitive`.
- **Follow canonical section order.** Prefer `Overview`, `Colors`, `Typography`, `Layout`, `Elevation & Depth`, `Shapes`, `Components`, `Do's and Don'ts`; keep useful custom sections and never duplicate headings.
- **Check contrast early.** Verify foreground/background pairings on surfaces and interactive states; flag or replace low-contrast combinations when valid tokens exist.

## Deliverables

### `create`

- `DESIGN.md` with valid YAML frontmatter and canonical Markdown usage sections
- brief rationale and explicit assumptions that shaped token choices
- CLI `lint` output or manual check summary

### `extract`

- current-state `DESIGN.md` grounded in existing UI sources
- source evidence list citing inspected stylesheets, theme files, or rendered views
- `Observed` vs `Inferred` labels on rationale, plus open questions only when token values depend on them

### `apply`

- changed styling and component files mapped back to `DESIGN.md` token paths
- notes for any token or asymmetric rule that cannot map 1:1 into the host system
- UI verification summary covering rendered and interactive states when testable

### `review`

- severity-ordered findings citing token paths or Markdown sections with concrete remediations
- CLI `lint` / `diff` summary or manual fallback status
- explicit **No findings** when all must-pass and regression checks succeed

## Verification

- [ ] Target file is a UI `DESIGN.md` contract, and the active mode passed the Mode Gate before edits.
- [ ] Only the active mode's reference file was needed (one reference read per mode).
- [ ] YAML frontmatter parses, `{path.to.token}` references resolve, and component entries avoid raw value duplicates.
- [ ] Foreground/background token pairs satisfy contrast expectations or are reported as findings.
- [ ] CLI `lint` / `diff` / `export` ran when available, or the manual fallback is stated.
- [ ] `review` edited zero files unless requested; `apply` verified real UI states when available.

## Final Standard

Deliver exact reusable YAML tokens, operational Markdown usage rules, and evidence-backed rationale without inventing unrequested design intent or parallel theme layers.
