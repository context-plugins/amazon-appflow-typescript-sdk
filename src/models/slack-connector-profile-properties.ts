import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SlackConnectorProfileProperties = {
  /** The location of the Slack resource. */
  instanceUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const slackConnectorProfilePropertiesSchema: Schema<SlackConnectorProfileProperties> =
  s.object<SlackConnectorProfileProperties>(
    {
      instanceUrl: s.string(),
    },
    { additionalProperties: s.json() },
  );
