import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAssociateConnectionsToResiliencyGroup = {
  OvertureServiceAssociateConnectionsToResiliencyGroup:
    "OvertureService.AssociateConnectionsToResiliencyGroup",
} as const;
export type XAmzTargetAssociateConnectionsToResiliencyGroup =
  | (typeof XAmzTargetAssociateConnectionsToResiliencyGroup)[keyof typeof XAmzTargetAssociateConnectionsToResiliencyGroup]
  | (string & {});

export const xAmzTargetAssociateConnectionsToResiliencyGroupSchema: EnumSchema<XAmzTargetAssociateConnectionsToResiliencyGroup> =
  s.enumOf<XAmzTargetAssociateConnectionsToResiliencyGroup>(XAmzTargetAssociateConnectionsToResiliencyGroup);
