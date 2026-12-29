---
name: infer-product-spec
description: 'Reconstruct an evidence-backed current-state Product Spec or PRD from an existing codebase by auditing routes, screens, commands, handlers, copy, schemas, tests, and docs. Use when the user asks what a shipped product currently does, needs a spec inferred from source code, or wants reverse-engineered product requirements before a refactor, migration, or rewrite. Do not use for greenfield product ideation, pure technical architecture diagrams or docs without product-behavior scope, or copyediting an existing PRD.'
---

# Infer Product Spec

Reconstruct a current-state Product Spec from an existing repository. Work evidence-first:
describe what the codebase ships today, cite concrete source paths, and never invent product
strategy, target markets, or future roadmaps unsupported by repository artifacts.

## Scope & Fast Path

- **Supported codebases**: Web apps, mobile/desktop apps, CLIs, public APIs, background
  services, and multi-surface monorepos.
- **Fast path**: For small or single-purpose utilities (fewer than ~10 source files or 1–2
  commands/endpoints), audit entry points directly and omit inapplicable template subsections
  rather than inventing extra surfaces or artificial feature splits.
- **Adjacent routing**: Route greenfield product ideas and new feature scoping to
  `product-spec-builder`.

## Resources

Load on demand:

1. **Stack source map & signal heuristics**: [references/evidence-guide.md](./references/evidence-guide.md) —
   load when locating user-visible surfaces in an unfamiliar stack, calibrating confidence
   levels, auditing AI/automation signals, or filtering common code misreads.
2. **Output template**: [assets/inferred-product-spec-template.md](./assets/inferred-product-spec-template.md) —
   load before drafting `<project-name>-Inferred-Product-Spec.md`.

## Extraction Workflow

`Source Audit → Evidence Ledger → Shape & Flow Reconstruction ──[Sufficiency Gate]──▶ Generate Spec`

### 1. Audit authoritative product surfaces

Start with shipped, user-facing entry points before reading deep implementation helpers:

- README, user docs, demo scripts, screenshots, Storybook stories, and integration/e2e tests
- App shells, navigation menus, route registries, screen stacks, and primary views
- CLI command parsers and `--help` strings, OpenAPI specs, public RPC routers, and webhooks

### 2. Build an evidence ledger

Capture strong signals before writing prose, keeping literal observation separate from meaning:

| Source Path | Observed Behavior | Product Meaning | Certainty |
|---|---|---|---|
| `src/routes/reminders.ts` | `POST /reminders` emails overdue client via Postmark | Automated overdue invoice follow-up | `High` (`Observed`) |
| `src/app.tsx` | Tagline mentions "solo studios" | Targets freelancers / small agencies | `Medium` (`Inferred`) |
| `src/schema.ts` | `FREE_MONTHLY_REMINDER_CAP = 5`, unused `proTier` | Pricing/tier strategy rationale unknown | `Low` (`Unknown` → Open Question) |

### 3. Reconstruct core product shape

Synthesize ledger entries into product primitives:

- **Actors and roles**: Preserve every distinct actor enforced by auth guards, role enums, or
  separate surfaces (e.g., workspace member, billing admin, webhook caller) rather than
  collapsing them into one generic persona.
- **Core entities and states**: Map persisted schemas, status enums, and state transitions to
  domain objects.
- **Shipped capabilities**: Group routes, views, commands, and background jobs into
  user-meaningful capabilities rather than mirroring folder names or raw CRUD tables.
- **External integrations**: Include third-party APIs or platforms only when wired into active
  execution paths.

### 4. Reconstruct end-to-end flows

Trace at least one central, reachable flow from initial trigger to completed outcome:

1. Entry surface (page route, CLI invocation, API endpoint, or scheduled job)
2. Input validation, permission or plan-tier checks, and handler/service execution
3. Resulting UI state, stdout/response payload, side effects, or persisted record state
4. Observed empty, error, retry, rate-limit, or boundary states

### 5. Separate certainty levels

Label statements consistently across the document:

- **`Observed`**: Directly verified in reachable code, UI copy, schemas, tests, or current docs.
- **`Inferred`**: Best-supported product meaning one step beyond literal code, backed by
  converging repository clues.
- **`Unknown`**: Business rationale, audience prioritization, pricing intent, or roadmap plans
  absent from source. Move every `Unknown` item to `Open Questions`.

When uncertain between two levels, downgrade certainty.

### 6. Pass the Sufficiency Gate and generate

Check every item in **Sufficiency & Verification Gate** before generating:

- **Shipped behavior clear, business intent missing**: Generate the spec and record unresolved
  intent, pricing rationale, or dead-code questions under `Open Questions`.
- **Shipped behavior itself unclear**: Run another targeted audit pass or request adjacent
  artifacts (screenshots, OpenAPI spec, deployment config, live URL) instead of guessing.
- **Output**: Format with [assets/inferred-product-spec-template.md](./assets/inferred-product-spec-template.md)
  and save as `<project-name>-Inferred-Product-Spec.md` unless the user requested inline output
  or a custom path.

## Core Guardrails

- **Shipped surfaces beat plumbing**: Reachable routes, commands, screens, and tests outweigh
  internal helper names, unused types, or unreferenced schema fields.
- **Quarantine dormant and non-end-user code**: Explicitly distinguish feature-flagged
  (default-off), deprecated, experimental, test-only, or internal-admin surfaces from live
  end-user features.
- **AI claims require live wiring**: Report an AI or automation capability only when connected
  to a reachable product surface, prompt pipeline, or active worker. Record unreferenced AI SDK
  dependencies, env vars, or disabled wrappers as dormant plumbing or `Open Questions`, never as
  shipped features.
- **Current-state language only**: Describe what the codebase ships today; never write
  prescriptive "should" requirements or invent a roadmap.

## Sufficiency & Verification Gate

- [ ] **Grounded positioning**: Plain-language current-state summary cites concrete repo paths.
- [ ] **Surfaces and actors**: Primary entry points, navigation/commands, distinct actors, and
  core entities are named with source citations.
- [ ] **Live feature inventory**: Meaningful shipped capabilities are documented (or narrow
  single-purpose scope is stated explicitly), excluding dead or default-off flagged code.
- [ ] **End-to-end flow**: At least one complete user or caller flow is traced from entry point
  to outcome with file evidence and observed edge cases.
- [ ] **Certainty discipline**: `Observed`, `Inferred`, and `Unknown` claims are separated;
  missing business rationale or strategy lives in `Open Questions`.
- [ ] **Evidence-bound AI & integrations**: External services and AI capabilities appear as
  shipped features only when wired to live execution paths.
- [ ] **Deliverable**: Saved as `<project-name>-Inferred-Product-Spec.md` (or the user's
  requested destination) using the template structure.
