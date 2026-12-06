import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PardotSourceProperties = {
  /** The object specified in the Salesforce Pardot flow source. */
  object: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pardotSourcePropertiesSchema: Schema<PardotSourceProperties> = s.object<PardotSourceProperties>(
  {
    object: s.string(),
  },
  { additionalProperties: s.json() },
);
