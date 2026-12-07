import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteInterconnect = {
  OvertureServiceDeleteInterconnect: "OvertureService.DeleteInterconnect",
} as const;
export type XAmzTargetDeleteInterconnect =
  | (typeof XAmzTargetDeleteInterconnect)[keyof typeof XAmzTargetDeleteInterconnect]
  | (string & {});

export const xAmzTargetDeleteInterconnectSchema: EnumSchema<XAmzTargetDeleteInterconnect> =
  s.enumOf<XAmzTargetDeleteInterconnect>(XAmzTargetDeleteInterconnect);
