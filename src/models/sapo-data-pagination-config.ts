import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SapoDataPaginationConfig = {
  /**
   * The maximum number of records that Amazon AppFlow receives in each page of the response from
   * your SAP application. For transfers of OData records, the maximum page size is 3,000. For
   * transfers of data that comes from an ODP provider, the maximum page size is 10,000.
   */
  maxPageSize: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sapoDataPaginationConfigSchema: Schema<SapoDataPaginationConfig> =
  s.object<SapoDataPaginationConfig>(
    {
      maxPageSize: s.int(),
    },
    { additionalProperties: s.json() },
  );
