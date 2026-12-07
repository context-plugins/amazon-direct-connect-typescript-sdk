import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDirectConnectGatewayAssociationProposals = {
  OvertureServiceDescribeDirectConnectGatewayAssociationProposals:
    "OvertureService.DescribeDirectConnectGatewayAssociationProposals",
} as const;
export type XAmzTargetDescribeDirectConnectGatewayAssociationProposals =
  | (typeof XAmzTargetDescribeDirectConnectGatewayAssociationProposals)[keyof typeof XAmzTargetDescribeDirectConnectGatewayAssociationProposals]
  | (string & {});

export const xAmzTargetDescribeDirectConnectGatewayAssociationProposalsSchema: EnumSchema<XAmzTargetDescribeDirectConnectGatewayAssociationProposals> =
  s.enumOf<XAmzTargetDescribeDirectConnectGatewayAssociationProposals>(
    XAmzTargetDescribeDirectConnectGatewayAssociationProposals,
  );
