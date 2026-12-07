import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeInterconnectLoa = {
  OvertureServiceDescribeInterconnectLoa: "OvertureService.DescribeInterconnectLoa",
} as const;
export type XAmzTargetDescribeInterconnectLoa =
  | (typeof XAmzTargetDescribeInterconnectLoa)[keyof typeof XAmzTargetDescribeInterconnectLoa]
  | (string & {});

export const xAmzTargetDescribeInterconnectLoaSchema: EnumSchema<XAmzTargetDescribeInterconnectLoa> =
  s.enumOf<XAmzTargetDescribeInterconnectLoa>(XAmzTargetDescribeInterconnectLoa);
