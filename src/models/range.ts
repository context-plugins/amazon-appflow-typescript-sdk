import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Range = {
  /** Maximum value supported by the field. */
  maximum?: number;
  /** Minimum value supported by the field. */
  minimum?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rangeSchema: Schema<Range> = s.object<Range>(
  {
    maximum: s.optional(s.float64()),
    minimum: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
