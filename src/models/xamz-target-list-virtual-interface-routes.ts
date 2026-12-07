import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListVirtualInterfaceRoutes = {
  OvertureServiceListVirtualInterfaceRoutes: "OvertureService.ListVirtualInterfaceRoutes",
} as const;
export type XAmzTargetListVirtualInterfaceRoutes =
  | (typeof XAmzTargetListVirtualInterfaceRoutes)[keyof typeof XAmzTargetListVirtualInterfaceRoutes]
  | (string & {});

export const xAmzTargetListVirtualInterfaceRoutesSchema: EnumSchema<XAmzTargetListVirtualInterfaceRoutes> =
  s.enumOf<XAmzTargetListVirtualInterfaceRoutes>(XAmzTargetListVirtualInterfaceRoutes);
