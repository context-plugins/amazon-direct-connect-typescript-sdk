import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateTransitVirtualInterface = {
  OvertureServiceCreateTransitVirtualInterface: "OvertureService.CreateTransitVirtualInterface",
} as const;
export type XAmzTargetCreateTransitVirtualInterface =
  | (typeof XAmzTargetCreateTransitVirtualInterface)[keyof typeof XAmzTargetCreateTransitVirtualInterface]
  | (string & {});

export const xAmzTargetCreateTransitVirtualInterfaceSchema: EnumSchema<XAmzTargetCreateTransitVirtualInterface> =
  s.enumOf<XAmzTargetCreateTransitVirtualInterface>(XAmzTargetCreateTransitVirtualInterface);
