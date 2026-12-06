import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * You can specify one of the following types: AUTOMATIC The default. Optimizes a flow for datasets
 * that fluctuate in size from small to large. For each flow run, Amazon AppFlow chooses to use the
 * SYNC or ASYNC API type based on the amount of data that the run transfers. SYNC A synchronous
 * API. This type of API optimizes a flow for small to medium-sized datasets. ASYNC An asynchronous
 * API. This type of API optimizes a flow for large datasets.
 */
export const TypeDataTransferApi = {
  Sync: "SYNC",
  Async: "ASYNC",
  Automatic: "AUTOMATIC",
} as const;
export type TypeDataTransferApi =
  | (typeof TypeDataTransferApi)[keyof typeof TypeDataTransferApi]
  | (string & {});

export const typeDataTransferApiSchema: EnumSchema<TypeDataTransferApi> =
  s.enumOf<TypeDataTransferApi>(TypeDataTransferApi);
