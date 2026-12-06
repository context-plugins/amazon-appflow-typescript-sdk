import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  upsolverS3OutputFormatConfigSchema,
  type UpsolverS3OutputFormatConfig,
} from "./upsolver-s3-output-format-config.js";

export type UpsolverDestinationProperties = {
  /** The Upsolver Amazon S3 bucket name in which Amazon AppFlow places the transferred data. */
  bucketName: string;
  /**
   * The object key for the destination Upsolver Amazon S3 bucket in which Amazon AppFlow places the
   * files.
   */
  bucketPrefix?: string;
  s3OutputFormatConfig: UpsolverS3OutputFormatConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const upsolverDestinationPropertiesSchema: Schema<UpsolverDestinationProperties> =
  s.object<UpsolverDestinationProperties>(
    {
      bucketName: s.string(),
      bucketPrefix: s.optional(s.string()),
      s3OutputFormatConfig: upsolverS3OutputFormatConfigSchema,
    },
    { additionalProperties: s.json() },
  );
