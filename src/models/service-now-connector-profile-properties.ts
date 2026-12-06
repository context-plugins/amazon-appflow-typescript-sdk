import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceNowConnectorProfileProperties = {
  /** The location of the ServiceNow resource. */
  instanceUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceNowConnectorProfilePropertiesSchema: Schema<ServiceNowConnectorProfileProperties> =
  s.object<ServiceNowConnectorProfileProperties>(
    {
      instanceUrl: s.string(),
    },
    { additionalProperties: s.json() },
  );
