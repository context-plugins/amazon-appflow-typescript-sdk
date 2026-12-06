import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GoogleAnalyticsSourceProperties = {
  /** The object specified in the Google Analytics flow source. */
  object: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const googleAnalyticsSourcePropertiesSchema: Schema<GoogleAnalyticsSourceProperties> =
  s.object<GoogleAnalyticsSourceProperties>(
    {
      object: s.string(),
    },
    { additionalProperties: s.json() },
  );
