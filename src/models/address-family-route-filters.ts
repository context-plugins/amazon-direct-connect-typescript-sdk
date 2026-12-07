import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The address family of the routes to return. The valid values are ipv4 and ipv6. */
export const AddressFamilyRouteFilters = {
  Ipv4: "ipv4",
  Ipv6: "ipv6",
} as const;
export type AddressFamilyRouteFilters =
  | (typeof AddressFamilyRouteFilters)[keyof typeof AddressFamilyRouteFilters]
  | (string & {});

export const addressFamilyRouteFiltersSchema: EnumSchema<AddressFamilyRouteFilters> =
  s.enumOf<AddressFamilyRouteFilters>(AddressFamilyRouteFilters);
