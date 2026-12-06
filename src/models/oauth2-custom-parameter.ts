import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type OAuth2CustomParameter = {
  /** The key of the custom parameter required for OAuth 2.0 authentication. */
  key?: string;
  /** Indicates whether the custom parameter for OAuth 2.0 authentication is required. */
  isRequired?: boolean;
  /** The label of the custom parameter used for OAuth 2.0 authentication. */
  label?: string;
  /** A description about the custom parameter used for OAuth 2.0 authentication. */
  description?: string;
  /** Indicates whether this authentication custom parameter is a sensitive field. */
  isSensitiveField?: boolean;
  /**
   * Contains default values for this authentication parameter that are supplied by the connector.
   */
  connectorSuppliedValues?: string[];
  /** Indicates whether custom parameter is used with TokenUrl or AuthUrl. */
  type?: Type;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oAuth2CustomParameterSchema: Schema<OAuth2CustomParameter> = s.object<OAuth2CustomParameter>(
  {
    key: s.optional(s.string()),
    isRequired: s.optional(s.boolean()),
    label: s.optional(s.string()),
    description: s.optional(s.string()),
    isSensitiveField: s.optional(s.boolean()),
    connectorSuppliedValues: s.optional(s.array(s.string())),
    type: s.optional(s.lazy(() => typeSchema)),
  },
  { additionalProperties: s.json() },
);
