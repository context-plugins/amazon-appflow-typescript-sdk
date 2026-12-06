import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateConnectorRegistrationResponse = {
  /** The ARN of the connector being updated. */
  connectorArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateConnectorRegistrationResponseSchema: Schema<UpdateConnectorRegistrationResponse> =
  s.object<UpdateConnectorRegistrationResponse>(
    {
      connectorArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
