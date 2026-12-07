import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDirectConnectGatewayAttachments = {
  OvertureServiceDescribeDirectConnectGatewayAttachments:
    "OvertureService.DescribeDirectConnectGatewayAttachments",
} as const;
export type XAmzTargetDescribeDirectConnectGatewayAttachments =
  | (typeof XAmzTargetDescribeDirectConnectGatewayAttachments)[keyof typeof XAmzTargetDescribeDirectConnectGatewayAttachments]
  | (string & {});

export const xAmzTargetDescribeDirectConnectGatewayAttachmentsSchema: EnumSchema<XAmzTargetDescribeDirectConnectGatewayAttachments> =
  s.enumOf<XAmzTargetDescribeDirectConnectGatewayAttachments>(
    XAmzTargetDescribeDirectConnectGatewayAttachments,
  );
