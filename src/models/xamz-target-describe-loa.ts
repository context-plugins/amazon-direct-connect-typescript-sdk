import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeLoa = {
  OvertureServiceDescribeLoa: "OvertureService.DescribeLoa",
} as const;
export type XAmzTargetDescribeLoa =
  | (typeof XAmzTargetDescribeLoa)[keyof typeof XAmzTargetDescribeLoa]
  | (string & {});

export const xAmzTargetDescribeLoaSchema: EnumSchema<XAmzTargetDescribeLoa> =
  s.enumOf<XAmzTargetDescribeLoa>(XAmzTargetDescribeLoa);
