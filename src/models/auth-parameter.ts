import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuthParameter = {
  /** The authentication key required to authenticate with the connector. */
  key?: string;
  /** Indicates whether this authentication parameter is required. */
  isRequired?: boolean;
  /** Label used for authentication parameter. */
  label?: string;
  /** A description about the authentication parameter. */
  description?: string;
  /** Indicates whether this authentication parameter is a sensitive field. */
  isSensitiveField?: boolean;
  /**
   * Contains default values for this authentication parameter that are supplied by the connector.
   */
  connectorSuppliedValues?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authParameterSchema: Schema<AuthParameter> = s.object<AuthParameter>(
  {
    key: s.optional(s.string()),
    isRequired: s.optional(s.boolean()),
    label: s.optional(s.string()),
    description: s.optional(s.string()),
    isSensitiveField: s.optional(s.boolean()),
    connectorSuppliedValues: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
