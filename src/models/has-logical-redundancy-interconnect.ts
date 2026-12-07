import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the interconnect supports a secondary BGP in the same address family
 * (IPv4/IPv6).
 */
export const HasLogicalRedundancyInterconnect = {
  Unknown: "unknown",
  Yes: "yes",
  No: "no",
} as const;
export type HasLogicalRedundancyInterconnect =
  | (typeof HasLogicalRedundancyInterconnect)[keyof typeof HasLogicalRedundancyInterconnect]
  | (string & {});

export const hasLogicalRedundancyInterconnectSchema: EnumSchema<HasLogicalRedundancyInterconnect> =
  s.enumOf<HasLogicalRedundancyInterconnect>(HasLogicalRedundancyInterconnect);
