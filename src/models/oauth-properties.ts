import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OAuthProperties = {
  /**
   * The token url required to fetch access/refresh tokens using authorization code and also to
   * refresh expired access token using refresh token.
   */
  tokenUrl: string;
  /**
   * The authorization code url required to redirect to SAP Login Page to fetch authorization code
   * for OAuth type authentication.
   */
  authCodeUrl: string;
  /** The OAuth scopes required for OAuth type authentication. */
  oAuthScopes: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oAuthPropertiesSchema: Schema<OAuthProperties> = s.object<OAuthProperties>(
  {
    tokenUrl: s.string(),
    authCodeUrl: s.string(),
    oAuthScopes: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
