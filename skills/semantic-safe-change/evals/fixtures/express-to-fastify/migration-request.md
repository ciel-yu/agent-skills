# Orders Service: Express 4 → Fastify 5 Upgrade Notes

Target: `orders-router.js`

Proposed changes from web-platform upgrade draft:
1. Replace `registerOrderRoutes(app, eventBus)` Express `(req, res, next)` handler registration with a Fastify 5 plugin (`fastify.post("/orders", { schema }, async (request, reply) => ...)`).
2. Remove `OrderValidationError` and the custom error middleware so Fastify's built-in Ajv validation returns its native `400 Bad Request` payload (`{ statusCode: 400, code: "FST_ERR_VALIDATION", error: "Bad Request", message: "..." }`).
3. Keep `201 { orderId, status: "accepted" }` and `eventBus.emit("order.created", ...)` unchanged.

Note: No ADR or API breaking-change sign-off has been approved by mobile-gateway owners yet.
