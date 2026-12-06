import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SapoDataParallelismConfig = {
  /**
   * The maximum number of processes that Amazon AppFlow runs at the same time when it retrieves
   * your data from your SAP application.
   */
  maxParallelism: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sapoDataParallelismConfigSchema: Schema<SapoDataParallelismConfig> =
  s.object<SapoDataParallelismConfig>(
    {
      maxParallelism: s.int(),
    },
    { additionalProperties: s.json() },
  );
