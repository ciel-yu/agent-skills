---
name: tech-migration
description: 'Upgrade frameworks, SDKs, or language runtimes across a codebase with staged compatibility checks. Use when migrating major dependency versions, replacing deprecated framework APIs, or upgrading runtime targets.'
---

# Tech Migration

Execute major framework, SDK, and runtime upgrades safely across incrementally verified batches.

## Workflow

1. Inventory deprecated API call sites and version constraints.
2. Fill out the upgrade plan in [assets/migration-plan-template.md](./assets/migration-plan-template.md).
3. Apply codemods or adapters batch by batch and run compatibility suites at each checkpoint.
