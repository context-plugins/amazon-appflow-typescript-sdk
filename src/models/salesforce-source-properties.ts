import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataTransferApiSalesforceSourcePropertiesSchema,
  type DataTransferApiSalesforceSourceProperties,
} from "./data-transfer-api-salesforce-source-properties.js";

export type SalesforceSourceProperties = {
  /** The object specified in the Salesforce flow source. */
  object: string;
  /**
   * The flag that enables dynamic fetching of new (recently added) fields in the Salesforce objects
   * while running a flow.
   */
  enableDynamicFieldUpdate?: boolean;
  /** Indicates whether Amazon AppFlow includes deleted files in the flow run. */
  includeDeletedRecords?: boolean;
  /**
   * Specifies which Salesforce API is used by Amazon AppFlow when your flow transfers data from
   * Salesforce. AUTOMATIC The default. Amazon AppFlow selects which API to use based on the number
   * of records that your flow transfers from Salesforce. If your flow transfers fewer than
   * 1,000,000 records, Amazon AppFlow uses Salesforce REST API. If your flow transfers 1,000,000
   * records or more, Amazon AppFlow uses Salesforce Bulk API 2.0. Each of these Salesforce APIs
   * structures data differently. If Amazon AppFlow selects the API automatically, be aware that,
   * for recurring flows, the data output might vary
   */
  dataTransferApi?: DataTransferApiSalesforceSourceProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const salesforceSourcePropertiesSchema: Schema<SalesforceSourceProperties> =
  s.object<SalesforceSourceProperties>(
    {
      object: s.string(),
      enableDynamicFieldUpdate: s.optional(s.boolean()),
      includeDeletedRecords: s.optional(s.boolean()),
      dataTransferApi: s.optional(s.lazy(() => dataTransferApiSalesforceSourcePropertiesSchema)),
    },
    { additionalProperties: s.json() },
  );
