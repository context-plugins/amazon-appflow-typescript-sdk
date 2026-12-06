import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregationConfigSchema, type AggregationConfig } from "./aggregation-config.js";
import { fileTypeSchema, type FileType } from "./file-type.js";
import { prefixConfigSchema, type PrefixConfig } from "./prefix-config.js";

export type S3OutputFormatConfig = {
  /** Indicates the file type that Amazon AppFlow places in the Amazon S3 bucket. */
  fileType?: FileType;
  prefixConfig?: PrefixConfig;
  aggregationConfig?: AggregationConfig;
  /**
   * If your file output format is Parquet, use this parameter to set whether Amazon AppFlow
   * preserves the data types in your source data when it writes the output to Amazon S3. true:
   * Amazon AppFlow preserves the data types when it writes to Amazon S3. For example, an integer or
   * 1 in your source data is still an integer in your output. false: Amazon AppFlow converts all of
   * the source data into strings when it writes to Amazon S3. For example, an integer of 1 in your
   * source data becomes the string "1" in the output.
   */
  preserveSourceDataTyping?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3OutputFormatConfigSchema: Schema<S3OutputFormatConfig> = s.object<S3OutputFormatConfig>(
  {
    fileType: s.optional(s.lazy(() => fileTypeSchema)),
    prefixConfig: s.optional(s.lazy(() => prefixConfigSchema)),
    aggregationConfig: s.optional(s.lazy(() => aggregationConfigSchema)),
    preserveSourceDataTyping: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
