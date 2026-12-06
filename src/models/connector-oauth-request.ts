import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectorOAuthRequest = {
  /** The code provided by the connector when it has been authenticated via the connected app. */
  authCode?: string;
  /**
   * The URL to which the authentication server redirects the browser after authorization has been
   * granted.
   */
  redirectUri?: string;
  /** The code verifier used in the PKCE (Proof Key for Code Exchange) OAuth flow. */
  codeVerifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorOAuthRequestSchema: Schema<ConnectorOAuthRequest> = s.object<ConnectorOAuthRequest>(
  {
    authCode: s.optional(s.string()),
    redirectUri: s.optional(s.string()),
    codeVerifier: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
