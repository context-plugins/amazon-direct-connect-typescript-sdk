import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The billing mode for the LAG. */
export const BillingModeCreateLagRequest = {
  PayAsYouGo: "PayAsYouGo",
  FlatRateTier1: "FlatRateTier1",
  FlatRateTier2: "FlatRateTier2",
  FlatRateTier3: "FlatRateTier3",
  FlatRateTier4: "FlatRateTier4",
  FlatRateTier5: "FlatRateTier5",
} as const;
export type BillingModeCreateLagRequest =
  | (typeof BillingModeCreateLagRequest)[keyof typeof BillingModeCreateLagRequest]
  | (string & {});

export const billingModeCreateLagRequestSchema: EnumSchema<BillingModeCreateLagRequest> =
  s.enumOf<BillingModeCreateLagRequest>(BillingModeCreateLagRequest);
