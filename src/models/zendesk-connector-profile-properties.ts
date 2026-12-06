import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ZendeskConnectorProfileProperties = {
  /** The location of the Zendesk resource. */
  instanceUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const zendeskConnectorProfilePropertiesSchema: Schema<ZendeskConnectorProfileProperties> =
  s.object<ZendeskConnectorProfileProperties>(
    {
      instanceUrl: s.string(),
    },
    { additionalProperties: s.json() },
  );
