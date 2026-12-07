import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateInterconnect = {
  OvertureServiceCreateInterconnect: "OvertureService.CreateInterconnect",
} as const;
export type XAmzTargetCreateInterconnect =
  | (typeof XAmzTargetCreateInterconnect)[keyof typeof XAmzTargetCreateInterconnect]
  | (string & {});

export const xAmzTargetCreateInterconnectSchema: EnumSchema<XAmzTargetCreateInterconnect> =
  s.enumOf<XAmzTargetCreateInterconnect>(XAmzTargetCreateInterconnect);
