import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisassociateMacSecKey = {
  OvertureServiceDisassociateMacSecKey: "OvertureService.DisassociateMacSecKey",
} as const;
export type XAmzTargetDisassociateMacSecKey =
  | (typeof XAmzTargetDisassociateMacSecKey)[keyof typeof XAmzTargetDisassociateMacSecKey]
  | (string & {});

export const xAmzTargetDisassociateMacSecKeySchema: EnumSchema<XAmzTargetDisassociateMacSecKey> =
  s.enumOf<XAmzTargetDisassociateMacSecKey>(XAmzTargetDisassociateMacSecKey);
