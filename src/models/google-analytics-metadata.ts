import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GoogleAnalyticsMetadata = {
  /** The desired authorization scope for the Google Analytics account. */
  oAuthScopes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const googleAnalyticsMetadataSchema: Schema<GoogleAnalyticsMetadata> =
  s.object<GoogleAnalyticsMetadata>(
    {
      oAuthScopes: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
