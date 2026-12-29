# Backoff and Jitter Rules

- Max attempts: 3 total (initial request + 2 retries) unless batch background worker.
- Delay formula: `random(0, min(capMs, baseMs * 2 ** attempt))`.
- Never retry HTTP `400`, `401`, `403`, `404`, or `422`.
