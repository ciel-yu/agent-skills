# Review Mode: Readiness Audit, Lint Mapping, and Regression Diffs

Use this reference when linting, validating, comparing, or auditing `DESIGN.md` files. In `review` mode, do not modify `DESIGN.md` or UI files unless the user explicitly asks for fixes.

## 1. Must-Pass Readiness Checks

Verify structural and token integrity first:

- YAML frontmatter opens the file and parses cleanly without duplicate keys.
- Every `{path.to.token}` reference resolves to a defined token.
- `colors` defines a clear `primary` role whenever color tokens exist.
- `typography` tokens are present whenever `colors` tokens exist.
- `components` entries use `{path.to.token}` references instead of duplicating raw hex or scale values, use only the schema-supported component properties defined in [create.md](./create.md#allowed-component-properties-and-states), and model states as sibling entries.
- Foreground/background pairings on surfaces and interactive components meet contrast requirements (at minimum WCAG AA `4.5:1` normal text and `3:1` large text / UI components unless stricter targets are stated).
- Markdown `##` headings contain no duplicates and follow canonical order (`Overview`, `Colors`, `Typography`, `Layout`, `Elevation & Depth`, `Shapes`, `Components`, `Do's and Don'ts`) when practical.

## 2. CLI `lint` Diagnostic Map

Run the `lint` command from `SKILL.md` when available (or run the checks in Section 1 manually when offline) and map diagnostics to actionable remediations:

| Lint code / check | Meaning and required remediation |
|---|---|
| `broken-ref` | Unresolved `{path.to.token}` reference; point to an existing token or add the missing scale entry. |
| `missing-primary` | `colors` omits `primary`; add `colors.primary` or document why the contract has no primary role. |
| `missing-typography` | `colors` exists without `typography`; define core text-role tokens (`h1`, `body`, `label`). |
| `contrast-ratio` | Low-contrast foreground/background pair; compute contrast ratio and recommend compliant token pairings. |
| `orphaned-tokens` | Defined colors or scales never referenced by components or prose roles; bind to a role or prune. |
| `missing-sections` | Core usage prose or scales omitted; add operational guidance for the missing section. |
| `section-order` | Headings out of canonical sequence; reorder `##` sections without dropping custom project sections. |

## 3. Prose Quality and Anti-Pattern Audit

Confirm that Markdown sections state a concrete visual thesis in `## Overview`, distinct palette roles, typographic hierarchy, spacing density, control vs container shapes, component state behavior, and actionable `Do's and Don'ts`.

Flag these anti-patterns:

- **Prose-only style guide:** narrative guidance with missing or approximate YAML token values.
- **Unexplained token dump:** large YAML scales with no role assignments or usage boundaries.
- **Vague filler prose:** generic adjectives (`modern`, `clean`, `sleek`, `user-friendly`) unbacked by concrete token rules.
- **Equal-weight palette:** every color treated as a competing accent with no surface vs action hierarchy.
- **Deferred accessibility:** low-contrast pairings left for "later implementation tuning."
- **Leaked implementation syntax:** framework-specific selectors or raw CSS properties stuffed into portable YAML tokens.

## 4. Revision Comparison (`diff`)

When comparing two `DESIGN.md` versions (`before.md` vs `after.md` or git revisions), run the `diff` command from `SKILL.md` (or diff parsed YAML/Markdown trees manually) and flag:

- removed or renamed tokens that break downstream `{path.to.token}` references or CSS/Tailwind mappings
- altered primary, semantic status, or interactive state colors (`hover`, `focus`, `disabled`)
- degraded foreground/background contrast ratios compared to the baseline
- newly introduced lint warnings, duplicated raw component values, or weakened prose constraints

## 5. Output Contract

Order findings by severity (**Critical / High:** broken YAML, unresolved `{...}` references, severe contrast failures, breaking token removals; **Medium:** raw value duplication in `components`, unsupported component properties, missing required sections/roles; **Low:** orphaned tokens, canonical section order, vague prose):

1. **Findings** — severity, token path or section reference, concrete issue, and concise fix recommendation.
2. **Check Status** — exact CLI commands executed and results, or explicit note that manual checks ran as fallback.
3. **Open Questions** — only questions whose answers change token values or readiness status.

When every must-pass, prose, and regression check succeeds, return an explicit **No findings** result with check status.
