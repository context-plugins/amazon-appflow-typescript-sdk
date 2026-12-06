import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiKeyCredentials = {
  /** The API key required for API key authentication. */
  apiKey: string;
  /** The API secret key required for API key authentication. */
  apiSecretKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiKeyCredentialsSchema: Schema<ApiKeyCredentials> = s.object<ApiKeyCredentials>(
  {
    apiKey: s.string(),
    apiSecretKey: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
