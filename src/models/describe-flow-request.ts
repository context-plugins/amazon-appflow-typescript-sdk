import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeFlowRequest = {
  /**
   * The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-)
   * only.
   */
  flowName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFlowRequestSchema: Schema<DescribeFlowRequest> = s.object<DescribeFlowRequest>(
  {
    flowName: s.string(),
  },
  { additionalProperties: s.json() },
);
