import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InforNexusConnectorProfileProperties = {
  /** The location of the Infor Nexus resource. */
  instanceUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inforNexusConnectorProfilePropertiesSchema: Schema<InforNexusConnectorProfileProperties> =
  s.object<InforNexusConnectorProfileProperties>(
    {
      instanceUrl: s.string(),
    },
    { additionalProperties: s.json() },
  );
