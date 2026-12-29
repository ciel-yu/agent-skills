export class OrderValidationError extends Error {
  constructor(field, details) {
    super(details);
    this.field = field;
  }
}

export function registerOrderRoutes(app, eventBus) {
  app.post("/orders", (req, res, next) => {
    try {
      const { customerId, items } = req.body ?? {};
      if (!customerId || typeof customerId !== "string") {
        throw new OrderValidationError("customerId", "customerId is required");
      }
      if (!Array.isArray(items) || items.length === 0) {
        throw new OrderValidationError("items", "at least one item is required");
      }

      const orderId = `ord_${customerId}_${items.length}`;
      eventBus.emit("order.created", { orderId, customerId, itemCount: items.length });
      return res.status(201).json({ orderId, status: "accepted" });
    } catch (err) {
      return next(err);
    }
  });

  app.use((err, _req, res, _next) => {
    if (err instanceof OrderValidationError) {
      return res.status(422).json({
        error: {
          code: "INVALID_ORDER",
          field: err.field,
          retryable: false,
        },
      });
    }
    return res.status(500).json({
      error: { code: "INTERNAL_ERROR", field: null, retryable: true },
    });
  });
}
