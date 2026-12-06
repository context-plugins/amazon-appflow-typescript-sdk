import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelFlowExecutionsResponse = {
  /**
   * The IDs of runs that Amazon AppFlow couldn't cancel. These runs might be ineligible for
   * canceling because they haven't started yet or have already completed.
   */
  invalidExecutions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelFlowExecutionsResponseSchema: Schema<CancelFlowExecutionsResponse> =
  s.object<CancelFlowExecutionsResponse>(
    {
      invalidExecutions: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
