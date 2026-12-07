import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeInterconnects = {
  OvertureServiceDescribeInterconnects: "OvertureService.DescribeInterconnects",
} as const;
export type XAmzTargetDescribeInterconnects =
  | (typeof XAmzTargetDescribeInterconnects)[keyof typeof XAmzTargetDescribeInterconnects]
  | (string & {});

export const xAmzTargetDescribeInterconnectsSchema: EnumSchema<XAmzTargetDescribeInterconnects> =
  s.enumOf<XAmzTargetDescribeInterconnects>(XAmzTargetDescribeInterconnects);
