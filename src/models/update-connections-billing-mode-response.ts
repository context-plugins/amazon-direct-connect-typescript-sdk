import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billingModeUpdateConnectionsBillingModeResponseSchema,
  type BillingModeUpdateConnectionsBillingModeResponse,
} from "./billing-mode-update-connections-billing-mode-response.js";
import { connectionSchema, type Connection } from "./connection.js";

export type UpdateConnectionsBillingModeResponse = {
  /** The billing mode applied to the connections. */
  billingMode?: BillingModeUpdateConnectionsBillingModeResponse;
  /** The connections with the updated billing mode. */
  connections?: Connection[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateConnectionsBillingModeResponseSchema: Schema<UpdateConnectionsBillingModeResponse> =
  s.object<UpdateConnectionsBillingModeResponse>(
    {
      billingMode: s.optional(s.lazy(() => billingModeUpdateConnectionsBillingModeResponseSchema)),
      connections: s.optional(s.array(s.lazy(() => connectionSchema))),
    },
    { additionalProperties: s.json() },
  );
