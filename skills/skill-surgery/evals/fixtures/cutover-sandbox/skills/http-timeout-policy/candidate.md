---
name: http-timeout-policy
description: 'Configure outbound HTTP connect timeouts, per-attempt read timeouts, and end-to-end deadline propagation. Use when auditing hanging HTTP calls or setting client timeout budgets.'
---

# HTTP Timeout Policy

Bound every outbound HTTP request with explicit per-attempt and overall request deadlines.

1. Set separate TCP/TLS connect timeout and response read timeout on every HTTP client.
2. Propagate incoming request budgets downstream per [references/deadline-propagation.md](./references/deadline-propagation.md).
