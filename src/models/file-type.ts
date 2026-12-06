import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates the file type that Amazon AppFlow places in the Amazon S3 bucket. */
export const FileType = {
  Csv: "CSV",
  Json: "JSON",
  Parquet: "PARQUET",
} as const;
export type FileType = (typeof FileType)[keyof typeof FileType] | (string & {});

export const fileTypeSchema: EnumSchema<FileType> = s.enumOf<FileType>(FileType);
