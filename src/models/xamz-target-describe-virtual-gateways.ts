import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeVirtualGateways = {
  OvertureServiceDescribeVirtualGateways: "OvertureService.DescribeVirtualGateways",
} as const;
export type XAmzTargetDescribeVirtualGateways =
  | (typeof XAmzTargetDescribeVirtualGateways)[keyof typeof XAmzTargetDescribeVirtualGateways]
  | (string & {});

export const xAmzTargetDescribeVirtualGatewaysSchema: EnumSchema<XAmzTargetDescribeVirtualGateways> =
  s.enumOf<XAmzTargetDescribeVirtualGateways>(XAmzTargetDescribeVirtualGateways);
