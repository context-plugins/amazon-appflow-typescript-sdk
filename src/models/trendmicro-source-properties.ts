import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TrendmicroSourceProperties = {
  /** The object specified in the Trend Micro flow source. */
  object: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trendmicroSourcePropertiesSchema: Schema<TrendmicroSourceProperties> =
  s.object<TrendmicroSourceProperties>(
    {
      object: s.string(),
    },
    { additionalProperties: s.json() },
  );
