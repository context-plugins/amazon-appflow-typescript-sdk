import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorInfoSchema, type ErrorInfo } from "./error-info.js";

export type ExecutionResult = {
  errorInfo?: ErrorInfo;
  /** The total number of bytes processed by the flow run. */
  bytesProcessed?: number;
  /** The total number of bytes written as a result of the flow run. */
  bytesWritten?: number;
  /** The number of records processed in the flow run. */
  recordsProcessed?: number;
  /**
   * The number of processes that Amazon AppFlow ran at the same time when it retrieved your data.
   */
  numParallelProcesses?: number;
  /**
   * The maximum number of records that Amazon AppFlow receives in each page of the response from
   * your SAP application.
   */
  maxPageSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executionResultSchema: Schema<ExecutionResult> = s.object<ExecutionResult>(
  {
    errorInfo: s.optional(s.lazy(() => errorInfoSchema)),
    bytesProcessed: s.optional(s.int()),
    bytesWritten: s.optional(s.int()),
    recordsProcessed: s.optional(s.int()),
    numParallelProcesses: s.optional(s.int()),
    maxPageSize: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
