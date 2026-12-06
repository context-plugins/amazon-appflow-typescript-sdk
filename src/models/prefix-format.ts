import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Determines the level of granularity for the date and time that's included in the prefix. */
export const PrefixFormat = {
  Year: "YEAR",
  Month: "MONTH",
  Day: "DAY",
  Hour: "HOUR",
  Minute: "MINUTE",
} as const;
export type PrefixFormat = (typeof PrefixFormat)[keyof typeof PrefixFormat] | (string & {});

export const prefixFormatSchema: EnumSchema<PrefixFormat> = s.enumOf<PrefixFormat>(PrefixFormat);
