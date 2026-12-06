import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SourceFieldProperties = {
  /** Indicates whether the field can be returned in a search result. */
  isRetrievable?: boolean;
  /** Indicates if the field can be queried. */
  isQueryable?: boolean;
  /** Indicates if this timestamp field can be used for incremental queries. */
  isTimestampFieldForIncrementalQueries?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceFieldPropertiesSchema: Schema<SourceFieldProperties> = s.object<SourceFieldProperties>(
  {
    isRetrievable: s.optional(s.boolean()),
    isQueryable: s.optional(s.boolean()),
    isTimestampFieldForIncrementalQueries: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
