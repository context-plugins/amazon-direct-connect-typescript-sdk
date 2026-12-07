import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateDirectConnectGatewayAssociation = {
  OvertureServiceCreateDirectConnectGatewayAssociation:
    "OvertureService.CreateDirectConnectGatewayAssociation",
} as const;
export type XAmzTargetCreateDirectConnectGatewayAssociation =
  | (typeof XAmzTargetCreateDirectConnectGatewayAssociation)[keyof typeof XAmzTargetCreateDirectConnectGatewayAssociation]
  | (string & {});

export const xAmzTargetCreateDirectConnectGatewayAssociationSchema: EnumSchema<XAmzTargetCreateDirectConnectGatewayAssociation> =
  s.enumOf<XAmzTargetCreateDirectConnectGatewayAssociation>(XAmzTargetCreateDirectConnectGatewayAssociation);
