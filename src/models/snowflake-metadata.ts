import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SnowflakeMetadata = {
  /** Specifies the supported Amazon Web Services Regions when using Snowflake. */
  supportedRegions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snowflakeMetadataSchema: Schema<SnowflakeMetadata> = s.object<SnowflakeMetadata>(
  {
    supportedRegions: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
