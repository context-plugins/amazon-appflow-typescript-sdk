import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Oauth2GrantTypesSupported = {
  ClientCredentials: "CLIENT_CREDENTIALS",
  AuthorizationCode: "AUTHORIZATION_CODE",
  JwtBearer: "JWT_BEARER",
} as const;
export type Oauth2GrantTypesSupported =
  | (typeof Oauth2GrantTypesSupported)[keyof typeof Oauth2GrantTypesSupported]
  | (string & {});

export const oauth2GrantTypesSupportedSchema: EnumSchema<Oauth2GrantTypesSupported> =
  s.enumOf<Oauth2GrantTypesSupported>(Oauth2GrantTypesSupported);
