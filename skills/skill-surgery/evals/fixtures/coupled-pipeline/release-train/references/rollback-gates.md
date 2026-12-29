# Rollback Gates

- Before Stage 3 registry push: delete local tag and reset working tree.
- After partial registry push in Stage 3 or failed smoke test in Stage 4: deprecate broken version immediately and publish forward patch—never force-delete immutable registry versions.
