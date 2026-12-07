import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateConnection = {
  OvertureServiceCreateConnection: "OvertureService.CreateConnection",
} as const;
export type XAmzTargetCreateConnection =
  | (typeof XAmzTargetCreateConnection)[keyof typeof XAmzTargetCreateConnection]
  | (string & {});

export const xAmzTargetCreateConnectionSchema: EnumSchema<XAmzTargetCreateConnection> =
  s.enumOf<XAmzTargetCreateConnection>(XAmzTargetCreateConnection);
