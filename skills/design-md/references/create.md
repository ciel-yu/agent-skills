# Create Mode: Authoring Workflow and Token Schema

Use this reference when authoring a new `DESIGN.md` from product constraints, screenshots, notes, or brand rules, or when repairing YAML frontmatter syntax.

## 1. Collect Only Token-Changing Constraints

Ask clarifying questions only when missing answers would materially change token values:

- product name, primary UI surface, and target users
- visual register (`editorial`, `utilitarian`, `technical`, `playful`, `luxury`, `organic`, `brutalist`)
- mandatory brand hex colors, typefaces, or reference interfaces to match or avoid
- target accessibility contrast tier (for example WCAG AA `4.5:1` body text / `3:1` large text and controls, or AAA)

When constraints are sparse, choose one coherent direction and record the assumption in `## Overview`.

## 2. Canonical YAML Frontmatter Schema

Start `DESIGN.md` with YAML frontmatter defining portable values before writing prose:

```yaml
---
version: alpha
name: Product Name
description: Short visual identity summary
colors:
  primary: "#1A1C1E"
  surface: "#FAF8F5"
  surface-muted: "#F0ECE4"
  text: "#1A1C1E"
  accent: "#B8422E"
typography:
  h1:
    fontFamily: Public Sans
    fontSize: 3rem
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -0.02em
  body:
    fontFamily: Public Sans
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: 4px
  md: 8px
spacing:
  sm: 8px
  md: 16px
  lg: 24px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 12px
  button-primary-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
---
```

### Valid Token Shapes

- **Color:** sRGB hex string (for example `"#B8422E"`). Keep alpha suffixes only when translucency is an intentional reusable token.
- **Dimension:** number plus unit (`48px`, `1rem`, `-0.02em`).
- **Spacing:** dimension or bare number (`16px`, `4`).
- **Reference:** `{path.to.token}` pointing to an existing token key.
- **Typography object:** supports `fontFamily`, `fontSize`, `fontWeight`, `lineHeight`, `letterSpacing`, `fontFeature`, and `fontVariation`.

### Allowed Component Properties and States

Use **only** these supported component properties under `components.<name>`:

- `backgroundColor`
- `textColor`
- `typography`
- `rounded`
- `padding`
- `size`
- `height`
- `width`

Schema invariants:

- Include `colors.primary` whenever `colors` is present.
- Include `typography` tokens whenever `colors` is present.
- Reference base tokens (`"{colors.primary}"`, `"{rounded.sm}"`) inside `components` instead of duplicating raw hex or scale values.
- Represent interactive states as sibling component entries (`button-primary-hover`, `button-primary-active`, `button-primary-disabled`), never nested state objects or unsupported CSS keys (`border`, `boxShadow`, `cursor`). Put borders, shadows, and asymmetric radii in Markdown component prose.

## 3. Write the Visual Thesis

Open `## Overview` with one concrete sentence naming mood, hierarchy, and surface character:

- **Strong:** *"Archival editorial calm with dense data-tool ergonomics: warm paper surfaces, ink-heavy headings, and a single copper action accent."*
- **Weak:** *"A modern, clean, and intuitive interface with nice colors."*

## 4. Write Operational Usage Prose

Follow canonical `##` section order (`Overview`, `Colors`, `Typography`, `Layout`, `Elevation & Depth`, `Shapes`, `Components`, `Do's and Don'ts`) without duplicating section headings. Preserve existing custom sections when updating an older file.

In each section, tell implementers where tokens apply and what to avoid:

- **Colors:** assign primary action ownership, surface layering (`surface` vs `surface-muted`), text hierarchy, semantic status colors, and explicit foreground/background pairings.
- **Typography:** map type tokens to page titles, section headers, body copy, form labels, tabular data, and metadata.
- **Layout & Shapes:** specify container max-widths, dense vs generous spacing zones, and control vs card corner radii.
- **Components & Do's/Don'ts:** document state transitions, elevation cues, and concrete anti-patterns (such as using accent fills on non-interactive badges).

## 5. Validate

Run the `lint` command from `SKILL.md` (or perform manual YAML parse, `{path.to.token}` resolution, component-property whitelist, heading uniqueness, and WCAG contrast checks when offline). Fix all errors and resolve warnings for missing typography, broken references, low-contrast pairs, and orphaned colors before delivery.
