import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationFlowConfigSchema, type DestinationFlowConfig } from "./destination-flow-config.js";
import { executionDetailsSchema, type ExecutionDetails } from "./execution-details.js";
import { flowStatusSchema, type FlowStatus } from "./flow-status.js";
import { metadataCatalogConfigSchema, type MetadataCatalogConfig } from "./metadata-catalog-config.js";
import { metadataCatalogDetailSchema, type MetadataCatalogDetail } from "./metadata-catalog-detail.js";
import { sourceFlowConfigSchema, type SourceFlowConfig } from "./source-flow-config.js";
import { taskSchema, type Task } from "./task.js";
import { triggerConfigSchema, type TriggerConfig } from "./trigger-config.js";

export type DescribeFlowResponse = {
  /** The flow's Amazon Resource Name (ARN). */
  flowArn?: string;
  /** A description of the flow. */
  description?: string;
  /**
   * The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-)
   * only.
   */
  flowName?: string;
  /**
   * The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for
   * encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If
   * you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key.
   */
  kmsArn?: string;
  /** Indicates the current status of the flow. */
  flowStatus?: FlowStatus;
  /**
   * Contains an error message if the flow status is in a suspended or error state. This applies
   * only to scheduled or event-triggered flows.
   */
  flowStatusMessage?: string;
  sourceFlowConfig?: SourceFlowConfig;
  /**
   * The configuration that controls how Amazon AppFlow transfers data to the destination connector.
   */
  destinationFlowConfigList?: DestinationFlowConfig[];
  lastRunExecutionDetails?: ExecutionDetails;
  triggerConfig?: TriggerConfig;
  /** A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. */
  tasks?: Task[];
  /** Specifies when the flow was created. */
  createdAt?: Date;
  /** Specifies when the flow was last updated. */
  lastUpdatedAt?: Date;
  /** The ARN of the user who created the flow. */
  createdBy?: string;
  /** Specifies the user name of the account that performed the most recent update. */
  lastUpdatedBy?: string;
  /** The tags used to organize, track, or control access for your flow. */
  tags?: Record<string, string>;
  metadataCatalogConfig?: MetadataCatalogConfig;
  /**
   * Describes the metadata catalog, metadata table, and data partitions that Amazon AppFlow used
   * for the associated flow run.
   */
  lastRunMetadataCatalogDetails?: MetadataCatalogDetail[];
  /**
   * The version number of your data schema. Amazon AppFlow assigns this version number. The version
   * number increases by one when you change any of the following settings in your flow
   * configuration: Source-to-destination field mappings Field data types Partition keys
   */
  schemaVersion?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFlowResponseSchema: Schema<DescribeFlowResponse> = s.object<DescribeFlowResponse>(
  {
    flowArn: s.optional(s.string()),
    description: s.optional(s.string()),
    flowName: s.optional(s.string()),
    kmsArn: s.optional(s.string()),
    flowStatus: s.optional(s.lazy(() => flowStatusSchema)),
    flowStatusMessage: s.optional(s.string()),
    sourceFlowConfig: s.optional(s.lazy(() => sourceFlowConfigSchema)),
    destinationFlowConfigList: s.optional(s.array(s.lazy(() => destinationFlowConfigSchema))),
    lastRunExecutionDetails: s.optional(s.lazy(() => executionDetailsSchema)),
    triggerConfig: s.optional(s.lazy(() => triggerConfigSchema)),
    tasks: s.optional(s.array(s.lazy(() => taskSchema))),
    createdAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    lastUpdatedBy: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    metadataCatalogConfig: s.optional(s.lazy(() => metadataCatalogConfigSchema)),
    lastRunMetadataCatalogDetails: s.optional(s.array(s.lazy(() => metadataCatalogDetailSchema))),
    schemaVersion: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
