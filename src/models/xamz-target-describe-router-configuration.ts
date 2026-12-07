import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeRouterConfiguration = {
  OvertureServiceDescribeRouterConfiguration: "OvertureService.DescribeRouterConfiguration",
} as const;
export type XAmzTargetDescribeRouterConfiguration =
  | (typeof XAmzTargetDescribeRouterConfiguration)[keyof typeof XAmzTargetDescribeRouterConfiguration]
  | (string & {});

export const xAmzTargetDescribeRouterConfigurationSchema: EnumSchema<XAmzTargetDescribeRouterConfiguration> =
  s.enumOf<XAmzTargetDescribeRouterConfiguration>(XAmzTargetDescribeRouterConfiguration);
