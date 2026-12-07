import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateDirectConnectGateway = {
  OvertureServiceCreateDirectConnectGateway: "OvertureService.CreateDirectConnectGateway",
} as const;
export type XAmzTargetCreateDirectConnectGateway =
  | (typeof XAmzTargetCreateDirectConnectGateway)[keyof typeof XAmzTargetCreateDirectConnectGateway]
  | (string & {});

export const xAmzTargetCreateDirectConnectGatewaySchema: EnumSchema<XAmzTargetCreateDirectConnectGateway> =
  s.enumOf<XAmzTargetCreateDirectConnectGateway>(XAmzTargetCreateDirectConnectGateway);
