import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorHandlingConfigSchema, type ErrorHandlingConfig } from "./error-handling-config.js";

export type HoneycodeDestinationProperties = {
  /** The object specified in the Amazon Honeycode flow destination. */
  object: string;
  errorHandlingConfig?: ErrorHandlingConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const honeycodeDestinationPropertiesSchema: Schema<HoneycodeDestinationProperties> =
  s.object<HoneycodeDestinationProperties>(
    {
      object: s.string(),
      errorHandlingConfig: s.optional(s.lazy(() => errorHandlingConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
