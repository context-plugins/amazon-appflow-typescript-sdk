import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether Amazon AppFlow aggregates the flow records into a single file, or leave them
 * unaggregated.
 */
export const AggregationType = {
  None: "None",
  SingleFile: "SingleFile",
} as const;
export type AggregationType = (typeof AggregationType)[keyof typeof AggregationType] | (string & {});

export const aggregationTypeSchema: EnumSchema<AggregationType> = s.enumOf<AggregationType>(AggregationType);
