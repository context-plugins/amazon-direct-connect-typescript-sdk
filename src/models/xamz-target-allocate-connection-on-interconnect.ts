import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAllocateConnectionOnInterconnect = {
  OvertureServiceAllocateConnectionOnInterconnect: "OvertureService.AllocateConnectionOnInterconnect",
} as const;
export type XAmzTargetAllocateConnectionOnInterconnect =
  | (typeof XAmzTargetAllocateConnectionOnInterconnect)[keyof typeof XAmzTargetAllocateConnectionOnInterconnect]
  | (string & {});

export const xAmzTargetAllocateConnectionOnInterconnectSchema: EnumSchema<XAmzTargetAllocateConnectionOnInterconnect> =
  s.enumOf<XAmzTargetAllocateConnectionOnInterconnect>(XAmzTargetAllocateConnectionOnInterconnect);
