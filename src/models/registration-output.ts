import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonAppflowFlowsApiSchema,
  type StatusAmazonAppflowFlowsApi,
} from "./status-amazon-appflow-flows-api.js";

export type RegistrationOutput = {
  /**
   * Explains the status of the registration attempt from Amazon AppFlow. If the attempt fails, the
   * message explains why.
   */
  message?: string;
  /**
   * Indicates the number of resources that Amazon AppFlow created or updated. Possible resources
   * include metadata tables and data partitions.
   */
  result?: string;
  /** Indicates the status of the registration attempt from Amazon AppFlow. */
  status?: StatusAmazonAppflowFlowsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registrationOutputSchema: Schema<RegistrationOutput> = s.object<RegistrationOutput>(
  {
    message: s.optional(s.string()),
    result: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonAppflowFlowsApiSchema)),
  },
  { additionalProperties: s.json() },
);
