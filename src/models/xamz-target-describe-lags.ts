import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeLags = {
  OvertureServiceDescribeLags: "OvertureService.DescribeLags",
} as const;
export type XAmzTargetDescribeLags =
  | (typeof XAmzTargetDescribeLags)[keyof typeof XAmzTargetDescribeLags]
  | (string & {});

export const xAmzTargetDescribeLagsSchema: EnumSchema<XAmzTargetDescribeLags> =
  s.enumOf<XAmzTargetDescribeLags>(XAmzTargetDescribeLags);
