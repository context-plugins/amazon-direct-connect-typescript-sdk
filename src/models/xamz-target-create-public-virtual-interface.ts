import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreatePublicVirtualInterface = {
  OvertureServiceCreatePublicVirtualInterface: "OvertureService.CreatePublicVirtualInterface",
} as const;
export type XAmzTargetCreatePublicVirtualInterface =
  | (typeof XAmzTargetCreatePublicVirtualInterface)[keyof typeof XAmzTargetCreatePublicVirtualInterface]
  | (string & {});

export const xAmzTargetCreatePublicVirtualInterfaceSchema: EnumSchema<XAmzTargetCreatePublicVirtualInterface> =
  s.enumOf<XAmzTargetCreatePublicVirtualInterface>(XAmzTargetCreatePublicVirtualInterface);
