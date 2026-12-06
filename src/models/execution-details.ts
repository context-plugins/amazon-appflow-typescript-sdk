import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mostRecentExecutionStatusSchema,
  type MostRecentExecutionStatus,
} from "./most-recent-execution-status.js";

export type ExecutionDetails = {
  /** Describes the details of the most recent flow run. */
  mostRecentExecutionMessage?: string;
  /** Specifies the time of the most recent flow run. */
  mostRecentExecutionTime?: Date;
  /** Specifies the status of the most recent flow run. */
  mostRecentExecutionStatus?: MostRecentExecutionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executionDetailsSchema: Schema<ExecutionDetails> = s.object<ExecutionDetails>(
  {
    mostRecentExecutionMessage: s.optional(s.string()),
    mostRecentExecutionTime: s.optional(s.dateTime()),
    mostRecentExecutionStatus: s.optional(s.lazy(() => mostRecentExecutionStatusSchema)),
  },
  { additionalProperties: s.json() },
);
