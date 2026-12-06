import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterConnectorResponse = {
  /** The ARN of the connector being registered. */
  connectorArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerConnectorResponseSchema: Schema<RegisterConnectorResponse> =
  s.object<RegisterConnectorResponse>(
    {
      connectorArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
