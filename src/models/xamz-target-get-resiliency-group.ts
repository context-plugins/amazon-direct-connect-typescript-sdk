import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetResiliencyGroup = {
  OvertureServiceGetResiliencyGroup: "OvertureService.GetResiliencyGroup",
} as const;
export type XAmzTargetGetResiliencyGroup =
  | (typeof XAmzTargetGetResiliencyGroup)[keyof typeof XAmzTargetGetResiliencyGroup]
  | (string & {});

export const xAmzTargetGetResiliencyGroupSchema: EnumSchema<XAmzTargetGetResiliencyGroup> =
  s.enumOf<XAmzTargetGetResiliencyGroup>(XAmzTargetGetResiliencyGroup);
