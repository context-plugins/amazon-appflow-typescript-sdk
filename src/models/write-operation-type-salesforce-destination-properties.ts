import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * This specifies the type of write operation to be performed in Salesforce. When the value is
 * UPSERT, then idFieldNames is required.
 */
export const WriteOperationTypeSalesforceDestinationProperties = {
  Insert: "INSERT",
  Upsert: "UPSERT",
  Update: "UPDATE",
  Delete: "DELETE",
} as const;
export type WriteOperationTypeSalesforceDestinationProperties =
  | (typeof WriteOperationTypeSalesforceDestinationProperties)[keyof typeof WriteOperationTypeSalesforceDestinationProperties]
  | (string & {});

export const writeOperationTypeSalesforceDestinationPropertiesSchema: EnumSchema<WriteOperationTypeSalesforceDestinationProperties> =
  s.enumOf<WriteOperationTypeSalesforceDestinationProperties>(
    WriteOperationTypeSalesforceDestinationProperties,
  );
