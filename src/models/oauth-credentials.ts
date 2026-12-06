import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectorOAuthRequestSchema, type ConnectorOAuthRequest } from "./connector-oauth-request.js";

export type OAuthCredentials = {
  /** The identifier for the desired client. */
  clientId: string;
  /** The client secret used by the OAuth client to authenticate to the authorization server. */
  clientSecret: string;
  /** The access token used to access protected SAPOData resources. */
  accessToken?: string;
  /** The refresh token used to refresh expired access token. */
  refreshToken?: string;
  oAuthRequest?: ConnectorOAuthRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oAuthCredentialsSchema: Schema<OAuthCredentials> = s.object<OAuthCredentials>(
  {
    clientId: s.string(),
    clientSecret: s.string(),
    accessToken: s.optional(s.string()),
    refreshToken: s.optional(s.string()),
    oAuthRequest: s.optional(s.lazy(() => connectorOAuthRequestSchema)),
  },
  { additionalProperties: s.json() },
);
