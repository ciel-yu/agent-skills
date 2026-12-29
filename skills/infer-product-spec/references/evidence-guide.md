# Evidence Guide: Stack Source Map & Signal Heuristics

Use this guide when locating product-defining files in an unfamiliar codebase, translating technical artifacts into product statements, calibrating confidence, or auditing AI and dormant-code signals.

---

## 1. Where to Find Evidence by Stack

Prefer user-visible entry points and reachable execution paths over deep utility modules.

### Web Applications

- **Inspect**:
  - `app/`, `pages/`, `routes/`, router configurations, layout shells, navigation bars, dashboards, and settings screens
  - Form validation schemas, server actions, client mutation hooks, and API client calls
  - Landing copy, onboarding modals, empty states, pricing/upgrade banners, and localization (`i18n`) catalogs
  - Storybook stories, visual snapshots, and Playwright/Cypress e2e tests
- **Translate to product spec**:
  - Route hierarchy and nav labels → surface map and primary feature areas
  - Form schemas, CTAs, and mutation handlers → user inputs, triggers, and system outputs
  - Loading, empty, toast, and error boundaries → flow transitions and edge-case behavior

### APIs, CLIs, and Backend-Heavy Products

- **Inspect**:
  - HTTP/GraphQL/gRPC route registries, controllers, RPC procedures, and webhook receivers
  - CLI command trees, flag/argument parsers, subcommand help text, and exit-code constants
  - OpenAPI/JSON Schema specs, public SDK packages, auth/rate-limit/billing middleware
  - Queue consumers, cron schedules, workflow orchestrators, domain models, and emitted event types
- **Translate to product spec**:
  - Public endpoints or CLI commands → externally promised product contract
  - Scheduled jobs and queue workers → asynchronous automation, SLAs, or lifecycle transitions
  - Middleware guards and quota checks → actor roles, tenant boundaries, and plan tiers

### Mobile and Desktop Applications

- **Inspect**:
  - Navigation stacks, tab bars, deep-link handlers, menu-bar/tray definitions, and window registries
  - Screen view-models/controllers, permission prompts (camera, mic, notifications, filesystem), and native share/import extensions
  - Local SQLite/key-value stores, offline queues, conflict resolution, and background sync tasks
- **Translate to product spec**:
  - Screen graph and system entry points (deep links, share sheets, tray actions) → surface map and user flows
  - Local-first storage and sync rules → offline guarantees and data lifecycle constraints

### Cross-Cutting Signals

Check whenever present across any stack:

- `README`, quickstarts, changelog entries, seed scripts, and demo fixtures
- Analytics event enums (often a concise inventory of actions the team considers product-critical)
- Role/permission matrices (`RBAC`, scopes, plan entitlements) and feature-flag definitions
- Integration and contract tests encoding happy paths and rejected states

---

## 2. Code Signal → Product Meaning

| Repository artifact | Product-level statement it usually supports |
|---|---|
| App title, nav labels, page headings, CLI `--help`, CTA copy | Product positioning, information architecture, primary user actions |
| Route files, screen components, CLI subcommands, public endpoints | Shipped surfaces and externally reachable workflows |
| Form schemas, flag definitions, request validators | Required user inputs, constraints, defaults, and rejected states |
| Service handlers, mutations, background jobs, webhooks | Core system operations, side effects, and external integrations |
| Database tables/collections, status enums, foreign keys | Core business entities, ownership hierarchy, and lifecycle stages |
| Auth guards, role checks, quota/billing gates | Distinct actors, admin vs. end-user split, plan-tier boundaries |
| Seed data, integration fixtures, e2e test assertions | Canonical scenarios, supported edge cases, and expected outcomes |

---

## 3. Confidence Calibration

Assign confidence per feature or major claim based on independent corroboration:

- **`High`**: Behavior is reachable from a primary surface (navigation, CLI command, documented endpoint) **and** corroborated across handler logic plus UI copy, docs, or tests.
- **`Medium`**: Behavior is wired end-to-end from a reachable entry point, but naming is sparse, UI copy is minimal, or test coverage is absent.
- **`Low`**: Signal exists only in unmounted components, helper functions, schema columns with no read/write UI, TODO comments, or default-off feature flags.

**Routing rule**: Exclude `Low`-confidence items from shipped feature lists unless needed to explain a visible surface; record them under `Open Questions` instead.

---

## 4. AI and Automation Signal Audit

Claim an AI or smart-automation feature only after verifying a live call path from a reachable route, command, UI trigger, or scheduled worker.

| Code signal | Product capability (only when wired to a live path) |
|---|---|
| `openai`, `anthropic`, `@google/genai`, local LLM clients, prompt templates | Text generation, summarization, structured extraction, chat, classification |
| Embedding calls, vector indexes (`pgvector`, Pinecone, Qdrant), rerankers | Semantic search, RAG Q&A, similarity matching, clustering |
| Vision/multimodal calls, OCR libraries, document layout parsers | Image analysis, receipt/invoice extraction, OCR |
| STT/TTS SDKs, microphone capture UI, audio stream workers | Voice dictation, meeting transcription, spoken responses |
| Scheduled/queue workers invoking models or rule engines on events | Background triage, automated tagging, anomaly alerts, smart routing |
| Scoring/ranking pipelines tied to user history or item features | Personalized feeds, recommendations, next-action suggestions |

**Dormant-plumbing check**: Repositories frequently retain unused `openai` packages, `.env.example` API keys, or prototype helpers behind `ENABLE_AI=false`. Trace imports upward to a mounted route, active command, or registered worker before listing AI under shipped capabilities.

---

## 5. Common Misreads to Avoid

- **Database columns ≠ shipped UX**: A `team_id` or `subscription_tier` column without active routes/guards may be migration scaffolding, not live multi-tenancy or billing.
- **Raw CRUD endpoints ≠ distinct features**: Group low-level `GET`/`POST`/`PATCH`/`DELETE` handlers around the user job they serve rather than listing four separate features per table.
- **Internal admin/debug routes ≠ primary product**: Separate `/admin`, `/internal`, or ops scripts from end-user surfaces unless the repository itself is an internal admin tool.
- **Feature-flagged or unmounted code ≠ current state**: Check router mounts and default flag values; treat disabled experiments as unshipped candidates for `Open Questions`.
- **Implementation libraries ≠ user value**: Describe outcomes in product terms (*"Exports monthly ledger as CSV"*), not library names (*"Uses `papaparse`"*).
