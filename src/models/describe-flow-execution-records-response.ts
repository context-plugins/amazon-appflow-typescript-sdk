import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionRecordSchema, type ExecutionRecord } from "./execution-record.js";

export type DescribeFlowExecutionRecordsResponse = {
  /** Returns a list of all instances when this flow was run. */
  flowExecutions?: ExecutionRecord[];
  /** The pagination token for the next page of data. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFlowExecutionRecordsResponseSchema: Schema<DescribeFlowExecutionRecordsResponse> =
  s.object<DescribeFlowExecutionRecordsResponse>(
    {
      flowExecutions: s.optional(s.array(s.lazy(() => executionRecordSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
