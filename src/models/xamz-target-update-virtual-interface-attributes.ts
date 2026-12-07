import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateVirtualInterfaceAttributes = {
  OvertureServiceUpdateVirtualInterfaceAttributes: "OvertureService.UpdateVirtualInterfaceAttributes",
} as const;
export type XAmzTargetUpdateVirtualInterfaceAttributes =
  | (typeof XAmzTargetUpdateVirtualInterfaceAttributes)[keyof typeof XAmzTargetUpdateVirtualInterfaceAttributes]
  | (string & {});

export const xAmzTargetUpdateVirtualInterfaceAttributesSchema: EnumSchema<XAmzTargetUpdateVirtualInterfaceAttributes> =
  s.enumOf<XAmzTargetUpdateVirtualInterfaceAttributes>(XAmzTargetUpdateVirtualInterfaceAttributes);
