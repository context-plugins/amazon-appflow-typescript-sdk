import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PardotConnectorProfileProperties = {
  /** The location of the Salesforce Pardot resource. */
  instanceUrl?: string;
  /** Indicates whether the connector profile applies to a sandbox or production environment. */
  isSandboxEnvironment?: boolean;
  /** The business unit id of Salesforce Pardot instance. */
  businessUnitId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pardotConnectorProfilePropertiesSchema: Schema<PardotConnectorProfileProperties> =
  s.object<PardotConnectorProfileProperties>(
    {
      instanceUrl: s.optional(s.string()),
      isSandboxEnvironment: s.optional(s.boolean()),
      businessUnitId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
