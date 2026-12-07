import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeVirtualInterfaces = {
  OvertureServiceDescribeVirtualInterfaces: "OvertureService.DescribeVirtualInterfaces",
} as const;
export type XAmzTargetDescribeVirtualInterfaces =
  | (typeof XAmzTargetDescribeVirtualInterfaces)[keyof typeof XAmzTargetDescribeVirtualInterfaces]
  | (string & {});

export const xAmzTargetDescribeVirtualInterfacesSchema: EnumSchema<XAmzTargetDescribeVirtualInterfaces> =
  s.enumOf<XAmzTargetDescribeVirtualInterfaces>(XAmzTargetDescribeVirtualInterfaces);
