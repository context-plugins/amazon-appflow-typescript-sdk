import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomAuthCredentials = {
  /** The custom authentication type that the connector uses. */
  customAuthenticationType: string;
  /** A map that holds custom authentication credentials. */
  credentialsMap?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customAuthCredentialsSchema: Schema<CustomAuthCredentials> = s.object<CustomAuthCredentials>(
  {
    customAuthenticationType: s.string(),
    credentialsMap: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
