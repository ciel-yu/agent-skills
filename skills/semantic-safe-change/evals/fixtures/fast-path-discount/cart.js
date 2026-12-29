import { applyPromoDiscount } from "./discount.js";

export function summarizeCart(items, promoCode) {
  const subtotalCents = items.reduce((sum, item) => sum + item.priceCents * item.qty, 0);
  const { totalCents, appliedCode } = applyPromoDiscount(subtotalCents, promoCode);
  return { subtotalCents, totalCents, appliedCode };
}
