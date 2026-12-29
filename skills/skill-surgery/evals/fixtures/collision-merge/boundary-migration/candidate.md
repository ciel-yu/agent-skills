---
name: boundary-migration
description: 'Move symbols, files, and package boundaries across modules without breaking external consumers. Use when relocating exports, splitting packages, or untangling cyclic module imports.'
---

# Boundary Migration

Relocate module exports and package boundaries safely using staged re-export shims.

## Workflow

1. Map callers and cyclic dependencies across packages.
2. Draft the cutover plan using [assets/migration-plan-template.md](./assets/migration-plan-template.md).
3. Move definitions, add temporary barrel re-exports if required, update consumers, and remove shims.
