import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the OAuth 2.0 grant type that Amazon AppFlow uses when it requests an access token from
 * Salesforce. Amazon AppFlow requires an access token each time it attempts to access your
 * Salesforce records. You can specify one of the following values: AUTHORIZATION_CODE Amazon
 * AppFlow passes an authorization code when it requests the access token from Salesforce. Amazon
 * AppFlow receives the authorization code from Salesforce after you log in to your Salesforce
 * account and authorize Amazon AppFlow to access your records. JWT_BEARER Amazon AppFlow passes a
 * JSON web token (JWT) when it requests t
 */
export const OAuth2GrantTypeSalesforceConnectorProfileCredentials = {
  ClientCredentials: "CLIENT_CREDENTIALS",
  AuthorizationCode: "AUTHORIZATION_CODE",
  JwtBearer: "JWT_BEARER",
} as const;
export type OAuth2GrantTypeSalesforceConnectorProfileCredentials =
  | (typeof OAuth2GrantTypeSalesforceConnectorProfileCredentials)[keyof typeof OAuth2GrantTypeSalesforceConnectorProfileCredentials]
  | (string & {});

export const oAuth2GrantTypeSalesforceConnectorProfileCredentialsSchema: EnumSchema<OAuth2GrantTypeSalesforceConnectorProfileCredentials> =
  s.enumOf<OAuth2GrantTypeSalesforceConnectorProfileCredentials>(
    OAuth2GrantTypeSalesforceConnectorProfileCredentials,
  );
