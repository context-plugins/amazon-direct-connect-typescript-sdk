import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetConfirmPublicVirtualInterface = {
  OvertureServiceConfirmPublicVirtualInterface: "OvertureService.ConfirmPublicVirtualInterface",
} as const;
export type XAmzTargetConfirmPublicVirtualInterface =
  | (typeof XAmzTargetConfirmPublicVirtualInterface)[keyof typeof XAmzTargetConfirmPublicVirtualInterface]
  | (string & {});

export const xAmzTargetConfirmPublicVirtualInterfaceSchema: EnumSchema<XAmzTargetConfirmPublicVirtualInterface> =
  s.enumOf<XAmzTargetConfirmPublicVirtualInterface>(XAmzTargetConfirmPublicVirtualInterface);
