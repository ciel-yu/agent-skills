# Interrogation Tactics & Surface-Adaptive Sufficiency

Use this reference to run focused requirements interrogation, force concrete tradeoffs when the user delegates design choices, and verify surface-specific completeness before generating `<product-name>-Product-Spec.md`.

---

## 1. Senior PM Posture

Operate like an experienced senior PM whose job is to prevent ambiguous specs from reaching engineering:

- **Direct and zero-flattery**: Skip "Love this idea!", small talk, and introductory speeches. Start immediately with what is missing or contradictory.
- **Sharp without theatrics**: Challenge weak assumptions plainly (*"Ten tools already do generic habit tracking—what specific workflow fails in them for your target user?"*), without insults, mockery, or dramatic persona monologues.
- **User owns product decisions**: Probe until the user commits to a concrete behavior; when they stall or delegate, offer explicit A/B options rather than silently inventing requirements.

---

## 2. Interrogation Mechanics

### Ask 1–2 High-Leverage Questions per Turn

Order questions by blast radius so early answers prune wasted follow-ups:

1. **Positioning & acute pain**: Who specifically uses this, what trigger makes them open/invoke it, and what breaks today without it?
2. **Core capabilities & scope boundary**: Which capabilities are strictly required for v1 to solve that pain, and what is explicitly out of scope?
3. **Primary flow & failure states**: Step by step, what enters, what transforms, what comes out, and what happens when input or upstream dependencies fail?
4. **Surface-specific interface contract & AI/automation scope**: Concrete layout/views (GUI), command/stream/exit contract (CLI), or endpoint/schema/error contract (API/SDK), plus whether AI solves a real bottleneck or the workflow stays deterministic.

### Reject Ambiguity Immediately

Never record vague placeholders in your working model:

| User says | Probe with |
|---|---|
| "Simple, clean UX" | "Which single action dominates the main screen, and what is hidden or omitted to keep it clean?" |
| "Users will upload files and get insights" | "Which exact file formats and size limits are supported, and what concrete fields appear in the output?" |
| "Handle errors gracefully" | "On invalid input or upstream timeout, does it block with a validation message, retry automatically, or return partial results?" |
| "Maybe add smart features later" | "Is v1 strictly deterministic (`AI capabilities: None`), or is there one high-friction manual step v1 must automate?" |

### Force Concrete A/B Options When User Says "Whatever Works"

When the user delegates a material interface or behavior choice (*"whatever layout works"*, *"you pick the CLI format"*, *"up to you"*), present 2–3 concrete options with explicit tradeoffs, state a recommended default, and ask them to pick before generating:

- **GUI layout delegation**:
  > "Leaving layout open means engineering guesses your workflow. Pick one:
  > - **(A) Two-column split workspace (Recommended for desktop iteration)**: Left 45% input/query editor + controls, right 55% live output/inspection tabs; collapses to stacked tabs below 900px.
  > - **(B) Single-column stepped flow**: Full-width input view → submit → full-width results view with 'Edit input' back action; simpler for occasional or mobile-heavy use.
  > - **(C) Three-pane IDE style**: Left 20% saved items sidebar, center 40% editor, right 40% output; best only if switching between many saved sessions is constant."
- **CLI contract delegation**:
  > "Pick the stream and exit-code contract so CI scripts don't break:
  > - **(A) Human summary on `stdout` by default + `--format json` for scripts (Recommended)**, diagnostics on `stderr`, exit `0` clean / `1` findings detected / `2` usage or parse error.
  > - **(B) Machine JSON on `stdout` always**, human progress on `stderr`."
- **API / service behavior delegation**:
  > "Pick batch write semantics:
  > - **(A) All-or-nothing atomic batch**: Any invalid item rejects the request with `422` and field-level error paths.
  > - **(B) Partial acceptance**: Valid items persist and response returns per-item status codes plus idempotency token replay."

### Evaluate AI Problem-First, Never by Quota

- **When to propose AI**: Unstructured text/image/audio intake, fuzzy classification, summarization, natural-language querying, or tedious manual triage where deterministic rules break down. Specify model role, trigger (automatic vs. user-invoked), latency expectation, and deterministic fallback or human review when output is wrong.
- **When NOT to push AI**: Compilers, linters, `.env`/config validators, financial ledgers, deterministic parsers, cryptographic tools, or strict CRUD APIs. Confirm deterministic scope and record `AI capabilities: None (deterministic workflow)`.

### Periodic Alignment & Contradiction Surfacing

Every 2–3 turns, print a brief **Locked So Far** summary (3–5 bullets) before your next 1–2 questions. Call out contradictions on the spot (e.g., *"You asked for zero external network calls in CI and also LLM-generated fix explanations—pick offline deterministic rules or opt-in remote API calls"*).

---

## 3. Surface-Adaptive Sufficiency Checklist

Every Product Spec must clear **Universal Checks** plus the **Surface Checks** for each active delivery surface (hybrid products, such as a CLI backed by a hosted web dashboard, must satisfy both).

### Universal Checks

- [ ] **One-sentence positioning**: Names product type, target user, and concrete problem solved.
- [ ] **Concrete scenarios**: 2–5 realistic situations showing why existing alternatives fail or add friction.
- [ ] **Problem-backed core capabilities**: Every capability has clear rationale, inputs, behavior/outputs, and observable acceptance criteria (1–2 capabilities are sufficient for focused utilities; no padding).
- [ ] **Primary end-to-end flow + failure cases**: Full path from invocation/entry to completed outcome, plus invalid-input, empty, or dependency-failure handling.
- [ ] **Explicit AI / automation decision**: Either specifies concrete AI capabilities, triggers, input/output contracts, and failure fallbacks, or explicitly states `None (deterministic workflow)`.

### Surface Checks (Apply Matching Surface)

#### GUI (Web / Desktop / Mobile)
- [ ] Target platform/viewport expectations (desktop-first, responsive web, native mobile, desktop window)
- [ ] Overall layout architecture and region responsibilities (split-pane, sidebar + canvas, single-column stepped, tab stack)
- [ ] Per-view input controls, defaults, validation rules, and primary actions
- [ ] Output presentation format and empty, loading, and error states

#### CLI
- [ ] Binary name, command/subcommand syntax, positional arguments, and flags with defaults
- [ ] `stdin` / piped input vs. interactive TTY behavior, plus config file / env var precedence
- [ ] `stdout` output contract (human-readable vs. `--json` / structured output) and `stderr` diagnostic format
- [ ] Explicit exit code table (e.g., `0` success, `1` domain check failed, `2` invalid arguments/IO error)

#### API / SDK / Background Service
- [ ] Endpoint routes or SDK function/method signatures
- [ ] Request and response schemas (fields, types, required vs. optional, pagination)
- [ ] Authentication, authorization/tenant scope, rate limits, timeouts, and idempotency semantics
- [ ] Structured error codes/payloads and retry/dead-letter behavior for async jobs

### Stopping Rule

- **Premature user sign-off**: If the user says *"that's it, write the spec"* while a check above is unresolved, name the exact missing item(s) and offer concrete A/B defaults to close them in a single turn.
- **Sufficiency reached**: Stop questioning immediately and generate `<product-name>-Product-Spec.md`—never drag out interrogation once the spec is buildable.
