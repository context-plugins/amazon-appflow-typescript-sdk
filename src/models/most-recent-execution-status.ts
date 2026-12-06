import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the status of the most recent flow run. */
export const MostRecentExecutionStatus = {
  InProgress: "InProgress",
  Successful: "Successful",
  Error: "Error",
  CancelStarted: "CancelStarted",
  Canceled: "Canceled",
} as const;
export type MostRecentExecutionStatus =
  | (typeof MostRecentExecutionStatus)[keyof typeof MostRecentExecutionStatus]
  | (string & {});

export const mostRecentExecutionStatusSchema: EnumSchema<MostRecentExecutionStatus> =
  s.enumOf<MostRecentExecutionStatus>(MostRecentExecutionStatus);
