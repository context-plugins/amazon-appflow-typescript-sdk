import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateConnectorProfileResponse = {
  /** The Amazon Resource Name (ARN) of the connector profile. */
  connectorProfileArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateConnectorProfileResponseSchema: Schema<UpdateConnectorProfileResponse> =
  s.object<UpdateConnectorProfileResponse>(
    {
      connectorProfileArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
