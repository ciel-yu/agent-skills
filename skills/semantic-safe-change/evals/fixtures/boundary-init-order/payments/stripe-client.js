import { registerProvider } from "../registry.js";

export function formatStripeAmount(amountCents) {
  return `${(amountCents / 100).toFixed(2)} USD`;
}

// Side effect on module load: registers the stripe provider into the shared registry.
registerProvider("stripe", {
  charge(amountCents, currency = "USD") {
    return {
      status: "succeeded",
      chargedCents: amountCents,
      currency,
    };
  },
});
