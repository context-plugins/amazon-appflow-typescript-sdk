import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SuccessResponseHandlingConfig = {
  /** The Amazon S3 bucket prefix. */
  bucketPrefix?: string;
  /** The name of the Amazon S3 bucket. */
  bucketName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const successResponseHandlingConfigSchema: Schema<SuccessResponseHandlingConfig> =
  s.object<SuccessResponseHandlingConfig>(
    {
      bucketPrefix: s.optional(s.string()),
      bucketName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
