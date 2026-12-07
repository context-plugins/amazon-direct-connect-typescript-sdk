import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisassociateConnectionFromLag = {
  OvertureServiceDisassociateConnectionFromLag: "OvertureService.DisassociateConnectionFromLag",
} as const;
export type XAmzTargetDisassociateConnectionFromLag =
  | (typeof XAmzTargetDisassociateConnectionFromLag)[keyof typeof XAmzTargetDisassociateConnectionFromLag]
  | (string & {});

export const xAmzTargetDisassociateConnectionFromLagSchema: EnumSchema<XAmzTargetDisassociateConnectionFromLag> =
  s.enumOf<XAmzTargetDisassociateConnectionFromLag>(XAmzTargetDisassociateConnectionFromLag);
