# [Project Name] - Inferred Product Spec

## 0. Document Status

- **Basis**: Current-state repository inference
- **Overall confidence**: [High / Medium / Low]
- **Primary evidence**:
  - `[path/to/file]` — [what it establishes]
  - `[path/to/file]` — [what it establishes]

---

## 1. Product Summary

### 1.1 Current-State Positioning
- **Observed**: [What repository surfaces, copy, and handlers directly show the product does]
- **Inferred**: [Plain-language synthesis of product positioning if not stated verbatim in copy/docs]

### 1.2 Primary Users / Actors
- **Observed**: [Roles, callers, or actors explicitly named in auth guards, schemas, CLI help, or UI copy]
- **Inferred**: [Likely primary audience when implied by workflows, copy, or seed data]

### 1.3 Core Job To Be Done
- [Primary outcome the actor uses this product to achieve today]

---

## 2. Surface Map

### 2.1 Shipped Entry Points
- **Surface**: [Route / screen / CLI command / public endpoint / worker trigger]
  - **Purpose**: [User or caller goal served by this surface]
  - **Actor / access**: [Public / authenticated user / admin / API key]
  - **Evidence**: `[path/to/file]`

### 2.2 Navigation / Command / API Structure
- [How surfaces are organized: nav sections, CLI subcommand tree, or API resource groups — omit if single-surface]

---

## 3. Shipped Capabilities

### Capability 1: [Capability Name]
- **Observed behavior**: [What the code concretely executes and presents]
- **Product purpose**: [Inferred or stated user problem solved]
- **Inputs / triggers**: [Form fields, CLI flags/stdin, request payload, or event trigger]
- **Outputs / state changes**: [Rendered state, stdout/response payload, persisted records, external calls]
- **Evidence**:
  - `[path/to/file]`
  - `[path/to/file]`
- **Confidence**: [High / Medium / Low]

### Capability 2: [Capability Name]
- [Repeat for each meaningful live capability; omit extra blocks for single-purpose tools]

---

## 4. End-to-End Flows

### 4.1 Primary Flow: [Flow Name]

1. **Entry**
   - Actor action: [What initiates the flow]
   - System behavior: [Initial screen, prompt, or validation]
   - Evidence: `[path/to/file]`
2. **Execution**
   - Actor action / request: [Submitted input or command]
   - System behavior: [Handler processing, persistence, external calls]
   - Evidence: `[path/to/file]`
3. **Completion**
   - Outcome: [Visible result, returned payload/exit code, or stored state]
   - Evidence: `[path/to/file]`

### 4.2 Observed Edge Cases & Constraints
- **[Constraint / error state]**: [How validation errors, empty states, retries, quotas, or failures behave (`path/to/file`)]

---

## 5. Entities and External Integrations

### 5.1 Core Entities
- **[Entity Name]**: [Role in product + key lifecycle states] — Evidence: `[path/to/file]`

### 5.2 Live External Integrations
- **[Service / Platform]**: [Product purpose in live flows] — Evidence: `[path/to/file]`
  *(State `None observed in live execution paths` if standalone.)*

---

## 6. AI & Automation Signals

Include shipped capabilities here only when wired to a live surface or active worker; otherwise state `None wired to live product surfaces` and note any dormant SDKs/flags below or in `Open Questions`.

- **Capability**: [e.g., Automated ticket classification]
  - **Product surface**: [Where users or workflows trigger/consume it]
  - **Observed evidence**: `[path/to/file]`
  - **Confidence**: [High / Medium / Low]

---

## 7. Open Questions (`Unknown` from Code Alone)

- **[Business intent / audience / pricing / threshold rationale]**: [What is visible in code (`path/to/file`) vs. what human decision or strategy remains unknown]
- **[Dormant / feature-flagged / ambiguous paths]**: [Unmounted routes, default-off flags, or unused SDK plumbing needing confirmation before deletion or inclusion]

---

## 8. Handoff Summary

- **Definitely shipped (`Observed`)**: [Concise summary of verified live behavior]
- **Best-supported reading (`Inferred`)**: [Key product-level conclusions that rely on synthesis]
- **Needs human confirmation (`Unknown`)**: [Top product/strategy questions code cannot settle]
