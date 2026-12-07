import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDirectConnectGateways = {
  OvertureServiceDescribeDirectConnectGateways: "OvertureService.DescribeDirectConnectGateways",
} as const;
export type XAmzTargetDescribeDirectConnectGateways =
  | (typeof XAmzTargetDescribeDirectConnectGateways)[keyof typeof XAmzTargetDescribeDirectConnectGateways]
  | (string & {});

export const xAmzTargetDescribeDirectConnectGatewaysSchema: EnumSchema<XAmzTargetDescribeDirectConnectGateways> =
  s.enumOf<XAmzTargetDescribeDirectConnectGateways>(XAmzTargetDescribeDirectConnectGateways);
