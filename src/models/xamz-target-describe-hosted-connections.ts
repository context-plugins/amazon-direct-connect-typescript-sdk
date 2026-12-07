import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeHostedConnections = {
  OvertureServiceDescribeHostedConnections: "OvertureService.DescribeHostedConnections",
} as const;
export type XAmzTargetDescribeHostedConnections =
  | (typeof XAmzTargetDescribeHostedConnections)[keyof typeof XAmzTargetDescribeHostedConnections]
  | (string & {});

export const xAmzTargetDescribeHostedConnectionsSchema: EnumSchema<XAmzTargetDescribeHostedConnections> =
  s.enumOf<XAmzTargetDescribeHostedConnections>(XAmzTargetDescribeHostedConnections);
