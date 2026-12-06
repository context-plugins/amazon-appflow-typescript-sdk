import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DataTransferApiSalesforceMetadata = {
  Automatic: "AUTOMATIC",
  Bulkv2: "BULKV2",
  RestSync: "REST_SYNC",
} as const;
export type DataTransferApiSalesforceMetadata =
  | (typeof DataTransferApiSalesforceMetadata)[keyof typeof DataTransferApiSalesforceMetadata]
  | (string & {});

export const dataTransferApiSalesforceMetadataSchema: EnumSchema<DataTransferApiSalesforceMetadata> =
  s.enumOf<DataTransferApiSalesforceMetadata>(DataTransferApiSalesforceMetadata);
