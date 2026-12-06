import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeDataTransferApiSchema, type TypeDataTransferApi } from "./type-data-transfer-api.js";

export type DataTransferApi = {
  /** The name of the connector application API. */
  name?: string;
  /**
   * You can specify one of the following types: AUTOMATIC The default. Optimizes a flow for
   * datasets that fluctuate in size from small to large. For each flow run, Amazon AppFlow chooses
   * to use the SYNC or ASYNC API type based on the amount of data that the run transfers. SYNC A
   * synchronous API. This type of API optimizes a flow for small to medium-sized datasets. ASYNC An
   * asynchronous API. This type of API optimizes a flow for large datasets.
   */
  type?: TypeDataTransferApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTransferApiSchema: Schema<DataTransferApi> = s.object<DataTransferApi>(
  {
    name: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeDataTransferApiSchema)),
    _keysMap: {
      name: "Name",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
