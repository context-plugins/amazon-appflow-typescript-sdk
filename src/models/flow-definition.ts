import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationConnectorTypeSchema,
  type DestinationConnectorType,
} from "./destination-connector-type.js";
import { executionDetailsSchema, type ExecutionDetails } from "./execution-details.js";
import { flowStatusSchema, type FlowStatus } from "./flow-status.js";
import { sourceConnectorTypeSchema, type SourceConnectorType } from "./source-connector-type.js";
import { triggerTypeSchema, type TriggerType } from "./trigger-type.js";

export type FlowDefinition = {
  /** The flow's Amazon Resource Name (ARN). */
  flowArn?: string;
  /** A user-entered description of the flow. */
  description?: string;
  /**
   * The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-)
   * only.
   */
  flowName?: string;
  /** Indicates the current status of the flow. */
  flowStatus?: FlowStatus;
  /** Specifies the source connector type, such as Salesforce, Amazon S3, Amplitude, and so on. */
  sourceConnectorType?: SourceConnectorType;
  /** The label of the source connector in the flow. */
  sourceConnectorLabel?: string;
  /**
   * Specifies the destination connector type, such as Salesforce, Amazon S3, Amplitude, and so on.
   */
  destinationConnectorType?: DestinationConnectorType;
  /** The label of the destination connector in the flow. */
  destinationConnectorLabel?: string;
  /** Specifies the type of flow trigger. This can be OnDemand, Scheduled, or Event. */
  triggerType?: TriggerType;
  /** Specifies when the flow was created. */
  createdAt?: Date;
  /** Specifies when the flow was last updated. */
  lastUpdatedAt?: Date;
  /** The ARN of the user who created the flow. */
  createdBy?: string;
  /** Specifies the account user name that most recently updated the flow. */
  lastUpdatedBy?: string;
  /** The tags used to organize, track, or control access for your flow. */
  tags?: Record<string, string>;
  lastRunExecutionDetails?: ExecutionDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowDefinitionSchema: Schema<FlowDefinition> = s.object<FlowDefinition>(
  {
    flowArn: s.optional(s.string()),
    description: s.optional(s.string()),
    flowName: s.optional(s.string()),
    flowStatus: s.optional(s.lazy(() => flowStatusSchema)),
    sourceConnectorType: s.optional(s.lazy(() => sourceConnectorTypeSchema)),
    sourceConnectorLabel: s.optional(s.string()),
    destinationConnectorType: s.optional(s.lazy(() => destinationConnectorTypeSchema)),
    destinationConnectorLabel: s.optional(s.string()),
    triggerType: s.optional(s.lazy(() => triggerTypeSchema)),
    createdAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    lastUpdatedBy: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    lastRunExecutionDetails: s.optional(s.lazy(() => executionDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
