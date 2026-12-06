import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectorProfileCredentialsSchema,
  type ConnectorProfileCredentials,
} from "./connector-profile-credentials.js";
import {
  connectorProfilePropertiesSchema,
  type ConnectorProfileProperties,
} from "./connector-profile-properties.js";

export type ConnectorProfileConfig = {
  connectorProfileProperties: ConnectorProfileProperties;
  connectorProfileCredentials?: ConnectorProfileCredentials;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorProfileConfigSchema: Schema<ConnectorProfileConfig> = s.object<ConnectorProfileConfig>(
  {
    connectorProfileProperties: connectorProfilePropertiesSchema,
    connectorProfileCredentials: s.optional(s.lazy(() => connectorProfileCredentialsSchema)),
  },
  { additionalProperties: s.json() },
);
