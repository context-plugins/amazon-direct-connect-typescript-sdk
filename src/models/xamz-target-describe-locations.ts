import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeLocations = {
  OvertureServiceDescribeLocations: "OvertureService.DescribeLocations",
} as const;
export type XAmzTargetDescribeLocations =
  | (typeof XAmzTargetDescribeLocations)[keyof typeof XAmzTargetDescribeLocations]
  | (string & {});

export const xAmzTargetDescribeLocationsSchema: EnumSchema<XAmzTargetDescribeLocations> =
  s.enumOf<XAmzTargetDescribeLocations>(XAmzTargetDescribeLocations);
