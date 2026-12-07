import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The address family of the route. The valid values are ipv4 and ipv6. */
export const AddressFamilyRoute = {
  Ipv4: "ipv4",
  Ipv6: "ipv6",
} as const;
export type AddressFamilyRoute = (typeof AddressFamilyRoute)[keyof typeof AddressFamilyRoute] | (string & {});

export const addressFamilyRouteSchema: EnumSchema<AddressFamilyRoute> =
  s.enumOf<AddressFamilyRoute>(AddressFamilyRoute);
