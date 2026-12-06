import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates the file type that Amazon AppFlow places in the Upsolver Amazon S3 bucket. */
export const FileTypeUpsolverS3OutputFormatConfig = {
  Csv: "CSV",
  Json: "JSON",
  Parquet: "PARQUET",
} as const;
export type FileTypeUpsolverS3OutputFormatConfig =
  | (typeof FileTypeUpsolverS3OutputFormatConfig)[keyof typeof FileTypeUpsolverS3OutputFormatConfig]
  | (string & {});

export const fileTypeUpsolverS3OutputFormatConfigSchema: EnumSchema<FileTypeUpsolverS3OutputFormatConfig> =
  s.enumOf<FileTypeUpsolverS3OutputFormatConfig>(FileTypeUpsolverS3OutputFormatConfig);
