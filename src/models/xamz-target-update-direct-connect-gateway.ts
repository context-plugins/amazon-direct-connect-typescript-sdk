import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateDirectConnectGateway = {
  OvertureServiceUpdateDirectConnectGateway: "OvertureService.UpdateDirectConnectGateway",
} as const;
export type XAmzTargetUpdateDirectConnectGateway =
  | (typeof XAmzTargetUpdateDirectConnectGateway)[keyof typeof XAmzTargetUpdateDirectConnectGateway]
  | (string & {});

export const xAmzTargetUpdateDirectConnectGatewaySchema: EnumSchema<XAmzTargetUpdateDirectConnectGateway> =
  s.enumOf<XAmzTargetUpdateDirectConnectGateway>(XAmzTargetUpdateDirectConnectGateway);
