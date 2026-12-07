import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The billing mode for the connection. */
export const BillingModeCreateConnectionRequest = {
  PayAsYouGo: "PayAsYouGo",
  FlatRateTier1: "FlatRateTier1",
  FlatRateTier2: "FlatRateTier2",
  FlatRateTier3: "FlatRateTier3",
  FlatRateTier4: "FlatRateTier4",
  FlatRateTier5: "FlatRateTier5",
} as const;
export type BillingModeCreateConnectionRequest =
  | (typeof BillingModeCreateConnectionRequest)[keyof typeof BillingModeCreateConnectionRequest]
  | (string & {});

export const billingModeCreateConnectionRequestSchema: EnumSchema<BillingModeCreateConnectionRequest> =
  s.enumOf<BillingModeCreateConnectionRequest>(BillingModeCreateConnectionRequest);
