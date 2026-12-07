import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the LAG supports a secondary BGP peer in the same address family (IPv4/IPv6).
 */
export const HasLogicalRedundancyLag = {
  Unknown: "unknown",
  Yes: "yes",
  No: "no",
} as const;
export type HasLogicalRedundancyLag =
  | (typeof HasLogicalRedundancyLag)[keyof typeof HasLogicalRedundancyLag]
  | (string & {});

export const hasLogicalRedundancyLagSchema: EnumSchema<HasLogicalRedundancyLag> =
  s.enumOf<HasLogicalRedundancyLag>(HasLogicalRedundancyLag);
