import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DatadogSourceProperties = {
  /** The object specified in the Datadog flow source. */
  object: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datadogSourcePropertiesSchema: Schema<DatadogSourceProperties> =
  s.object<DatadogSourceProperties>(
    {
      object: s.string(),
    },
    { additionalProperties: s.json() },
  );
