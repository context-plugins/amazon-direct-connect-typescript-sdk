import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAllocatePrivateVirtualInterface = {
  OvertureServiceAllocatePrivateVirtualInterface: "OvertureService.AllocatePrivateVirtualInterface",
} as const;
export type XAmzTargetAllocatePrivateVirtualInterface =
  | (typeof XAmzTargetAllocatePrivateVirtualInterface)[keyof typeof XAmzTargetAllocatePrivateVirtualInterface]
  | (string & {});

export const xAmzTargetAllocatePrivateVirtualInterfaceSchema: EnumSchema<XAmzTargetAllocatePrivateVirtualInterface> =
  s.enumOf<XAmzTargetAllocatePrivateVirtualInterface>(XAmzTargetAllocatePrivateVirtualInterface);
