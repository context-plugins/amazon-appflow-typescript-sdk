import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SlackMetadata = {
  /** The desired authorization scope for the Slack account. */
  oAuthScopes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const slackMetadataSchema: Schema<SlackMetadata> = s.object<SlackMetadata>(
  {
    oAuthScopes: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
