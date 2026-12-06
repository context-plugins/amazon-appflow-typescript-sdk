import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SnowflakeConnectorProfileCredentials = {
  /** The name of the user. */
  username: string;
  /** The password that corresponds to the user name. */
  password?: string;
  /**
   * The RSA private key used for key pair authentication with Snowflake. Provide this instead of a
   * password when your Snowflake account uses key pair authentication.
   */
  privateKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snowflakeConnectorProfileCredentialsSchema: Schema<SnowflakeConnectorProfileCredentials> =
  s.object<SnowflakeConnectorProfileCredentials>(
    {
      username: s.string(),
      password: s.optional(s.string()),
      privateKey: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
