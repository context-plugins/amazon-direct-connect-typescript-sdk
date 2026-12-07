import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateDirectConnectGatewayAssociationProposal = {
  OvertureServiceCreateDirectConnectGatewayAssociationProposal:
    "OvertureService.CreateDirectConnectGatewayAssociationProposal",
} as const;
export type XAmzTargetCreateDirectConnectGatewayAssociationProposal =
  | (typeof XAmzTargetCreateDirectConnectGatewayAssociationProposal)[keyof typeof XAmzTargetCreateDirectConnectGatewayAssociationProposal]
  | (string & {});

export const xAmzTargetCreateDirectConnectGatewayAssociationProposalSchema: EnumSchema<XAmzTargetCreateDirectConnectGatewayAssociationProposal> =
  s.enumOf<XAmzTargetCreateDirectConnectGatewayAssociationProposal>(
    XAmzTargetCreateDirectConnectGatewayAssociationProposal,
  );
