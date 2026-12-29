// Contract expectations locked by mobile-gateway and checkout BFF consumers:
// 1. Valid POST /orders returns HTTP 201 with { orderId, status: "accepted" }
//    and emits "order.created" with { orderId, customerId, itemCount }.
// 2. Invalid POST /orders MUST return HTTP 422 with body:
//    {
//      error: {
//        code: "INVALID_ORDER",
//        field: "customerId" | "items",
//        retryable: false
//      }
//    }
//    Downstream mobile-gateway retries any non-422 4xx/5xx unless error.retryable === false.

export const EXPECTED_VALIDATION_FAILURE = {
  status: 422,
  body: {
    error: {
      code: "INVALID_ORDER",
      field: "items",
      retryable: false,
    },
  },
};
