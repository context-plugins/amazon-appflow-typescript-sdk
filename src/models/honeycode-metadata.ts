import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HoneycodeMetadata = {
  /** The desired authorization scope for the Amazon Honeycode account. */
  oAuthScopes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const honeycodeMetadataSchema: Schema<HoneycodeMetadata> = s.object<HoneycodeMetadata>(
  {
    oAuthScopes: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
