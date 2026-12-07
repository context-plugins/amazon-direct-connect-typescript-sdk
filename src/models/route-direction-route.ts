import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The direction of the route. The valid values are accepted (received from the customer network)
 * and advertised (advertised to the customer network).
 */
export const RouteDirectionRoute = {
  Accepted: "accepted",
  Advertised: "advertised",
} as const;
export type RouteDirectionRoute =
  | (typeof RouteDirectionRoute)[keyof typeof RouteDirectionRoute]
  | (string & {});

export const routeDirectionRouteSchema: EnumSchema<RouteDirectionRoute> =
  s.enumOf<RouteDirectionRoute>(RouteDirectionRoute);
