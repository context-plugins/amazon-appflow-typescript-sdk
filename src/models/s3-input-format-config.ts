import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3InputFileTypeSchema, type S3InputFileType } from "./s3-input-file-type.js";

export type S3InputFormatConfig = {
  /** The file type that Amazon AppFlow gets from your Amazon S3 bucket. */
  s3InputFileType?: S3InputFileType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3InputFormatConfigSchema: Schema<S3InputFormatConfig> = s.object<S3InputFormatConfig>(
  {
    s3InputFileType: s.optional(s.lazy(() => s3InputFileTypeSchema)),
  },
  { additionalProperties: s.json() },
);
