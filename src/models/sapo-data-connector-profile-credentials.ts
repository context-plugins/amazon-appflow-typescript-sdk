import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  basicAuthCredentialsModelSchema,
  type BasicAuthCredentialsModel,
} from "./basic-auth-credentials-model.js";
import { oAuthCredentialsSchema, type OAuthCredentials } from "./oauth-credentials.js";

export type SapoDataConnectorProfileCredentials = {
  basicAuthCredentials?: BasicAuthCredentialsModel;
  oAuthCredentials?: OAuthCredentials;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sapoDataConnectorProfileCredentialsSchema: Schema<SapoDataConnectorProfileCredentials> =
  s.object<SapoDataConnectorProfileCredentials>(
    {
      basicAuthCredentials: s.optional(s.lazy(() => basicAuthCredentialsModelSchema)),
      oAuthCredentials: s.optional(s.lazy(() => oAuthCredentialsSchema)),
    },
    { additionalProperties: s.json() },
  );
