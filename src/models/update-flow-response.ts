import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowStatusSchema, type FlowStatus } from "./flow-status.js";

export type UpdateFlowResponse = {
  /** Indicates the current status of the flow. */
  flowStatus?: FlowStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateFlowResponseSchema: Schema<UpdateFlowResponse> = s.object<UpdateFlowResponse>(
  {
    flowStatus: s.optional(s.lazy(() => flowStatusSchema)),
  },
  { additionalProperties: s.json() },
);
