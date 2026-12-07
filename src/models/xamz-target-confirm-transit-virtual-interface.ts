import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetConfirmTransitVirtualInterface = {
  OvertureServiceConfirmTransitVirtualInterface: "OvertureService.ConfirmTransitVirtualInterface",
} as const;
export type XAmzTargetConfirmTransitVirtualInterface =
  | (typeof XAmzTargetConfirmTransitVirtualInterface)[keyof typeof XAmzTargetConfirmTransitVirtualInterface]
  | (string & {});

export const xAmzTargetConfirmTransitVirtualInterfaceSchema: EnumSchema<XAmzTargetConfirmTransitVirtualInterface> =
  s.enumOf<XAmzTargetConfirmTransitVirtualInterface>(XAmzTargetConfirmTransitVirtualInterface);
