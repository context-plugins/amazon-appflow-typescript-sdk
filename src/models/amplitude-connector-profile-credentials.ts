import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AmplitudeConnectorProfileCredentials = {
  /**
   * A unique alphanumeric identifier used to authenticate a user, developer, or calling program to
   * your API.
   */
  apiKey: string;
  /** The Secret Access Key portion of the credentials. */
  secretKey: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const amplitudeConnectorProfileCredentialsSchema: Schema<AmplitudeConnectorProfileCredentials> =
  s.object<AmplitudeConnectorProfileCredentials>(
    {
      apiKey: s.string(),
      secretKey: s.string(),
    },
    { additionalProperties: s.json() },
  );
