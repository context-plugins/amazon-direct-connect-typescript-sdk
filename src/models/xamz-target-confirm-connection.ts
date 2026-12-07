import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetConfirmConnection = {
  OvertureServiceConfirmConnection: "OvertureService.ConfirmConnection",
} as const;
export type XAmzTargetConfirmConnection =
  | (typeof XAmzTargetConfirmConnection)[keyof typeof XAmzTargetConfirmConnection]
  | (string & {});

export const xAmzTargetConfirmConnectionSchema: EnumSchema<XAmzTargetConfirmConnection> =
  s.enumOf<XAmzTargetConfirmConnection>(XAmzTargetConfirmConnection);
