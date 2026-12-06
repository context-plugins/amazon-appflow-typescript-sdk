import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectorOAuthRequestSchema, type ConnectorOAuthRequest } from "./connector-oauth-request.js";

export type PardotConnectorProfileCredentials = {
  /** The credentials used to access protected Salesforce Pardot resources. */
  accessToken?: string;
  /** The credentials used to acquire new access tokens. */
  refreshToken?: string;
  oAuthRequest?: ConnectorOAuthRequest;
  /**
   * The secret manager ARN, which contains the client ID and client secret of the connected app.
   */
  clientCredentialsArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pardotConnectorProfileCredentialsSchema: Schema<PardotConnectorProfileCredentials> =
  s.object<PardotConnectorProfileCredentials>(
    {
      accessToken: s.optional(s.string()),
      refreshToken: s.optional(s.string()),
      oAuthRequest: s.optional(s.lazy(() => connectorOAuthRequestSchema)),
      clientCredentialsArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
