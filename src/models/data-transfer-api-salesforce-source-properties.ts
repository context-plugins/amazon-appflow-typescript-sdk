import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies which Salesforce API is used by Amazon AppFlow when your flow transfers data from
 * Salesforce. AUTOMATIC The default. Amazon AppFlow selects which API to use based on the number of
 * records that your flow transfers from Salesforce. If your flow transfers fewer than 1,000,000
 * records, Amazon AppFlow uses Salesforce REST API. If your flow transfers 1,000,000 records or
 * more, Amazon AppFlow uses Salesforce Bulk API 2.0. Each of these Salesforce APIs structures data
 * differently. If Amazon AppFlow selects the API automatically, be aware that, for recurring flows,
 * the data output might vary
 */
export const DataTransferApiSalesforceSourceProperties = {
  Automatic: "AUTOMATIC",
  Bulkv2: "BULKV2",
  RestSync: "REST_SYNC",
} as const;
export type DataTransferApiSalesforceSourceProperties =
  | (typeof DataTransferApiSalesforceSourceProperties)[keyof typeof DataTransferApiSalesforceSourceProperties]
  | (string & {});

export const dataTransferApiSalesforceSourcePropertiesSchema: EnumSchema<DataTransferApiSalesforceSourceProperties> =
  s.enumOf<DataTransferApiSalesforceSourceProperties>(DataTransferApiSalesforceSourceProperties);
