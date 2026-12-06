import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3InputFormatConfigSchema, type S3InputFormatConfig } from "./s3-input-format-config.js";

export type S3SourceProperties = {
  /** The Amazon S3 bucket name where the source files are stored. */
  bucketName: string;
  /** The object key for the Amazon S3 bucket in which the source files are stored. */
  bucketPrefix?: string;
  s3InputFormatConfig?: S3InputFormatConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3SourcePropertiesSchema: Schema<S3SourceProperties> = s.object<S3SourceProperties>(
  {
    bucketName: s.string(),
    bucketPrefix: s.optional(s.string()),
    s3InputFormatConfig: s.optional(s.lazy(() => s3InputFormatConfigSchema)),
  },
  { additionalProperties: s.json() },
);
