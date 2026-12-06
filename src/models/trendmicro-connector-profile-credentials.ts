import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TrendmicroConnectorProfileCredentials = {
  /** The Secret Access Key portion of the credentials. */
  apiSecretKey: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trendmicroConnectorProfileCredentialsSchema: Schema<TrendmicroConnectorProfileCredentials> =
  s.object<TrendmicroConnectorProfileCredentials>(
    {
      apiSecretKey: s.string(),
    },
    { additionalProperties: s.json() },
  );
