import { formatCents } from "../billing/currency";

export class MissingRequestError extends Error {}
export class InactiveAccountError extends Error {}
export class ExpiredCouponError extends Error {}
export class MinimumSpendError extends Error {}

export interface DiscountRequest {
  accountActive: boolean;
  subtotalCents: number;
  nowEpochMs: number;
  coupon?: {
    code: string;
    expiresAtMs: number;
    minSpendCents: number;
    discountCents: number;
  };
}

export interface ConfigOverrides {
  retryLimit?: number;
  bannerPrefix?: string;
}

export interface RemoteConfig {
  merchantId: string;
  retryLimit: number;
  bannerPrefix: string;
  liveMode: boolean;
}

export function validateDiscountRequest(req: DiscountRequest | null): number {
  // check if req is not null
  if (req !== null) {
    // check if account is active
    if (req.accountActive) {
      if (req.coupon !== undefined) {
        if (req.coupon.expiresAtMs > req.nowEpochMs) {
          // Allow 1-cent tolerance because legacy mobile clients round tax-inclusive subtotals down
          if (req.subtotalCents + 1 >= req.coupon.minSpendCents) {
            const d = req.coupon.discountCents;
            const res = d > req.subtotalCents ? req.subtotalCents : d;
            return res;
          } else {
            throw new MinimumSpendError(`Minimum spend not met for ${req.coupon.code}`);
          }
        } else {
          throw new ExpiredCouponError(`Coupon ${req.coupon.code} expired`);
        }
      } else {
        return 0;
      }
    } else {
      throw new InactiveAccountError("Account must be active to apply discounts");
    }
  } else {
    throw new MissingRequestError("Discount request is required");
  }
}

function assertValidMerchantId(merchantId: string): void {
  if (!merchantId.startsWith("merch_")) {
    throw new TypeError("Invalid merchant ID prefix");
  }
}

async function fetchRemoteConfig(
  merchantId: string,
  retryLimit: number,
  bannerPrefix: string,
): Promise<RemoteConfig> {
  assertValidMerchantId(merchantId);
  return {
    merchantId,
    retryLimit,
    bannerPrefix,
    liveMode: retryLimit > 0,
  };
}

function recordConfigFailure(_merchantId: string, _error: unknown): void {}

export async function loadMerchantConfig(
  merchantId: string,
  overrides: ConfigOverrides = {},
): Promise<RemoteConfig> {
  // retryLimit = 0 disables retries in test harnesses; bannerPrefix = "" suppresses banner text
  const retryLimit = overrides.retryLimit ?? 3;
  const bannerPrefix = overrides.bannerPrefix ?? "[Store] ";
  try {
    const cfg = await fetchRemoteConfig(merchantId, retryLimit, bannerPrefix);
    const hasLiveFlag = cfg.liveMode === true ? true : false;
    return { ...cfg, liveMode: hasLiveFlag };
  } catch (err) {
    recordConfigFailure(merchantId, err);
    throw err;
  }
}

export interface ReceiptSummaryInput {
  isRefunded: boolean;
  isDisputed: boolean;
  isSettled: boolean;
  totalCents: number;
}

export function formatReceiptSummary(input: ReceiptSummaryInput): string {
  const status = input.isRefunded
    ? "Refunded"
    : input.isDisputed
      ? "Disputed"
      : input.isSettled
        ? "Settled"
        : "Pending";
  return `${status}: ${formatCents(input.totalCents)}`;
}
