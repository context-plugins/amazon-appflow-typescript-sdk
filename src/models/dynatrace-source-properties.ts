import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DynatraceSourceProperties = {
  /** The object specified in the Dynatrace flow source. */
  object: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dynatraceSourcePropertiesSchema: Schema<DynatraceSourceProperties> =
  s.object<DynatraceSourceProperties>(
    {
      object: s.string(),
    },
    { additionalProperties: s.json() },
  );
