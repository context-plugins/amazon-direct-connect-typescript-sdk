import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisassociateConnectionsFromResiliencyGroup = {
  OvertureServiceDisassociateConnectionsFromResiliencyGroup:
    "OvertureService.DisassociateConnectionsFromResiliencyGroup",
} as const;
export type XAmzTargetDisassociateConnectionsFromResiliencyGroup =
  | (typeof XAmzTargetDisassociateConnectionsFromResiliencyGroup)[keyof typeof XAmzTargetDisassociateConnectionsFromResiliencyGroup]
  | (string & {});

export const xAmzTargetDisassociateConnectionsFromResiliencyGroupSchema: EnumSchema<XAmzTargetDisassociateConnectionsFromResiliencyGroup> =
  s.enumOf<XAmzTargetDisassociateConnectionsFromResiliencyGroup>(
    XAmzTargetDisassociateConnectionsFromResiliencyGroup,
  );
