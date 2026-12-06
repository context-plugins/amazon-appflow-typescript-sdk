import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BasicAuthCredentialsModel = {
  /** The username to use to connect to a resource. */
  username: string;
  /** The password to use to connect to a resource. */
  password: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const basicAuthCredentialsModelSchema: Schema<BasicAuthCredentialsModel> =
  s.object<BasicAuthCredentialsModel>(
    {
      username: s.string(),
      password: s.string(),
    },
    { additionalProperties: s.json() },
  );
