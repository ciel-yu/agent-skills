# Apply Mode: Styling-System Mapping and UI Verification

Use this reference when implementing or restyling UI and theme code to match an existing `DESIGN.md`.

## 1. Read Both Halves of the Contract

Inspect YAML frontmatter and Markdown prose together before editing code:

- **YAML frontmatter:** exact color hexes, typography objects, spacing/radius scales, and `{path.to.token}` component bindings.
- **Markdown sections:** `Overview` (visual register and hierarchy), `Colors` (action ownership and surface pairing), `Typography` (text role assignments), `Layout` & `Shapes` (density and container vs control radii), `Components` (state transitions, borders, elevation), and `Do's and Don'ts` (prohibited combinations).

Never apply prose descriptions while approximating YAML token values, and never dump unused tokens into code if the task scopes a specific component or page.

## 2. Target the Existing Styling Surface

Detect and extend the project's active styling architecture rather than introducing a parallel theme layer:

### CSS Custom Properties

Map `DESIGN.md` tokens into the codebase's existing `:root` or theme-scope variable naming convention:

```css
:root {
  --color-primary: #1A1C1E;
  --color-accent: #B8422E;
  --radius-sm: 4px;
  --space-md: 16px;
}
```

Bind component selectors to variables (`background-color: var(--color-primary)`) rather than inlining raw hex strings.

### Tailwind v4 (`@theme` / `css-tailwind`)

Run the `css-tailwind` export command from `SKILL.md` when the CLI is available (or translate YAML scales directly when offline), then merge the resulting `@theme` custom properties into the project's existing Tailwind v4 stylesheet entry without clobbering unrelated utilities or layers.

### Tailwind v3 (`json-tailwind`)

Run the `json-tailwind` export command from `SKILL.md` when available (or map YAML scales directly), then merge colors, font families/sizes, spacing, and border radii into `theme.extend` inside `tailwind.config.*`. Preserve existing plugins, screens, and unrelated theme keys.

### Component Variants and Framework Themes

Translate `components` entries and sibling state entries into the project's component variant layer (`cva`, CSS modules, styled variants, WPF/Avalonia resource keys, or theme provider tokens):

```yaml
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
  button-primary-hover:
    backgroundColor: "{colors.accent}"
```

Keep base-to-state relationships explicit in class names, pseudo-class selectors (`:hover`, `:focus-visible`, `:disabled`), or variant props, and implement prose-only details (borders, focus outlines, shadows) from `## Components`.

## 3. Resolve Ambiguous UI Choices via Stated Register

When `DESIGN.md` permits multiple valid layout or component arrangements, choose the option matching `## Overview`:

- **Editorial:** prioritize typographic contrast, generous reading measure, and quiet surface hierarchy.
- **Utilitarian / Technical:** prioritize information density, crisp borders, alignment, and high-contrast states.
- **Playful:** allow expressive accent surfaces, pill/large radii, and energetic state feedback within token bounds.
- **Luxury / Refined:** favor restraint, generous whitespace, subtle surface shifts, and exact spacing rhythm.

## 4. Verify on the Real UI Surface

Whenever a dev server, Storybook, test runner, or preview shell is available:

- render the updated view and check responsive breakpoints touched by the change
- exercise interactive states (`hover`, `focus-visible`, `active`, `disabled`, `open`) against sibling component tokens
- inspect computed styles or console/build output to confirm zero broken CSS variables, missing font fallbacks, or runtime errors
- document any token that could not map cleanly into host constraints
