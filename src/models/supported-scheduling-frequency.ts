import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SupportedSchedulingFrequency = {
  Byminute: "BYMINUTE",
  Hourly: "HOURLY",
  Daily: "DAILY",
  Weekly: "WEEKLY",
  Monthly: "MONTHLY",
  Once: "ONCE",
} as const;
export type SupportedSchedulingFrequency =
  | (typeof SupportedSchedulingFrequency)[keyof typeof SupportedSchedulingFrequency]
  | (string & {});

export const supportedSchedulingFrequencySchema: EnumSchema<SupportedSchedulingFrequency> =
  s.enumOf<SupportedSchedulingFrequency>(SupportedSchedulingFrequency);
