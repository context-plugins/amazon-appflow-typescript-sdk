import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeFlowExecutionRecordsRequest = {
  /**
   * The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-)
   * only.
   */
  flowName: string;
  /**
   * Specifies the maximum number of items that should be returned in the result set. The default
   * for maxResults is 20 (for all paginated API operations).
   */
  maxResults?: number;
  /** The pagination token for the next page of data. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFlowExecutionRecordsRequestSchema: Schema<DescribeFlowExecutionRecordsRequest> =
  s.object<DescribeFlowExecutionRecordsRequest>(
    {
      flowName: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
