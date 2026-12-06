import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customAuthConfigSchema, type CustomAuthConfig } from "./custom-auth-config.js";
import { oAuth2DefaultsSchema, type OAuth2Defaults } from "./oauth2-defaults.js";

export type AuthenticationConfig = {
  /** Indicates whether basic authentication is supported by the connector. */
  isBasicAuthSupported?: boolean;
  /** Indicates whether API key authentication is supported by the connector */
  isApiKeyAuthSupported?: boolean;
  /** Indicates whether OAuth 2.0 authentication is supported by the connector. */
  isOAuth2Supported?: boolean;
  /** Indicates whether custom authentication is supported by the connector */
  isCustomAuthSupported?: boolean;
  oAuth2Defaults?: OAuth2Defaults;
  /** Contains information required for custom authentication. */
  customAuthConfigs?: CustomAuthConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authenticationConfigSchema: Schema<AuthenticationConfig> = s.object<AuthenticationConfig>(
  {
    isBasicAuthSupported: s.optional(s.boolean()),
    isApiKeyAuthSupported: s.optional(s.boolean()),
    isOAuth2Supported: s.optional(s.boolean()),
    isCustomAuthSupported: s.optional(s.boolean()),
    oAuth2Defaults: s.optional(s.lazy(() => oAuth2DefaultsSchema)),
    customAuthConfigs: s.optional(s.array(s.lazy(() => customAuthConfigSchema))),
  },
  { additionalProperties: s.json() },
);
