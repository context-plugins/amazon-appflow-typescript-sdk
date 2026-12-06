import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { oAuth2CustomParameterSchema, type OAuth2CustomParameter } from "./oauth2-custom-parameter.js";
import {
  oauth2GrantTypesSupportedSchema,
  type Oauth2GrantTypesSupported,
} from "./oauth2-grant-types-supported.js";

export type OAuth2Defaults = {
  /** OAuth 2.0 scopes that the connector supports. */
  oauthScopes?: string[];
  /** Token URLs that can be used for OAuth 2.0 authentication. */
  tokenUrls?: string[];
  /** Auth code URLs that can be used for OAuth 2.0 authentication. */
  authCodeUrls?: string[];
  /** OAuth 2.0 grant types supported by the connector. */
  oauth2GrantTypesSupported?: Oauth2GrantTypesSupported[];
  /** List of custom parameters required for OAuth 2.0 authentication. */
  oauth2CustomProperties?: OAuth2CustomParameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oAuth2DefaultsSchema: Schema<OAuth2Defaults> = s.object<OAuth2Defaults>(
  {
    oauthScopes: s.optional(s.array(s.string())),
    tokenUrls: s.optional(s.array(s.string())),
    authCodeUrls: s.optional(s.array(s.string())),
    oauth2GrantTypesSupported: s.optional(s.array(s.lazy(() => oauth2GrantTypesSupportedSchema))),
    oauth2CustomProperties: s.optional(s.array(s.lazy(() => oAuth2CustomParameterSchema))),
  },
  { additionalProperties: s.json() },
);
