import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authParameterSchema, type AuthParameter } from "./auth-parameter.js";

export type CustomAuthConfig = {
  /** The authentication type that the custom connector uses. */
  customAuthenticationType?: string;
  /** Information about authentication parameters required for authentication. */
  authParameters?: AuthParameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customAuthConfigSchema: Schema<CustomAuthConfig> = s.object<CustomAuthConfig>(
  {
    customAuthenticationType: s.optional(s.string()),
    authParameters: s.optional(s.array(s.lazy(() => authParameterSchema))),
  },
  { additionalProperties: s.json() },
);
