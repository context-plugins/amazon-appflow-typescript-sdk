import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The file type that Amazon AppFlow gets from your Amazon S3 bucket. */
export const S3InputFileType = {
  Csv: "CSV",
  Json: "JSON",
} as const;
export type S3InputFileType = (typeof S3InputFileType)[keyof typeof S3InputFileType] | (string & {});

export const s3InputFileTypeSchema: EnumSchema<S3InputFileType> = s.enumOf<S3InputFileType>(S3InputFileType);
