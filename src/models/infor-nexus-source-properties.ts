import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InforNexusSourceProperties = {
  /** The object specified in the Infor Nexus flow source. */
  object: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inforNexusSourcePropertiesSchema: Schema<InforNexusSourceProperties> =
  s.object<InforNexusSourceProperties>(
    {
      object: s.string(),
    },
    { additionalProperties: s.json() },
  );
