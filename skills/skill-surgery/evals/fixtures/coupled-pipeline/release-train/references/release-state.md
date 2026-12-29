# Release State Checkpoints

Shared state fields passed sequentially across Stages 1–4:

- `commit_sha`: verified in Stage 1, tagged in Stage 2, published in Stage 3
- `target_version`: computed in Stage 2, asserted in Stages 3 and 4
- `published_tarball_sha256`: recorded in Stage 3, verified in Stage 4
