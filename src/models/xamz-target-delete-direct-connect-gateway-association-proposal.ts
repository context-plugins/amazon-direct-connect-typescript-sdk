import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDirectConnectGatewayAssociationProposal = {
  OvertureServiceDeleteDirectConnectGatewayAssociationProposal:
    "OvertureService.DeleteDirectConnectGatewayAssociationProposal",
} as const;
export type XAmzTargetDeleteDirectConnectGatewayAssociationProposal =
  | (typeof XAmzTargetDeleteDirectConnectGatewayAssociationProposal)[keyof typeof XAmzTargetDeleteDirectConnectGatewayAssociationProposal]
  | (string & {});

export const xAmzTargetDeleteDirectConnectGatewayAssociationProposalSchema: EnumSchema<XAmzTargetDeleteDirectConnectGatewayAssociationProposal> =
  s.enumOf<XAmzTargetDeleteDirectConnectGatewayAssociationProposal>(
    XAmzTargetDeleteDirectConnectGatewayAssociationProposal,
  );
