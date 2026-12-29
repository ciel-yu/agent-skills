# Deadline Propagation

- Never allow `perAttemptTimeout * maxAttempts` to exceed remaining caller deadline.
- Forward remaining budget via `grpc-timeout` or `X-Request-Deadline-Ms` and cancel in-flight sockets when caller aborts.
