import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SupportedTriggerType = {
  Scheduled: "Scheduled",
  Event: "Event",
  OnDemand: "OnDemand",
} as const;
export type SupportedTriggerType =
  | (typeof SupportedTriggerType)[keyof typeof SupportedTriggerType]
  | (string & {});

export const supportedTriggerTypeSchema: EnumSchema<SupportedTriggerType> =
  s.enumOf<SupportedTriggerType>(SupportedTriggerType);
