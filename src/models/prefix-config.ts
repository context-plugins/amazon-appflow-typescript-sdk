import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pathPrefixHierarchySchema, type PathPrefixHierarchy } from "./path-prefix-hierarchy.js";
import { prefixFormatSchema, type PrefixFormat } from "./prefix-format.js";
import { prefixTypeSchema, type PrefixType } from "./prefix-type.js";

export type PrefixConfig = {
  /**
   * Determines the format of the prefix, and whether it applies to the file name, file path, or
   * both.
   */
  prefixType?: PrefixType;
  /** Determines the level of granularity for the date and time that's included in the prefix. */
  prefixFormat?: PrefixFormat;
  /**
   * Specifies whether the destination file path includes either or both of the following elements:
   * EXECUTION_ID The ID that Amazon AppFlow assigns to the flow run. SCHEMA_VERSION The version
   * number of your data schema. Amazon AppFlow assigns this version number. The version number
   * increases by one when you change any of the following settings in your flow configuration:
   * Source-to-destination field mappings Field data types Partition keys
   */
  pathPrefixHierarchy?: PathPrefixHierarchy[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prefixConfigSchema: Schema<PrefixConfig> = s.object<PrefixConfig>(
  {
    prefixType: s.optional(s.lazy(() => prefixTypeSchema)),
    prefixFormat: s.optional(s.lazy(() => prefixFormatSchema)),
    pathPrefixHierarchy: s.optional(s.array(s.lazy(() => pathPrefixHierarchySchema))),
  },
  { additionalProperties: s.json() },
);
