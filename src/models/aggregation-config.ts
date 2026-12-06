import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregationTypeSchema, type AggregationType } from "./aggregation-type.js";

export type AggregationConfig = {
  /**
   * Specifies whether Amazon AppFlow aggregates the flow records into a single file, or leave them
   * unaggregated.
   */
  aggregationType?: AggregationType;
  /**
   * The desired file size, in MB, for each output file that Amazon AppFlow writes to the flow
   * destination. For each file, Amazon AppFlow attempts to achieve the size that you specify. The
   * actual file sizes might differ from this target based on the number and size of the records
   * that each file contains.
   */
  targetFileSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregationConfigSchema: Schema<AggregationConfig> = s.object<AggregationConfig>(
  {
    aggregationType: s.optional(s.lazy(() => aggregationTypeSchema)),
    targetFileSize: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
