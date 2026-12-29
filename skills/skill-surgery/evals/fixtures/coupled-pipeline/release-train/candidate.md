---
name: release-train
description: 'Run end-to-end package releases from preflight checks through version calculation, artifact publishing, and post-publish smoke verification. Use when cutting a release candidate or production package release.'
---

# Release Train

Execute a single sequential release pipeline (`preflight → version → publish → smoke-verify`). Every stage reads and updates the shared release state manifest.

## Stage 1: Preflight

- Verify clean git status, CI green, and lockfile integrity.
- Initialize release state per [references/release-state.md](./references/release-state.md) and confirm abort thresholds in [references/rollback-gates.md](./references/rollback-gates.md).

## Stage 2: Version and Changelog

- Compute next version from conventional commits using [references/semver-matrix.md](./references/semver-matrix.md).
- Record computed version and tag target into [references/release-state.md](./references/release-state.md).

## Stage 3: Publish

- Verify computed tag matches [references/semver-matrix.md](./references/semver-matrix.md) and state checkpoint in [references/release-state.md](./references/release-state.md).
- Publish signed artifacts; on partial registry failure, follow [references/rollback-gates.md](./references/rollback-gates.md).

## Stage 4: Smoke Verification

- Install published version from registry, validate version parity against [references/semver-matrix.md](./references/semver-matrix.md), mark completion in [references/release-state.md](./references/release-state.md), or trigger [references/rollback-gates.md](./references/rollback-gates.md).
