# Backend Handler Development Patterns

## Architecture

- **ARCH-01:** HTTP handlers in `src/handlers/` must delegate business and persistence operations to service modules in `src/services/` and must never import modules from `src/repositories/` directly.

## Code Organization

- **ORG-01:** Each handler module must export exactly one route handler function and import request/response DTO types from `src/types/` rather than declaring inline DTO interfaces inside the handler file.

## Naming & API Design

- **API-01:** Exported route handlers must be named `handle<Action><Resource>` (for example `handleCreateOrder`, `handleGetOrder`).
- **API-02:** Handlers must return `Promise<HttpResponse<T>>` with structured status codes and must never throw raw string literals.

## Idiomatic Implementation

- **IDIOM-01:** Every async service call invoked by a handler must forward `req.signal` as an `AbortSignal` option so request cancellation propagates downstream.
