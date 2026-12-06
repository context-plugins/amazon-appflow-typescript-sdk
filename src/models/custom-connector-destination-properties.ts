import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorHandlingConfigSchema, type ErrorHandlingConfig } from "./error-handling-config.js";
import { writeOperationTypeSchema, type WriteOperationType } from "./write-operation-type.js";

export type CustomConnectorDestinationProperties = {
  /** The entity specified in the custom connector as a destination in the flow. */
  entityName: string;
  errorHandlingConfig?: ErrorHandlingConfig;
  /**
   * Specifies the type of write operation to be performed in the custom connector when it's used as
   * destination.
   */
  writeOperationType?: WriteOperationType;
  /**
   * The name of the field that Amazon AppFlow uses as an ID when performing a write operation such
   * as update, delete, or upsert.
   */
  idFieldNames?: string[];
  /**
   * The custom properties that are specific to the connector when it's used as a destination in the
   * flow.
   */
  customProperties?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customConnectorDestinationPropertiesSchema: Schema<CustomConnectorDestinationProperties> =
  s.object<CustomConnectorDestinationProperties>(
    {
      entityName: s.string(),
      errorHandlingConfig: s.optional(s.lazy(() => errorHandlingConfigSchema)),
      writeOperationType: s.optional(s.lazy(() => writeOperationTypeSchema)),
      idFieldNames: s.optional(s.array(s.string())),
      customProperties: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
