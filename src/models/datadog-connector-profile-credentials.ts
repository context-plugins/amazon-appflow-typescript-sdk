import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DatadogConnectorProfileCredentials = {
  /**
   * A unique alphanumeric identifier used to authenticate a user, developer, or calling program to
   * your API.
   */
  apiKey: string;
  /**
   * Application keys, in conjunction with your API key, give you full access to Datadog’s
   * programmatic API. Application keys are associated with the user account that created them. The
   * application key is used to log all requests made to the API.
   */
  applicationKey: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datadogConnectorProfileCredentialsSchema: Schema<DatadogConnectorProfileCredentials> =
  s.object<DatadogConnectorProfileCredentials>(
    {
      apiKey: s.string(),
      applicationKey: s.string(),
    },
    { additionalProperties: s.json() },
  );
