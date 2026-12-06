import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectorOAuthRequestSchema, type ConnectorOAuthRequest } from "./connector-oauth-request.js";

export type MarketoConnectorProfileCredentials = {
  /** The identifier for the desired client. */
  clientId: string;
  /** The client secret used by the OAuth client to authenticate to the authorization server. */
  clientSecret: string;
  /** The credentials used to access protected Marketo resources. */
  accessToken?: string;
  oAuthRequest?: ConnectorOAuthRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketoConnectorProfileCredentialsSchema: Schema<MarketoConnectorProfileCredentials> =
  s.object<MarketoConnectorProfileCredentials>(
    {
      clientId: s.string(),
      clientSecret: s.string(),
      accessToken: s.optional(s.string()),
      oAuthRequest: s.optional(s.lazy(() => connectorOAuthRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
