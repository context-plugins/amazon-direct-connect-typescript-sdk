import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeConnectionLoa = {
  OvertureServiceDescribeConnectionLoa: "OvertureService.DescribeConnectionLoa",
} as const;
export type XAmzTargetDescribeConnectionLoa =
  | (typeof XAmzTargetDescribeConnectionLoa)[keyof typeof XAmzTargetDescribeConnectionLoa]
  | (string & {});

export const xAmzTargetDescribeConnectionLoaSchema: EnumSchema<XAmzTargetDescribeConnectionLoa> =
  s.enumOf<XAmzTargetDescribeConnectionLoa>(XAmzTargetDescribeConnectionLoa);
