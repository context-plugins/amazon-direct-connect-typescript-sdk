import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteVirtualInterface = {
  OvertureServiceDeleteVirtualInterface: "OvertureService.DeleteVirtualInterface",
} as const;
export type XAmzTargetDeleteVirtualInterface =
  | (typeof XAmzTargetDeleteVirtualInterface)[keyof typeof XAmzTargetDeleteVirtualInterface]
  | (string & {});

export const xAmzTargetDeleteVirtualInterfaceSchema: EnumSchema<XAmzTargetDeleteVirtualInterface> =
  s.enumOf<XAmzTargetDeleteVirtualInterface>(XAmzTargetDeleteVirtualInterface);
