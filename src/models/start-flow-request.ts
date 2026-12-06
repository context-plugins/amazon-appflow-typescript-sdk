import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartFlowRequest = {
  /**
   * The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-)
   * only.
   */
  flowName: string;
  /**
   * The clientToken parameter is an idempotency token. It ensures that your StartFlow request
   * completes only once. You choose the value to pass. For example, if you don't receive a response
   * from your request, you can safely retry the request with the same clientToken parameter value.
   * If you omit a clientToken value, the Amazon Web Services SDK that you are using inserts a value
   * for you. This way, the SDK can safely retry requests multiple times after a network error. You
   * must provide your own value for other use cases. If you specify input parameters that differ
   * from your first request, an error o
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startFlowRequestSchema: Schema<StartFlowRequest> = s.object<StartFlowRequest>(
  {
    flowName: s.string(),
    clientToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
