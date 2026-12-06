import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SingularSourceProperties = {
  /** The object specified in the Singular flow source. */
  object: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const singularSourcePropertiesSchema: Schema<SingularSourceProperties> =
  s.object<SingularSourceProperties>(
    {
      object: s.string(),
    },
    { additionalProperties: s.json() },
  );
