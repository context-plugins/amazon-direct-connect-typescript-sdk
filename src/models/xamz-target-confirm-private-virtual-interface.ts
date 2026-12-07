import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetConfirmPrivateVirtualInterface = {
  OvertureServiceConfirmPrivateVirtualInterface: "OvertureService.ConfirmPrivateVirtualInterface",
} as const;
export type XAmzTargetConfirmPrivateVirtualInterface =
  | (typeof XAmzTargetConfirmPrivateVirtualInterface)[keyof typeof XAmzTargetConfirmPrivateVirtualInterface]
  | (string & {});

export const xAmzTargetConfirmPrivateVirtualInterfaceSchema: EnumSchema<XAmzTargetConfirmPrivateVirtualInterface> =
  s.enumOf<XAmzTargetConfirmPrivateVirtualInterface>(XAmzTargetConfirmPrivateVirtualInterface);
