import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeConnectionsOnInterconnect = {
  OvertureServiceDescribeConnectionsOnInterconnect: "OvertureService.DescribeConnectionsOnInterconnect",
} as const;
export type XAmzTargetDescribeConnectionsOnInterconnect =
  | (typeof XAmzTargetDescribeConnectionsOnInterconnect)[keyof typeof XAmzTargetDescribeConnectionsOnInterconnect]
  | (string & {});

export const xAmzTargetDescribeConnectionsOnInterconnectSchema: EnumSchema<XAmzTargetDescribeConnectionsOnInterconnect> =
  s.enumOf<XAmzTargetDescribeConnectionsOnInterconnect>(XAmzTargetDescribeConnectionsOnInterconnect);
