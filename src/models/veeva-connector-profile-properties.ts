import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VeevaConnectorProfileProperties = {
  /** The location of the Veeva resource. */
  instanceUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const veevaConnectorProfilePropertiesSchema: Schema<VeevaConnectorProfileProperties> =
  s.object<VeevaConnectorProfileProperties>(
    {
      instanceUrl: s.string(),
    },
    { additionalProperties: s.json() },
  );
