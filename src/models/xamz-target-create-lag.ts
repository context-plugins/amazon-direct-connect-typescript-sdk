import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateLag = {
  OvertureServiceCreateLag: "OvertureService.CreateLag",
} as const;
export type XAmzTargetCreateLag =
  | (typeof XAmzTargetCreateLag)[keyof typeof XAmzTargetCreateLag]
  | (string & {});

export const xAmzTargetCreateLagSchema: EnumSchema<XAmzTargetCreateLag> =
  s.enumOf<XAmzTargetCreateLag>(XAmzTargetCreateLag);
