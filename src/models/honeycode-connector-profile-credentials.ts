import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectorOAuthRequestSchema, type ConnectorOAuthRequest } from "./connector-oauth-request.js";

export type HoneycodeConnectorProfileCredentials = {
  /** The credentials used to access protected Amazon Honeycode resources. */
  accessToken?: string;
  /** The credentials used to acquire new access tokens. */
  refreshToken?: string;
  oAuthRequest?: ConnectorOAuthRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const honeycodeConnectorProfileCredentialsSchema: Schema<HoneycodeConnectorProfileCredentials> =
  s.object<HoneycodeConnectorProfileCredentials>(
    {
      accessToken: s.optional(s.string()),
      refreshToken: s.optional(s.string()),
      oAuthRequest: s.optional(s.lazy(() => connectorOAuthRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
