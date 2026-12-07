import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAssociateConnectionWithLag = {
  OvertureServiceAssociateConnectionWithLag: "OvertureService.AssociateConnectionWithLag",
} as const;
export type XAmzTargetAssociateConnectionWithLag =
  | (typeof XAmzTargetAssociateConnectionWithLag)[keyof typeof XAmzTargetAssociateConnectionWithLag]
  | (string & {});

export const xAmzTargetAssociateConnectionWithLagSchema: EnumSchema<XAmzTargetAssociateConnectionWithLag> =
  s.enumOf<XAmzTargetAssociateConnectionWithLag>(XAmzTargetAssociateConnectionWithLag);
