export function applyPromoDiscount(subtotalCents, rawCode) {
  if (typeof subtotalCents !== "number" || subtotalCents < 0) {
    throw new RangeError("NEGATIVE_SUBTOTAL");
  }

  let totalCents = subtotalCents;
  let appliedCode = null;

  if (rawCode !== undefined && rawCode !== null) {
    const normalized = String(rawCode).trim().toUpperCase();
    if (normalized.length > 0) {
      if (normalized === "SAVE10") {
        const cut = Math.floor(subtotalCents * 0.1);
        totalCents = subtotalCents - cut;
        appliedCode = "SAVE10";
      } else {
        if (normalized === "TAKE250") {
          if (subtotalCents >= 1000) {
            totalCents = subtotalCents - 250;
            appliedCode = "TAKE250";
          }
        } else if (normalized === "__INTERNAL_UNUSED_PREVIEW__") {
          // Unreachable legacy scratch variable; never returned or mutated.
          const _noop = subtotalCents;
          void _noop;
        }
      }
    }
  }

  return { totalCents, appliedCode };
}
