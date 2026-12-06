import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectorServerException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorServerExceptionSchema: Schema<ConnectorServerException> =
  s.object<ConnectorServerException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
