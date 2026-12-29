# Scoring Rubric and Finding Template

Load this reference after the Ambiguity Gate passes to format findings and calculate the `0-100` pattern match score.

## 1. Severity Order and 7-Field Finding Template

Write findings **before** computing scores. Order findings from highest to lowest severity:

1. **Critical / High:** direct contradiction of a core documented rule, or architecture and dependency-direction violations.
2. **Medium:** code-organization mismatches, or naming and public API-shape mismatches.
3. **Low:** mandated idiomatic-implementation drift, or localized residual uncertainty.

Include all 7 fields for every finding (one rule violation per finding):

1. **Severity:** `High`, `Medium`, or `Low` (use `Critical` when a core architectural prohibition is broken).
2. **Title:** terse summary of the divergence.
3. **Code:** file path (and line/symbol when available) plus the concrete implementation fact.
4. **Pattern:** Rule ID plus verbatim quote, section heading, or labeled inference from the governing document.
5. **Evidence strength:** `Exact`, `Section-level`, or `Inferred` (as defined in `SKILL.md`).
6. **Why it matters:** one sentence explaining impact on the documented pattern.
7. **Suggested correction:** one sentence stating the concrete compliant change.

### Finding Anti-Patterns

- Never cite code without linking to a documented rule, or cite a rule without concrete code evidence.
- Never bundle multiple distinct rules into a single finding bullet.
- Never disguise `Inferred` conclusions as `Exact`, or cite generic "best practices" absent from the document.

## 2. Dimensions and Default Weights

Score each dimension on `0-100`, then compute the weighted `0-100` total using these default weights (summing to `100`):

| Dimension | Default weight | Scope |
|---|---:|---|
| **Architecture** | `35` | Module boundaries, dependency direction, layering, state/data ownership. |
| **Code Organization** | `25` | Directory/file placement, single-module responsibility, decomposition, surface consistency. |
| **Naming & API Design** | `20` | Identifiers, function/type signatures, error/return contracts, abstraction level. |
| **Idiomatic Implementation** | `20` | Repeated implementation idioms explicitly mandated by the document (not generic formatting). |

If the governing document overwhelmingly targets a subset of dimensions (for example, an API naming spec with zero architecture rules), state the adjusted weights explicitly before computing the total so weights still sum to `100`.

## 3. Deduction Rules and `79` Ambiguity Cap

Start each dimension at `100` (or compute weighted point deductions directly against the `0-100` total; report both dimension scores and weighted contribution clearly) and deduct by rule importance and repetition:

- **Major documented rule violated repeatedly:** `-10` to `-20` points on total match (or proportional heavy deduction on the affected dimension).
- **Major documented rule violated once:** `-6` to `-10` points.
- **Secondary documented rule violated repeatedly:** `-4` to `-8` points.
- **Secondary documented rule violated once:** `-2` to `-4` points.
- **Unresolved localized ambiguity (`79` cap):** when a dimension relies on `Inferred` judgment or localized ambiguity that did not require opening the full Ambiguity Gate, **cap that dimension's `0-100` score at `79`** (for example, max `79/100`, contributing at most `27.65/35` for `Architecture`) unless the user clarifies.

Do **not** deduct for:

- preferences, patterns, or lint rules absent from the governing document;
- cosmetic formatting unless the document explicitly defines it as a structural rule;
- code outside the declared review surface (`repo`, `diff`, or `selected files`).

## 4. Match Score Bands (`0-100`)

- **`90-100` (Strong match):** compliant across core rules; at most isolated, low-impact drift.
- **`75-89` (Generally aligned):** core pattern holds, with localized deviations or capped minor ambiguity.
- **`50-74` (Mixed match):** repeated deviations weaken the documented architecture or conventions.
- **`25-49` (Weak match):** implementation follows a substantially different pattern than documented.
- **`0-24` (Mismatch):** pervasive contradiction of core rules or negligible compliant evidence.

## 5. Confidence Rules and Score Summary Contract

Assign overall score confidence:

- **`High`:** major rules map via `Exact` clauses and the reviewed surface directly covers the governed constructs.
- **`Medium`:** conclusions rely partly on `Section-level` mapping or the reviewed surface (`diff` / `selected files`) is partial.
- **`Low`:** multiple findings rely on `Inferred` rules or localized ambiguity triggered the `79` dimension cap.

In the **Match Score** section of the deliverable, report:

- **Total score:** `<score>/100 (<Band>)` and **Confidence:** `High | Medium | Low`
- **Dimension breakdown:** one line per dimension showing `<score>/100 (weight <W>%)` plus a concise evidence-backed justification
- **Weight adjustments:** explicit note if weights changed from `35 / 25 / 20 / 20` (omit or state `Default weights` otherwise)
