import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RedshiftConnectorProfileCredentials = {
  /** The name of the user. */
  username?: string;
  /** The password that corresponds to the user name. */
  password?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftConnectorProfileCredentialsSchema: Schema<RedshiftConnectorProfileCredentials> =
  s.object<RedshiftConnectorProfileCredentials>(
    {
      username: s.optional(s.string()),
      password: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
