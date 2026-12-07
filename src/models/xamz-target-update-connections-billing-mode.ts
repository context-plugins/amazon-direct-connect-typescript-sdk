import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateConnectionsBillingMode = {
  OvertureServiceUpdateConnectionsBillingMode: "OvertureService.UpdateConnectionsBillingMode",
} as const;
export type XAmzTargetUpdateConnectionsBillingMode =
  | (typeof XAmzTargetUpdateConnectionsBillingMode)[keyof typeof XAmzTargetUpdateConnectionsBillingMode]
  | (string & {});

export const xAmzTargetUpdateConnectionsBillingModeSchema: EnumSchema<XAmzTargetUpdateConnectionsBillingMode> =
  s.enumOf<XAmzTargetUpdateConnectionsBillingMode>(XAmzTargetUpdateConnectionsBillingMode);
