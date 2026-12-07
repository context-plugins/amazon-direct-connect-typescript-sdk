import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAllocateTransitVirtualInterface = {
  OvertureServiceAllocateTransitVirtualInterface: "OvertureService.AllocateTransitVirtualInterface",
} as const;
export type XAmzTargetAllocateTransitVirtualInterface =
  | (typeof XAmzTargetAllocateTransitVirtualInterface)[keyof typeof XAmzTargetAllocateTransitVirtualInterface]
  | (string & {});

export const xAmzTargetAllocateTransitVirtualInterfaceSchema: EnumSchema<XAmzTargetAllocateTransitVirtualInterface> =
  s.enumOf<XAmzTargetAllocateTransitVirtualInterface>(XAmzTargetAllocateTransitVirtualInterface);
