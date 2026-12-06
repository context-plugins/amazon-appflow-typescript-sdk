import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sapoDataPaginationConfigSchema,
  type SapoDataPaginationConfig,
} from "./sapo-data-pagination-config.js";
import {
  sapoDataParallelismConfigSchema,
  type SapoDataParallelismConfig,
} from "./sapo-data-parallelism-config.js";

export type SapoDataSourceProperties = {
  /** The object path specified in the SAPOData flow source. */
  objectPath?: string;
  parallelismConfig?: SapoDataParallelismConfig;
  paginationConfig?: SapoDataPaginationConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sapoDataSourcePropertiesSchema: Schema<SapoDataSourceProperties> =
  s.object<SapoDataSourceProperties>(
    {
      objectPath: s.optional(s.string()),
      parallelismConfig: s.optional(s.lazy(() => sapoDataParallelismConfigSchema)),
      paginationConfig: s.optional(s.lazy(() => sapoDataPaginationConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
