import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowStatusSchema, type FlowStatus } from "./flow-status.js";

export type StopFlowResponse = {
  /** The flow's Amazon Resource Name (ARN). */
  flowArn?: string;
  /** Indicates the current status of the flow. */
  flowStatus?: FlowStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopFlowResponseSchema: Schema<StopFlowResponse> = s.object<StopFlowResponse>(
  {
    flowArn: s.optional(s.string()),
    flowStatus: s.optional(s.lazy(() => flowStatusSchema)),
  },
  { additionalProperties: s.json() },
);
