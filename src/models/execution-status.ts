import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the flow run status and whether it is in progress, has completed successfully, or has
 * failed.
 */
export const ExecutionStatus = {
  InProgress: "InProgress",
  Successful: "Successful",
  Error: "Error",
  CancelStarted: "CancelStarted",
  Canceled: "Canceled",
} as const;
export type ExecutionStatus = (typeof ExecutionStatus)[keyof typeof ExecutionStatus] | (string & {});

export const executionStatusSchema: EnumSchema<ExecutionStatus> = s.enumOf<ExecutionStatus>(ExecutionStatus);
