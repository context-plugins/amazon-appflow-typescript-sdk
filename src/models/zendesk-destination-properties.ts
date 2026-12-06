import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorHandlingConfigSchema, type ErrorHandlingConfig } from "./error-handling-config.js";
import {
  writeOperationTypeVariantDwroqwSchema,
  type WriteOperationTypeVariantDwroqw,
} from "./write-operation-type-variant-dwroqw.js";

export type ZendeskDestinationProperties = {
  /** The object specified in the Zendesk flow destination. */
  object: string;
  idFieldNames?: string[];
  errorHandlingConfig?: ErrorHandlingConfig;
  writeOperationType?: WriteOperationTypeVariantDwroqw;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const zendeskDestinationPropertiesSchema: Schema<ZendeskDestinationProperties> =
  s.object<ZendeskDestinationProperties>(
    {
      object: s.string(),
      idFieldNames: s.optional(s.array(s.string())),
      errorHandlingConfig: s.optional(s.lazy(() => errorHandlingConfigSchema)),
      writeOperationType: s.optional(s.lazy(() => writeOperationTypeVariantDwroqwSchema)),
    },
    { additionalProperties: s.json() },
  );
