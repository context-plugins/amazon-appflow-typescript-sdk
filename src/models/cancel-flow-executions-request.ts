import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelFlowExecutionsRequest = {
  /** The name of a flow with active runs that you want to cancel. */
  flowName: string;
  /**
   * The ID of each active run to cancel. These runs must belong to the flow you specify in your
   * request. If you omit this parameter, your request ends all active runs that belong to the flow.
   */
  executionIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelFlowExecutionsRequestSchema: Schema<CancelFlowExecutionsRequest> =
  s.object<CancelFlowExecutionsRequest>(
    {
      flowName: s.string(),
      executionIds: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
