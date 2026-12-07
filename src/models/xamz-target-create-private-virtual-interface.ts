import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreatePrivateVirtualInterface = {
  OvertureServiceCreatePrivateVirtualInterface: "OvertureService.CreatePrivateVirtualInterface",
} as const;
export type XAmzTargetCreatePrivateVirtualInterface =
  | (typeof XAmzTargetCreatePrivateVirtualInterface)[keyof typeof XAmzTargetCreatePrivateVirtualInterface]
  | (string & {});

export const xAmzTargetCreatePrivateVirtualInterfaceSchema: EnumSchema<XAmzTargetCreatePrivateVirtualInterface> =
  s.enumOf<XAmzTargetCreatePrivateVirtualInterface>(XAmzTargetCreatePrivateVirtualInterface);
