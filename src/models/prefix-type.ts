import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines the format of the prefix, and whether it applies to the file name, file path, or both.
 */
export const PrefixType = {
  Filename: "FILENAME",
  Path: "PATH",
  PathAndFilename: "PATH_AND_FILENAME",
} as const;
export type PrefixType = (typeof PrefixType)[keyof typeof PrefixType] | (string & {});

export const prefixTypeSchema: EnumSchema<PrefixType> = s.enumOf<PrefixType>(PrefixType);
