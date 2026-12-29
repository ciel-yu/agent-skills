import test from "node:test";
import assert from "node:assert/strict";
import { processStripeOrder } from "./checkout-worker.js";

test("importing checkout-worker eagerly registers stripe provider and processes charge", () => {
  assert.deepEqual(processStripeOrder(2599), {
    status: "succeeded",
    chargedCents: 2599,
    currency: "USD",
    receiptLabel: "25.99 USD",
  });
});
