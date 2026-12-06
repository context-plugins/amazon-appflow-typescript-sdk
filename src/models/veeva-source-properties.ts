import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VeevaSourceProperties = {
  /** The object specified in the Veeva flow source. */
  object: string;
  /** The document type specified in the Veeva document extract flow. */
  documentType?: string;
  /** Boolean value to include source files in Veeva document extract flow. */
  includeSourceFiles?: boolean;
  /** Boolean value to include file renditions in Veeva document extract flow. */
  includeRenditions?: boolean;
  /** Boolean value to include All Versions of files in Veeva document extract flow. */
  includeAllVersions?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const veevaSourcePropertiesSchema: Schema<VeevaSourceProperties> = s.object<VeevaSourceProperties>(
  {
    object: s.string(),
    documentType: s.optional(s.string()),
    includeSourceFiles: s.optional(s.boolean()),
    includeRenditions: s.optional(s.boolean()),
    includeAllVersions: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
