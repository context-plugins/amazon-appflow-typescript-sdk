import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectorOAuthRequestSchema, type ConnectorOAuthRequest } from "./connector-oauth-request.js";
import {
  oAuth2GrantTypeSalesforceConnectorProfileCredentialsSchema,
  type OAuth2GrantTypeSalesforceConnectorProfileCredentials,
} from "./oauth2-grant-type-salesforce-connector-profile-credentials.js";

export type SalesforceConnectorProfileCredentials = {
  /** The credentials used to access protected Salesforce resources. */
  accessToken?: string;
  /** The credentials used to acquire new access tokens. */
  refreshToken?: string;
  oAuthRequest?: ConnectorOAuthRequest;
  /**
   * The secret manager ARN, which contains the client ID and client secret of the connected app.
   */
  clientCredentialsArn?: string;
  /**
   * Specifies the OAuth 2.0 grant type that Amazon AppFlow uses when it requests an access token
   * from Salesforce. Amazon AppFlow requires an access token each time it attempts to access your
   * Salesforce records. You can specify one of the following values: AUTHORIZATION_CODE Amazon
   * AppFlow passes an authorization code when it requests the access token from Salesforce. Amazon
   * AppFlow receives the authorization code from Salesforce after you log in to your Salesforce
   * account and authorize Amazon AppFlow to access your records. JWT_BEARER Amazon AppFlow passes a
   * JSON web token (JWT) when it requests t
   */
  oAuth2GrantType?: OAuth2GrantTypeSalesforceConnectorProfileCredentials;
  /** A JSON web token (JWT) that authorizes Amazon AppFlow to access your Salesforce records. */
  jwtToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const salesforceConnectorProfileCredentialsSchema: Schema<SalesforceConnectorProfileCredentials> =
  s.object<SalesforceConnectorProfileCredentials>(
    {
      accessToken: s.optional(s.string()),
      refreshToken: s.optional(s.string()),
      oAuthRequest: s.optional(s.lazy(() => connectorOAuthRequestSchema)),
      clientCredentialsArn: s.optional(s.string()),
      oAuth2GrantType: s.optional(s.lazy(() => oAuth2GrantTypeSalesforceConnectorProfileCredentialsSchema)),
      jwtToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
