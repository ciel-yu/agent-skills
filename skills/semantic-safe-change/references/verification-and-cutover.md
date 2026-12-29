# Consumer Tracing, Equivalence Verification, and Cutover

Use this reference to group consumers into migration cohorts, prove preserved `L1–L7` properties with concrete evidence, and execute or roll back cutover safely.

---

## 1. Consumer Tracing and the 4-Cohort Model

Before moving boundaries, retiring shims, or migrating technology surfaces, trace **every** observer path — not just static `import` statements:

- Direct static imports, barrel re-exports, and `package.json` `exports` / `typesVersions` maps
- Dynamic `import()`, `require()`, lazy loaders, and framework file-system routing conventions
- Dependency injection tokens, plugin/provider registries, event buses, and string-keyed config files
- Code generators, OpenAPI/GraphQL/Protobuf bindings, ORM migrations, and build scripts (`tsconfig`, bundler aliases)
- Tests, snapshots, and documentation snippets that lock discovery paths or error/output shapes

Use deterministic search first (`rg`, `ast-grep`, LSP references, target-version type-check, dependency-graph queries, or `codemod --dry-run`) to establish exact counts.

### Standardized 4-Cohort Migration Order

Group affected consumers by blast radius and coupling. Always migrate **inner-to-outer** (`A → B → C → D`), verifying stability before advancing to the next cohort. **Skip empty cohorts** — never pad plans or reports with empty cohort sections.

| Cohort | Scope | Risk & handling |
|---|---|---|
| **Cohort A — Isolated internal** | Leaf modules or self-contained internal callers with direct static imports and local tests. | Lowest risk. Migrate first to validate the new path or codemod on real callers. |
| **Cohort B — Shared internal** | Cross-module internal services, shared domain helpers, or high-fan-in internal packages. | Medium risk. Migrate after Cohort A passes; run downstream internal suites. |
| **Cohort C — Indirect, generated, or dynamic** | Runtime registries, DI containers, config-driven loaders, barrel indirections, codegen outputs, build tooling. | Tooling/runtime risk. Update templates/configs alongside generated artifacts; run runtime smoke/init checks. |
| **Cohort D — External or published boundary** | Public package exports, HTTP/RPC/CLI surfaces, webhooks, persisted schemas, cross-repo or third-party consumers. | Highest risk. Protect with a tracked compatibility bridge ([strategies-and-bridges.md](./strategies-and-bridges.md)) or stop at the Gate ([surface-and-delineation.md](./surface-and-delineation.md)) if breaking. |

---

## 2. Equivalence Verification Mapped to `L1–L7`

Code review or "types compile" alone is never equivalence proof. Every surface element with verdict `Preserve` (`Required` or `Relied-on incidental`) must map to at least one concrete check.

| Preserved layer | What to compare (old vs new) | Concrete evidence methods |
|---|---|---|
| **L1 Discovery** | Old/bridged and new import paths, package exports, routes, DI/registry resolution | Import-resolution smoke test through both new path and re-export shim; route/CLI dispatch check |
| **L2 Shape** | Exported symbol names, parameter defaults, return types, nullability, `instanceof` / schema parity | `tsc`/type-check, JSON Schema/OpenAPI diff, public symbol export assertion |
| **L3 Behavior** | Return values, branch outcomes, boundary/edge-case calculations, domain invariants | Existing unit/integration suites, characterization tests on edge inputs, fixture input→output diffs |
| **L4 Effects** | DB writes, outbound HTTP/RPC calls, emitted events, cache keys/TTLs, resource cleanup | Spy/mock call assertions, test-DB state comparison, event-bus transcript diff |
| **L5 Failure** | Thrown error classes, HTTP status codes, error body fields/codes, retry/timeout/partial-failure behavior | Negative-path tests, error-serializer transcript diff, fault-injection test |
| **L6 Temporal** | Module-load registration/init side effects, middleware/hook execution order, idempotency, transactions | Fresh-process bootstrap test importing via real entry point, execution-order trace assertion |
| **L7 Meaning** | Domain state transitions, canonical field/event names, ownership invariants | End-to-end scenario tests, contract/snapshot assertions on domain payloads |

### Evidence Preference Order

Select the strongest practical check (combine `>= 2` methods when blast radius spans `Cohort B–D`):

1. **Existing automated tests** that already lock the contract or domain rules
2. **Characterization tests** written against the *current* implementation before cutover (including `Relied-on incidental` quirks)
3. **Type-checker and schema validators** (`L2` structural guarantees)
4. **Fixture-based before/after diffing** running identical corpus inputs through legacy and new paths
5. **Protocol/API/CLI transcript diffs** comparing status codes, headers, error bodies, and event sequences
6. **Golden-output / snapshot comparisons**
7. **Minimal runtime driver / fresh-process smoke check** exercising real `L1` discovery and `L6` initialization
8. **Structured manual scenario matrix** covering happy path, boundaries, edge cases, failure modes, and compatibility cases — *must explicitly state why automation was impractical*

### Acceptance Bar and Non-Goals

- **Acceptance bar:** Every `Preserve` element has passing evidence; every `Relied-on incidental` element is either proven preserved or retired via a Gate record; intentional `L1–L2` changes (Variant B/C) are documented. If any preserved item lacks evidence, state **"equivalence not yet proven"** rather than claiming completion.
- **Do not preserve blindly:** Do not copy confirmed `Dead` branches, unverified bugs with zero observer reliance, or retired Variant C syntax quirks into the new code — classify them in Phase B and drop what is proven `Dead`.

```md
## Equivalence Evidence Summary
| Preserved ID / Layer | Old path checked | New path checked | Evidence method & locator | Status |
|---|---|---|---|---|
| L5.validateOrder | Express error mw | Fastify `setErrorHandler` | `orders.test.ts` (`422` + `{ code, details }`) | Pass |
```

---

## 3. Cutover and Rollback Checklists

Skip multi-cohort ceremony on the **Fast Path** (single-package, `<= 5` callers, static imports, passing tests); still verify equivalence and clean rollback locally. On the **Full Pipeline**, run these four stages in order:

### Pre-Cutover (Hard Stop if Incomplete)
- [ ] Every `Preserve` element across active layers (`L1–L7`, `L2–L7`, or `L3–L7`) has passing equivalence evidence.
- [ ] Zero `Decision-required` or `Ambiguous` items remain unresolved at the Gate.
- [ ] Non-empty caller cohorts (`A–D`) are either migrated in inner-to-outer order or covered by a tested compatibility bridge.
- [ ] Every active compatibility bridge records **owner**, **removal condition**, **expected lifetime**, and **remaining callers**.
- [ ] Legacy path or git/config revert path remains intact for immediate rollback.

### Cutover
- [ ] Switch active cohort(s) or boundary routing to the new implementation.
- [ ] Verify `L3` outputs, `L4` side effects, `L5` error responses, and `L6` startup/ordering under representative execution.
- [ ] Keep legacy code or compatibility bridges reachable until observation confirms stability.
- [ ] Update build/CI scripts or deprecation notices where Variant B/C entry points changed.

### Post-Cutover & Residue Accounting
- [ ] Remove legacy modules, old dependencies (Variant C), and compatibility bridges whose `Remaining callers` count has reached zero.
- [ ] Update affected ADRs, package exports, and contract docs to match the live path.
- [ ] Explicitly report **residual debt and carry-forwards**: active bridges still awaiting outer cohorts, `Relied-on incidental` quirks carried forward, and deferred cleanup items.

### Rollback Triggers and Recovery
Trigger immediate rollback if the new path produces unexpected `L3` outputs, missing/duplicate `L4` side effects, altered `L5` error contracts, broken `L6` init order, or downstream failures from premature bridge removal:

1. **Revert routing:** point callers or compatibility facade back to the legacy implementation (or re-enable the removed bridge).
2. **Confirm recovery:** verify legacy tests/health checks pass and side effects normalize.
3. **Record delta:** capture the exact input, path, or cohort that broke equivalence as a new `L1–L7` surface element.
4. **Re-prove before retry:** add a regression/characterization test for the missed behavior before attempting cutover again.
