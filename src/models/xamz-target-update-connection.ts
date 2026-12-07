import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateConnection = {
  OvertureServiceUpdateConnection: "OvertureService.UpdateConnection",
} as const;
export type XAmzTargetUpdateConnection =
  | (typeof XAmzTargetUpdateConnection)[keyof typeof XAmzTargetUpdateConnection]
  | (string & {});

export const xAmzTargetUpdateConnectionSchema: EnumSchema<XAmzTargetUpdateConnection> =
  s.enumOf<XAmzTargetUpdateConnection>(XAmzTargetUpdateConnection);
