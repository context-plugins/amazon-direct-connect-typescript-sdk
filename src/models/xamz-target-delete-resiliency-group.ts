import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteResiliencyGroup = {
  OvertureServiceDeleteResiliencyGroup: "OvertureService.DeleteResiliencyGroup",
} as const;
export type XAmzTargetDeleteResiliencyGroup =
  | (typeof XAmzTargetDeleteResiliencyGroup)[keyof typeof XAmzTargetDeleteResiliencyGroup]
  | (string & {});

export const xAmzTargetDeleteResiliencyGroupSchema: EnumSchema<XAmzTargetDeleteResiliencyGroup> =
  s.enumOf<XAmzTargetDeleteResiliencyGroup>(XAmzTargetDeleteResiliencyGroup);
