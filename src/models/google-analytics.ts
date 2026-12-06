import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operation to be performed on the provided Google Analytics source fields. */
export const GoogleAnalytics = {
  Projection: "PROJECTION",
  Between: "BETWEEN",
} as const;
export type GoogleAnalytics = (typeof GoogleAnalytics)[keyof typeof GoogleAnalytics] | (string & {});

export const googleAnalyticsSchema: EnumSchema<GoogleAnalytics> = s.enumOf<GoogleAnalytics>(GoogleAnalytics);
