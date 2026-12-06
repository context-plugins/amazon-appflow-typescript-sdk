import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PathPrefixHierarchy = {
  ExecutionId: "EXECUTION_ID",
  SchemaVersion: "SCHEMA_VERSION",
} as const;
export type PathPrefixHierarchy =
  | (typeof PathPrefixHierarchy)[keyof typeof PathPrefixHierarchy]
  | (string & {});

export const pathPrefixHierarchySchema: EnumSchema<PathPrefixHierarchy> =
  s.enumOf<PathPrefixHierarchy>(PathPrefixHierarchy);
