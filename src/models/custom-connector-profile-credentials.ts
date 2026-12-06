import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiKeyCredentialsSchema, type ApiKeyCredentials } from "./api-key-credentials.js";
import { authenticationTypeSchema, type AuthenticationType } from "./authentication-type.js";
import {
  basicAuthCredentialsModelSchema,
  type BasicAuthCredentialsModel,
} from "./basic-auth-credentials-model.js";
import { customAuthCredentialsSchema, type CustomAuthCredentials } from "./custom-auth-credentials.js";
import { oAuth2CredentialsSchema, type OAuth2Credentials } from "./oauth2-credentials.js";

export type CustomConnectorProfileCredentials = {
  /**
   * The authentication type that the custom connector uses for authenticating while creating a
   * connector profile.
   */
  authenticationType: AuthenticationType;
  basic?: BasicAuthCredentialsModel;
  oauth2?: OAuth2Credentials;
  apiKey?: ApiKeyCredentials;
  custom?: CustomAuthCredentials;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customConnectorProfileCredentialsSchema: Schema<CustomConnectorProfileCredentials> =
  s.object<CustomConnectorProfileCredentials>(
    {
      authenticationType: authenticationTypeSchema,
      basic: s.optional(s.lazy(() => basicAuthCredentialsModelSchema)),
      oauth2: s.optional(s.lazy(() => oAuth2CredentialsSchema)),
      apiKey: s.optional(s.lazy(() => apiKeyCredentialsSchema)),
      custom: s.optional(s.lazy(() => customAuthCredentialsSchema)),
    },
    { additionalProperties: s.json() },
  );
