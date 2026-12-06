import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ErrorHandlingConfig = {
  /**
   * Specifies if the flow should fail after the first instance of a failure when attempting to
   * place data in the destination.
   */
  failOnFirstDestinationError?: boolean;
  /** Specifies the Amazon S3 bucket prefix. */
  bucketPrefix?: string;
  /** Specifies the name of the Amazon S3 bucket. */
  bucketName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorHandlingConfigSchema: Schema<ErrorHandlingConfig> = s.object<ErrorHandlingConfig>(
  {
    failOnFirstDestinationError: s.optional(s.boolean()),
    bucketPrefix: s.optional(s.string()),
    bucketName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
