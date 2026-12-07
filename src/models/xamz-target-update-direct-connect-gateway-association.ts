import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateDirectConnectGatewayAssociation = {
  OvertureServiceUpdateDirectConnectGatewayAssociation:
    "OvertureService.UpdateDirectConnectGatewayAssociation",
} as const;
export type XAmzTargetUpdateDirectConnectGatewayAssociation =
  | (typeof XAmzTargetUpdateDirectConnectGatewayAssociation)[keyof typeof XAmzTargetUpdateDirectConnectGatewayAssociation]
  | (string & {});

export const xAmzTargetUpdateDirectConnectGatewayAssociationSchema: EnumSchema<XAmzTargetUpdateDirectConnectGatewayAssociation> =
  s.enumOf<XAmzTargetUpdateDirectConnectGatewayAssociation>(XAmzTargetUpdateDirectConnectGatewayAssociation);
