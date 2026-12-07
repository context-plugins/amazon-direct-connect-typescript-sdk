import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAllocatePublicVirtualInterface = {
  OvertureServiceAllocatePublicVirtualInterface: "OvertureService.AllocatePublicVirtualInterface",
} as const;
export type XAmzTargetAllocatePublicVirtualInterface =
  | (typeof XAmzTargetAllocatePublicVirtualInterface)[keyof typeof XAmzTargetAllocatePublicVirtualInterface]
  | (string & {});

export const xAmzTargetAllocatePublicVirtualInterfaceSchema: EnumSchema<XAmzTargetAllocatePublicVirtualInterface> =
  s.enumOf<XAmzTargetAllocatePublicVirtualInterface>(XAmzTargetAllocatePublicVirtualInterface);
