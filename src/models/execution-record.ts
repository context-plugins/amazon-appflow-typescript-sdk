import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionResultSchema, type ExecutionResult } from "./execution-result.js";
import { executionStatusSchema, type ExecutionStatus } from "./execution-status.js";
import { metadataCatalogDetailSchema, type MetadataCatalogDetail } from "./metadata-catalog-detail.js";

export type ExecutionRecord = {
  /** Specifies the identifier of the given flow run. */
  executionId?: string;
  /**
   * Specifies the flow run status and whether it is in progress, has completed successfully, or has
   * failed.
   */
  executionStatus?: ExecutionStatus;
  executionResult?: ExecutionResult;
  /** Specifies the start time of the flow run. */
  startedAt?: Date;
  /** Specifies the time of the most recent update. */
  lastUpdatedAt?: Date;
  /**
   * The timestamp that determines the first new or updated record to be transferred in the flow
   * run.
   */
  dataPullStartTime?: Date;
  /**
   * The timestamp that indicates the last new or updated record to be transferred in the flow run.
   */
  dataPullEndTime?: Date;
  /**
   * Describes the metadata catalog, metadata table, and data partitions that Amazon AppFlow used
   * for the associated flow run.
   */
  metadataCatalogDetails?: MetadataCatalogDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executionRecordSchema: Schema<ExecutionRecord> = s.object<ExecutionRecord>(
  {
    executionId: s.optional(s.string()),
    executionStatus: s.optional(s.lazy(() => executionStatusSchema)),
    executionResult: s.optional(s.lazy(() => executionResultSchema)),
    startedAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
    dataPullStartTime: s.optional(s.dateTime()),
    dataPullEndTime: s.optional(s.dateTime()),
    metadataCatalogDetails: s.optional(s.array(s.lazy(() => metadataCatalogDetailSchema))),
  },
  { additionalProperties: s.json() },
);
