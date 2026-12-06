import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregationConfigSchema, type AggregationConfig } from "./aggregation-config.js";
import {
  fileTypeUpsolverS3OutputFormatConfigSchema,
  type FileTypeUpsolverS3OutputFormatConfig,
} from "./file-type-upsolver-s3-output-format-config.js";
import { prefixConfigSchema, type PrefixConfig } from "./prefix-config.js";

export type UpsolverS3OutputFormatConfig = {
  /** Indicates the file type that Amazon AppFlow places in the Upsolver Amazon S3 bucket. */
  fileType?: FileTypeUpsolverS3OutputFormatConfig;
  prefixConfig: PrefixConfig;
  aggregationConfig?: AggregationConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const upsolverS3OutputFormatConfigSchema: Schema<UpsolverS3OutputFormatConfig> =
  s.object<UpsolverS3OutputFormatConfig>(
    {
      fileType: s.optional(s.lazy(() => fileTypeUpsolverS3OutputFormatConfigSchema)),
      prefixConfig: prefixConfigSchema,
      aggregationConfig: s.optional(s.lazy(() => aggregationConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
