import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SingularConnectorProfileCredentials = {
  /**
   * A unique alphanumeric identifier used to authenticate a user, developer, or calling program to
   * your API.
   */
  apiKey: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const singularConnectorProfileCredentialsSchema: Schema<SingularConnectorProfileCredentials> =
  s.object<SingularConnectorProfileCredentials>(
    {
      apiKey: s.string(),
    },
    { additionalProperties: s.json() },
  );
