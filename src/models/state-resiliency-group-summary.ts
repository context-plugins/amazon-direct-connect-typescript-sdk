import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the resiliency group. */
export const StateResiliencyGroupSummary = {
  Pending: "pending",
  Available: "available",
  Deleting: "deleting",
  Deleted: "deleted",
} as const;
export type StateResiliencyGroupSummary =
  | (typeof StateResiliencyGroupSummary)[keyof typeof StateResiliencyGroupSummary]
  | (string & {});

export const stateResiliencyGroupSummarySchema: EnumSchema<StateResiliencyGroupSummary> =
  s.enumOf<StateResiliencyGroupSummary>(StateResiliencyGroupSummary);
