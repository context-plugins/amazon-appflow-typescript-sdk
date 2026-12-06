import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectorOAuthRequestSchema, type ConnectorOAuthRequest } from "./connector-oauth-request.js";

export type GoogleAnalyticsConnectorProfileCredentials = {
  /** The identifier for the desired client. */
  clientId: string;
  /** The client secret used by the OAuth client to authenticate to the authorization server. */
  clientSecret: string;
  /** The credentials used to access protected Google Analytics resources. */
  accessToken?: string;
  /**
   * The credentials used to acquire new access tokens. This is required only for OAuth2 access
   * tokens, and is not required for OAuth1 access tokens.
   */
  refreshToken?: string;
  oAuthRequest?: ConnectorOAuthRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const googleAnalyticsConnectorProfileCredentialsSchema: Schema<GoogleAnalyticsConnectorProfileCredentials> =
  s.object<GoogleAnalyticsConnectorProfileCredentials>(
    {
      clientId: s.string(),
      clientSecret: s.string(),
      accessToken: s.optional(s.string()),
      refreshToken: s.optional(s.string()),
      oAuthRequest: s.optional(s.lazy(() => connectorOAuthRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
