import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListVirtualInterfaceTestHistory = {
  OvertureServiceListVirtualInterfaceTestHistory: "OvertureService.ListVirtualInterfaceTestHistory",
} as const;
export type XAmzTargetListVirtualInterfaceTestHistory =
  | (typeof XAmzTargetListVirtualInterfaceTestHistory)[keyof typeof XAmzTargetListVirtualInterfaceTestHistory]
  | (string & {});

export const xAmzTargetListVirtualInterfaceTestHistorySchema: EnumSchema<XAmzTargetListVirtualInterfaceTestHistory> =
  s.enumOf<XAmzTargetListVirtualInterfaceTestHistory>(XAmzTargetListVirtualInterfaceTestHistory);
