import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorHandlingConfigSchema, type ErrorHandlingConfig } from "./error-handling-config.js";
import {
  successResponseHandlingConfigSchema,
  type SuccessResponseHandlingConfig,
} from "./success-response-handling-config.js";
import {
  writeOperationTypeVariantDwroqwSchema,
  type WriteOperationTypeVariantDwroqw,
} from "./write-operation-type-variant-dwroqw.js";

export type SapoDataDestinationProperties = {
  /** The object path specified in the SAPOData flow destination. */
  objectPath: string;
  successResponseHandlingConfig?: SuccessResponseHandlingConfig;
  idFieldNames?: string[];
  errorHandlingConfig?: ErrorHandlingConfig;
  writeOperationType?: WriteOperationTypeVariantDwroqw;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sapoDataDestinationPropertiesSchema: Schema<SapoDataDestinationProperties> =
  s.object<SapoDataDestinationProperties>(
    {
      objectPath: s.string(),
      successResponseHandlingConfig: s.optional(s.lazy(() => successResponseHandlingConfigSchema)),
      idFieldNames: s.optional(s.array(s.string())),
      errorHandlingConfig: s.optional(s.lazy(() => errorHandlingConfigSchema)),
      writeOperationType: s.optional(s.lazy(() => writeOperationTypeVariantDwroqwSchema)),
    },
    { additionalProperties: s.json() },
  );
