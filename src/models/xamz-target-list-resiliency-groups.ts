import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListResiliencyGroups = {
  OvertureServiceListResiliencyGroups: "OvertureService.ListResiliencyGroups",
} as const;
export type XAmzTargetListResiliencyGroups =
  | (typeof XAmzTargetListResiliencyGroups)[keyof typeof XAmzTargetListResiliencyGroups]
  | (string & {});

export const xAmzTargetListResiliencyGroupsSchema: EnumSchema<XAmzTargetListResiliencyGroups> =
  s.enumOf<XAmzTargetListResiliencyGroups>(XAmzTargetListResiliencyGroups);
