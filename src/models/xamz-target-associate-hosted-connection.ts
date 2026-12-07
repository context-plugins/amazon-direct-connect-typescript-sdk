import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAssociateHostedConnection = {
  OvertureServiceAssociateHostedConnection: "OvertureService.AssociateHostedConnection",
} as const;
export type XAmzTargetAssociateHostedConnection =
  | (typeof XAmzTargetAssociateHostedConnection)[keyof typeof XAmzTargetAssociateHostedConnection]
  | (string & {});

export const xAmzTargetAssociateHostedConnectionSchema: EnumSchema<XAmzTargetAssociateHostedConnection> =
  s.enumOf<XAmzTargetAssociateHostedConnection>(XAmzTargetAssociateHostedConnection);
