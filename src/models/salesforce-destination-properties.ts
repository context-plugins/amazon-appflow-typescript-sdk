import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataTransferApiSalesforceDestinationPropertiesSchema,
  type DataTransferApiSalesforceDestinationProperties,
} from "./data-transfer-api-salesforce-destination-properties.js";
import { errorHandlingConfigSchema, type ErrorHandlingConfig } from "./error-handling-config.js";
import {
  writeOperationTypeSalesforceDestinationPropertiesSchema,
  type WriteOperationTypeSalesforceDestinationProperties,
} from "./write-operation-type-salesforce-destination-properties.js";

export type SalesforceDestinationProperties = {
  /** The object specified in the Salesforce flow destination. */
  object: string;
  /**
   * The name of the field that Amazon AppFlow uses as an ID when performing a write operation such
   * as update or delete.
   */
  idFieldNames?: string[];
  errorHandlingConfig?: ErrorHandlingConfig;
  /**
   * This specifies the type of write operation to be performed in Salesforce. When the value is
   * UPSERT, then idFieldNames is required.
   */
  writeOperationType?: WriteOperationTypeSalesforceDestinationProperties;
  /**
   * Specifies which Salesforce API is used by Amazon AppFlow when your flow transfers data to
   * Salesforce. AUTOMATIC The default. Amazon AppFlow selects which API to use based on the number
   * of records that your flow transfers to Salesforce. If your flow transfers fewer than 1,000
   * records, Amazon AppFlow uses Salesforce REST API. If your flow transfers 1,000 records or more,
   * Amazon AppFlow uses Salesforce Bulk API 2.0. Each of these Salesforce APIs structures data
   * differently. If Amazon AppFlow selects the API automatically, be aware that, for recurring
   * flows, the data output might vary from one flo
   */
  dataTransferApi?: DataTransferApiSalesforceDestinationProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const salesforceDestinationPropertiesSchema: Schema<SalesforceDestinationProperties> =
  s.object<SalesforceDestinationProperties>(
    {
      object: s.string(),
      idFieldNames: s.optional(s.array(s.string())),
      errorHandlingConfig: s.optional(s.lazy(() => errorHandlingConfigSchema)),
      writeOperationType: s.optional(s.lazy(() => writeOperationTypeSalesforceDestinationPropertiesSchema)),
      dataTransferApi: s.optional(s.lazy(() => dataTransferApiSalesforceDestinationPropertiesSchema)),
    },
    { additionalProperties: s.json() },
  );
