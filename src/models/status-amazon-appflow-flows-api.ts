import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates the status of the registration attempt from Amazon AppFlow. */
export const StatusAmazonAppflowFlowsApi = {
  InProgress: "InProgress",
  Successful: "Successful",
  Error: "Error",
  CancelStarted: "CancelStarted",
  Canceled: "Canceled",
} as const;
export type StatusAmazonAppflowFlowsApi =
  | (typeof StatusAmazonAppflowFlowsApi)[keyof typeof StatusAmazonAppflowFlowsApi]
  | (string & {});

export const statusAmazonAppflowFlowsApiSchema: EnumSchema<StatusAmazonAppflowFlowsApi> =
  s.enumOf<StatusAmazonAppflowFlowsApi>(StatusAmazonAppflowFlowsApi);
