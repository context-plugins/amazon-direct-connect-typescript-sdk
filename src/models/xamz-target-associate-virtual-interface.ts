import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAssociateVirtualInterface = {
  OvertureServiceAssociateVirtualInterface: "OvertureService.AssociateVirtualInterface",
} as const;
export type XAmzTargetAssociateVirtualInterface =
  | (typeof XAmzTargetAssociateVirtualInterface)[keyof typeof XAmzTargetAssociateVirtualInterface]
  | (string & {});

export const xAmzTargetAssociateVirtualInterfaceSchema: EnumSchema<XAmzTargetAssociateVirtualInterface> =
  s.enumOf<XAmzTargetAssociateVirtualInterface>(XAmzTargetAssociateVirtualInterface);
