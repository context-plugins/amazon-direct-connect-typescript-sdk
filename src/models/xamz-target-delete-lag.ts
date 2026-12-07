import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteLag = {
  OvertureServiceDeleteLag: "OvertureService.DeleteLag",
} as const;
export type XAmzTargetDeleteLag =
  | (typeof XAmzTargetDeleteLag)[keyof typeof XAmzTargetDeleteLag]
  | (string & {});

export const xAmzTargetDeleteLagSchema: EnumSchema<XAmzTargetDeleteLag> =
  s.enumOf<XAmzTargetDeleteLag>(XAmzTargetDeleteLag);
