import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AmplitudeSourceProperties = {
  /** The object specified in the Amplitude flow source. */
  object: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const amplitudeSourcePropertiesSchema: Schema<AmplitudeSourceProperties> =
  s.object<AmplitudeSourceProperties>(
    {
      object: s.string(),
    },
    { additionalProperties: s.json() },
  );
