import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The authentication type that the custom connector uses for authenticating while creating a
 * connector profile.
 */
export const AuthenticationType = {
  Oauth2: "OAUTH2",
  Apikey: "APIKEY",
  Basic: "BASIC",
  Custom: "CUSTOM",
} as const;
export type AuthenticationType = (typeof AuthenticationType)[keyof typeof AuthenticationType] | (string & {});

export const authenticationTypeSchema: EnumSchema<AuthenticationType> =
  s.enumOf<AuthenticationType>(AuthenticationType);
