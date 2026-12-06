import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DatadogConnectorProfileProperties = {
  /** The location of the Datadog resource. */
  instanceUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datadogConnectorProfilePropertiesSchema: Schema<DatadogConnectorProfileProperties> =
  s.object<DatadogConnectorProfileProperties>(
    {
      instanceUrl: s.string(),
    },
    { additionalProperties: s.json() },
  );
