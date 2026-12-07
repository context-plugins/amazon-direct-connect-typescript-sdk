import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDirectConnectGateway = {
  OvertureServiceDeleteDirectConnectGateway: "OvertureService.DeleteDirectConnectGateway",
} as const;
export type XAmzTargetDeleteDirectConnectGateway =
  | (typeof XAmzTargetDeleteDirectConnectGateway)[keyof typeof XAmzTargetDeleteDirectConnectGateway]
  | (string & {});

export const xAmzTargetDeleteDirectConnectGatewaySchema: EnumSchema<XAmzTargetDeleteDirectConnectGateway> =
  s.enumOf<XAmzTargetDeleteDirectConnectGateway>(XAmzTargetDeleteDirectConnectGateway);
