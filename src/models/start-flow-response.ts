import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowStatusSchema, type FlowStatus } from "./flow-status.js";

export type StartFlowResponse = {
  /** The flow's Amazon Resource Name (ARN). */
  flowArn?: string;
  /** Indicates the current status of the flow. */
  flowStatus?: FlowStatus;
  /**
   * Returns the internal execution ID of an on-demand flow when the flow is started. For scheduled
   * or event-triggered flows, this value is null.
   */
  executionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startFlowResponseSchema: Schema<StartFlowResponse> = s.object<StartFlowResponse>(
  {
    flowArn: s.optional(s.string()),
    flowStatus: s.optional(s.lazy(() => flowStatusSchema)),
    executionId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
