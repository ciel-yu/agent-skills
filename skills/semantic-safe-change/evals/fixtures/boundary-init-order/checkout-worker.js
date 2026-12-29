import { formatStripeAmount } from "./payments/stripe-client.js";
import { getProvider } from "./registry.js";

export function processStripeOrder(amountCents) {
  const receiptLabel = formatStripeAmount(amountCents);
  const receipt = getProvider("stripe").charge(amountCents);
  return { ...receipt, receiptLabel };
}
