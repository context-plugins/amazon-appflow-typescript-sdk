import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { oAuth2CredentialsSchema, type OAuth2Credentials } from "./oauth2-credentials.js";

export type ServiceNowConnectorProfileCredentials = {
  /** The name of the user. */
  username?: string;
  /** The password that corresponds to the user name. */
  password?: string;
  oAuth2Credentials?: OAuth2Credentials;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceNowConnectorProfileCredentialsSchema: Schema<ServiceNowConnectorProfileCredentials> =
  s.object<ServiceNowConnectorProfileCredentials>(
    {
      username: s.optional(s.string()),
      password: s.optional(s.string()),
      oAuth2Credentials: s.optional(s.lazy(() => oAuth2CredentialsSchema)),
    },
    { additionalProperties: s.json() },
  );
