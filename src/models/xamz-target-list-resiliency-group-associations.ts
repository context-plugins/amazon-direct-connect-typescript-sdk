import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListResiliencyGroupAssociations = {
  OvertureServiceListResiliencyGroupAssociations: "OvertureService.ListResiliencyGroupAssociations",
} as const;
export type XAmzTargetListResiliencyGroupAssociations =
  | (typeof XAmzTargetListResiliencyGroupAssociations)[keyof typeof XAmzTargetListResiliencyGroupAssociations]
  | (string & {});

export const xAmzTargetListResiliencyGroupAssociationsSchema: EnumSchema<XAmzTargetListResiliencyGroupAssociations> =
  s.enumOf<XAmzTargetListResiliencyGroupAssociations>(XAmzTargetListResiliencyGroupAssociations);
