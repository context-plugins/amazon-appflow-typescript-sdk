import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { oAuth2PropertiesSchema, type OAuth2Properties } from "./oauth2-properties.js";

export type CustomConnectorProfileProperties = {
  /** A map of properties that are required to create a profile for the custom connector. */
  profileProperties?: Record<string, string>;
  oAuth2Properties?: OAuth2Properties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customConnectorProfilePropertiesSchema: Schema<CustomConnectorProfileProperties> =
  s.object<CustomConnectorProfileProperties>(
    {
      profileProperties: s.optional(s.record(s.string(), s.string())),
      oAuth2Properties: s.optional(s.lazy(() => oAuth2PropertiesSchema)),
    },
    { additionalProperties: s.json() },
  );
