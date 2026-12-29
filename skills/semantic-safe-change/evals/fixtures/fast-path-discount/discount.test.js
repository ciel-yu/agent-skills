import test from "node:test";
import assert from "node:assert/strict";
import { applyPromoDiscount } from "./discount.js";
import { summarizeCart } from "./cart.js";

test("normalizes whitespace/case and floors 10% discount cents", () => {
  assert.deepEqual(applyPromoDiscount(999, " save10 "), {
    totalCents: 900,
    appliedCode: "SAVE10",
  });
});

test("enforces minimum subtotal threshold on TAKE250 and ignores unknown codes", () => {
  assert.deepEqual(applyPromoDiscount(999, "take250"), {
    totalCents: 999,
    appliedCode: null,
  });
  assert.deepEqual(summarizeCart([{ priceCents: 600, qty: 2 }], "TAKE250"), {
    subtotalCents: 1200,
    totalCents: 950,
    appliedCode: "TAKE250",
  });
  assert.deepEqual(applyPromoDiscount(1200, "UNKNOWN99"), {
    totalCents: 1200,
    appliedCode: null,
  });
});

test("throws RangeError NEGATIVE_SUBTOTAL on negative amounts", () => {
  assert.throws(() => applyPromoDiscount(-1, "SAVE10"), {
    name: "RangeError",
    message: "NEGATIVE_SUBTOTAL",
  });
});
