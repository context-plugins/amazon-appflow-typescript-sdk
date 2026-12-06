import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates the current status of the flow. */
export const FlowStatus = {
  Active: "Active",
  Deprecated: "Deprecated",
  Deleted: "Deleted",
  Draft: "Draft",
  Errored: "Errored",
  Suspended: "Suspended",
} as const;
export type FlowStatus = (typeof FlowStatus)[keyof typeof FlowStatus] | (string & {});

export const flowStatusSchema: EnumSchema<FlowStatus> = s.enumOf<FlowStatus>(FlowStatus);
