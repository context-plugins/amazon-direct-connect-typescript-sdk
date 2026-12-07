import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeCustomerMetadata = {
  OvertureServiceDescribeCustomerMetadata: "OvertureService.DescribeCustomerMetadata",
} as const;
export type XAmzTargetDescribeCustomerMetadata =
  | (typeof XAmzTargetDescribeCustomerMetadata)[keyof typeof XAmzTargetDescribeCustomerMetadata]
  | (string & {});

export const xAmzTargetDescribeCustomerMetadataSchema: EnumSchema<XAmzTargetDescribeCustomerMetadata> =
  s.enumOf<XAmzTargetDescribeCustomerMetadata>(XAmzTargetDescribeCustomerMetadata);
