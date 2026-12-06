import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { oAuth2GrantTypeSchema, type OAuth2GrantType } from "./oauth2-grant-type.js";

export type OAuth2Properties = {
  /** The token URL required for OAuth 2.0 authentication. */
  tokenUrl: string;
  /** The OAuth 2.0 grant type used by connector for OAuth 2.0 authentication. */
  oAuth2GrantType: OAuth2GrantType;
  /**
   * Associates your token URL with a map of properties that you define. Use this parameter to
   * provide any additional details that the connector requires to authenticate your request.
   */
  tokenUrlCustomProperties?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oAuth2PropertiesSchema: Schema<OAuth2Properties> = s.object<OAuth2Properties>(
  {
    tokenUrl: s.string(),
    oAuth2GrantType: oAuth2GrantTypeSchema,
    tokenUrlCustomProperties: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
