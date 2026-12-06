import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3OutputFormatConfigSchema, type S3OutputFormatConfig } from "./s3-output-format-config.js";

export type S3DestinationProperties = {
  /** The Amazon S3 bucket name in which Amazon AppFlow places the transferred data. */
  bucketName: string;
  /** The object key for the destination bucket in which Amazon AppFlow places the files. */
  bucketPrefix?: string;
  s3OutputFormatConfig?: S3OutputFormatConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3DestinationPropertiesSchema: Schema<S3DestinationProperties> =
  s.object<S3DestinationProperties>(
    {
      bucketName: s.string(),
      bucketPrefix: s.optional(s.string()),
      s3OutputFormatConfig: s.optional(s.lazy(() => s3OutputFormatConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
