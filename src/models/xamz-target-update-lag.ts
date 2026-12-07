import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateLag = {
  OvertureServiceUpdateLag: "OvertureService.UpdateLag",
} as const;
export type XAmzTargetUpdateLag =
  | (typeof XAmzTargetUpdateLag)[keyof typeof XAmzTargetUpdateLag]
  | (string & {});

export const xAmzTargetUpdateLagSchema: EnumSchema<XAmzTargetUpdateLag> =
  s.enumOf<XAmzTargetUpdateLag>(XAmzTargetUpdateLag);
