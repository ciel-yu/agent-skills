# Extract Mode: Source Discovery and Token Normalization

Use this reference when deriving a `DESIGN.md` from an existing codebase, theme package, or rendered UI. Extraction documents current state; never treat it as a visual redesign.

## 1. Locate Authoritative Style Sources

Inspect shared theme definitions before component-local overrides, keeping file paths beside every extracted value:

### Web (CSS, Tailwind, Component Libraries)

- **Inspect:** existing `DESIGN.md`, `tailwind.config.*`, `@theme` blocks, global CSS and `:root` custom properties, theme provider objects, variant helpers (`cva`, CSS modules), Storybook stories, and rendered pages.
- **Map:** CSS custom properties and Tailwind theme scales → `colors`, `typography`, `spacing`, `rounded`; reusable component variants → `components.<control>`; `:hover`, `:active`, `:disabled`, `:focus-visible` selectors → sibling state entries (`button-primary-hover`).

### WPF (XAML)

- **Inspect:** `App.xaml`, merged `ResourceDictionary` files, `Themes/Generic.xaml`, `Style` setters, `ControlTemplate` triggers, `VisualStateManager` groups, and `StaticResource` / `DynamicResource` keys.
- **Map:** `Color` and `SolidColorBrush` → `colors`; `FontFamily`, `FontSize`, `FontWeight` → `typography`; `Thickness` (`Margin`, `Padding`) → `spacing` or component `padding`; `CornerRadius` → `rounded`; `Style` / `ControlTemplate` + `VisualStateManager` states → `components` and sibling state entries.

### Avalonia (AXAML)

- **Inspect:** `App.axaml`, `Styles.axaml`, `ResourceDictionary` theme variants, `ControlTheme` definitions, and selector pseudo-classes.
- **Map:** `SolidColorBrush` and color resources → `colors`; text styles/resources → `typography`; `Thickness` → `spacing` or component `padding`; `CornerRadius` → `rounded`; `ControlTheme` and `:pointerover`, `:pressed`, `:disabled`, `:focus` selectors → `components` and sibling state entries.

### Native or Custom UI

- Inspect platform theme files, token constants, or central style structs first. When styles exist only inline across views, inventory repeated values across representative screens and cite the sampled files.

## 2. Normalize Values Without Redesigning

Convert platform-specific syntax into portable `DESIGN.md` tokens while preserving exact rendered appearance:

- **Colors:** convert RGB/HSL/ARGB/named platform colors to sRGB hex (`"#RRGGBB"`). Retain alpha only when translucency is a repeated system pattern. Merge near-duplicate colors only when they resolve to the same resource key or render identically; if unintentional drift exists (such as `#2B4C7E` vs `#2C4D7F` across legacy views), record the dominant token and note the drift in prose rather than silently inventing a third color.
- **Role naming:** keep existing project token names when clear and semantic (`primary`, `surface`, `surface-muted`, `border`, `danger`). Rename raw color keys (`blue500`) to semantic roles only when usage across controls clearly establishes the role.
- **Typography:** group repeated definitions by role (`h1`, `h2`, `body`, `label`, `caption`, `code`) with family, size, weight, and line height. Record `lineHeight` only from explicit declarations, computed styles, or documented platform defaults; never invent font pairings.
- **Spacing & Radius:** extract repeated layout gaps into a compact `spacing` scale and repeated `border-radius` / `CornerRadius` values into `rounded` (`sm`, `md`, `lg`, `full`). Keep one-off control padding on the component entry (`padding`), and describe asymmetric corner radii in `## Shapes` or `## Components` prose.
- **Components:** emit `components` entries only for repeated controls, using `{path.to.token}` references instead of raw value duplicates, sibling state entries (`button-primary-disabled`), and only the schema-supported component keys defined in [create.md](./create.md#allowed-component-properties-and-states).

## 3. Separate `Observed` Evidence from `Inferred` Rationale

Every rationale claim in `## Overview` and usage sections must distinguish fact from interpretation:

- **Observed:** directly backed by code, theme keys, or computed UI styles (for example, *"Observed: `#2B4C7E` drives primary CTA fills in `Button.tsx` and active nav indicators in `Sidebar.tsx`."*).
- **Inferred:** role or hierarchy intent deduced from usage patterns (for example, *"Inferred: cool slate surfaces reserve saturated blue exclusively for primary actions and focus rings."*).

Never fabricate brand philosophy absent from code, docs, or rendered UI, and do not silently "fix" existing low-contrast pairs—extract the actual tokens and note any contrast risk explicitly.

## 4. Assemble and Validate `DESIGN.md`

Write YAML frontmatter plus `Overview` (current-state visual thesis), `Colors`, `Typography`, `Layout`, `Shapes`, `Components`, and `Do's and Don'ts` grounded in observed conventions. Run the `lint` command from `SKILL.md` (or manual schema and reference checks when offline), fix structural formatting errors, and report warnings—such as existing low-contrast pairs or missing type roles—that require product or design decisions.
