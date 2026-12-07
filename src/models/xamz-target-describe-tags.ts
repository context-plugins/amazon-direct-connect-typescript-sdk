import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeTags = {
  OvertureServiceDescribeTags: "OvertureService.DescribeTags",
} as const;
export type XAmzTargetDescribeTags =
  | (typeof XAmzTargetDescribeTags)[keyof typeof XAmzTargetDescribeTags]
  | (string & {});

export const xAmzTargetDescribeTagsSchema: EnumSchema<XAmzTargetDescribeTags> =
  s.enumOf<XAmzTargetDescribeTags>(XAmzTargetDescribeTags);
