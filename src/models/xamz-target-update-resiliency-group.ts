import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateResiliencyGroup = {
  OvertureServiceUpdateResiliencyGroup: "OvertureService.UpdateResiliencyGroup",
} as const;
export type XAmzTargetUpdateResiliencyGroup =
  | (typeof XAmzTargetUpdateResiliencyGroup)[keyof typeof XAmzTargetUpdateResiliencyGroup]
  | (string & {});

export const xAmzTargetUpdateResiliencyGroupSchema: EnumSchema<XAmzTargetUpdateResiliencyGroup> =
  s.enumOf<XAmzTargetUpdateResiliencyGroup>(XAmzTargetUpdateResiliencyGroup);
