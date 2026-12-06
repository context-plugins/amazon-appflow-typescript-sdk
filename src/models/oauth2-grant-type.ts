import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The OAuth 2.0 grant type used by connector for OAuth 2.0 authentication. */
export const OAuth2GrantType = {
  ClientCredentials: "CLIENT_CREDENTIALS",
  AuthorizationCode: "AUTHORIZATION_CODE",
  JwtBearer: "JWT_BEARER",
} as const;
export type OAuth2GrantType = (typeof OAuth2GrantType)[keyof typeof OAuth2GrantType] | (string & {});

export const oAuth2GrantTypeSchema: EnumSchema<OAuth2GrantType> = s.enumOf<OAuth2GrantType>(OAuth2GrantType);
