import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDirectConnectGatewayAssociation = {
  OvertureServiceDeleteDirectConnectGatewayAssociation:
    "OvertureService.DeleteDirectConnectGatewayAssociation",
} as const;
export type XAmzTargetDeleteDirectConnectGatewayAssociation =
  | (typeof XAmzTargetDeleteDirectConnectGatewayAssociation)[keyof typeof XAmzTargetDeleteDirectConnectGatewayAssociation]
  | (string & {});

export const xAmzTargetDeleteDirectConnectGatewayAssociationSchema: EnumSchema<XAmzTargetDeleteDirectConnectGatewayAssociation> =
  s.enumOf<XAmzTargetDeleteDirectConnectGatewayAssociation>(XAmzTargetDeleteDirectConnectGatewayAssociation);
