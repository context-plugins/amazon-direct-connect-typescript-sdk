import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDirectConnectGatewayAssociations = {
  OvertureServiceDescribeDirectConnectGatewayAssociations:
    "OvertureService.DescribeDirectConnectGatewayAssociations",
} as const;
export type XAmzTargetDescribeDirectConnectGatewayAssociations =
  | (typeof XAmzTargetDescribeDirectConnectGatewayAssociations)[keyof typeof XAmzTargetDescribeDirectConnectGatewayAssociations]
  | (string & {});

export const xAmzTargetDescribeDirectConnectGatewayAssociationsSchema: EnumSchema<XAmzTargetDescribeDirectConnectGatewayAssociations> =
  s.enumOf<XAmzTargetDescribeDirectConnectGatewayAssociations>(
    XAmzTargetDescribeDirectConnectGatewayAssociations,
  );
