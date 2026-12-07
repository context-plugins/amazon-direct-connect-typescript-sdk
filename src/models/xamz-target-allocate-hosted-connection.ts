import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAllocateHostedConnection = {
  OvertureServiceAllocateHostedConnection: "OvertureService.AllocateHostedConnection",
} as const;
export type XAmzTargetAllocateHostedConnection =
  | (typeof XAmzTargetAllocateHostedConnection)[keyof typeof XAmzTargetAllocateHostedConnection]
  | (string & {});

export const xAmzTargetAllocateHostedConnectionSchema: EnumSchema<XAmzTargetAllocateHostedConnection> =
  s.enumOf<XAmzTargetAllocateHostedConnection>(XAmzTargetAllocateHostedConnection);
