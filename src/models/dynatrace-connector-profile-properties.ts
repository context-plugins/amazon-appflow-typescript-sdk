import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DynatraceConnectorProfileProperties = {
  /** The location of the Dynatrace resource. */
  instanceUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dynatraceConnectorProfilePropertiesSchema: Schema<DynatraceConnectorProfileProperties> =
  s.object<DynatraceConnectorProfileProperties>(
    {
      instanceUrl: s.string(),
    },
    { additionalProperties: s.json() },
  );
