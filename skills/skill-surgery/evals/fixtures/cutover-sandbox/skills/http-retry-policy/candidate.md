---
name: http-retry-policy
description: 'Configure outbound HTTP client retries, idempotency guards, exponential backoff, and jitter budgets. Use when adding or auditing HTTP client retry behavior or retry storms.'
---

# HTTP Retry Policy

Audit outbound HTTP calls for idempotency safety and bounded retry budgets.

1. Retry only idempotent methods or requests carrying an idempotency key.
2. Apply capped exponential backoff with full jitter per [references/backoff-jitter.md](./references/backoff-jitter.md).
