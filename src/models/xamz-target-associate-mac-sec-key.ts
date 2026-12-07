import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAssociateMacSecKey = {
  OvertureServiceAssociateMacSecKey: "OvertureService.AssociateMacSecKey",
} as const;
export type XAmzTargetAssociateMacSecKey =
  | (typeof XAmzTargetAssociateMacSecKey)[keyof typeof XAmzTargetAssociateMacSecKey]
  | (string & {});

export const xAmzTargetAssociateMacSecKeySchema: EnumSchema<XAmzTargetAssociateMacSecKey> =
  s.enumOf<XAmzTargetAssociateMacSecKey>(XAmzTargetAssociateMacSecKey);
