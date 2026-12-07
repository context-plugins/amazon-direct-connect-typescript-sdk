import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeConnections = {
  OvertureServiceDescribeConnections: "OvertureService.DescribeConnections",
} as const;
export type XAmzTargetDescribeConnections =
  | (typeof XAmzTargetDescribeConnections)[keyof typeof XAmzTargetDescribeConnections]
  | (string & {});

export const xAmzTargetDescribeConnectionsSchema: EnumSchema<XAmzTargetDescribeConnections> =
  s.enumOf<XAmzTargetDescribeConnections>(XAmzTargetDescribeConnections);
