import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationFlowConfigSchema, type DestinationFlowConfig } from "./destination-flow-config.js";
import { metadataCatalogConfigSchema, type MetadataCatalogConfig } from "./metadata-catalog-config.js";
import { sourceFlowConfigSchema, type SourceFlowConfig } from "./source-flow-config.js";
import { taskSchema, type Task } from "./task.js";
import { triggerConfigSchema, type TriggerConfig } from "./trigger-config.js";

export type CreateFlowRequest = {
  /**
   * The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-)
   * only.
   */
  flowName: string;
  /** A description of the flow you want to create. */
  description?: string;
  /**
   * The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for
   * encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If
   * you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key.
   */
  kmsArn?: string;
  triggerConfig: TriggerConfig;
  sourceFlowConfig: SourceFlowConfig;
  /**
   * The configuration that controls how Amazon AppFlow places data in the destination connector.
   */
  destinationFlowConfigList: DestinationFlowConfig[];
  /** A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. */
  tasks: Task[];
  /** The tags used to organize, track, or control access for your flow. */
  tags?: Record<string, string>;
  metadataCatalogConfig?: MetadataCatalogConfig;
  /**
   * The clientToken parameter is an idempotency token. It ensures that your CreateFlow request
   * completes only once. You choose the value to pass. For example, if you don't receive a response
   * from your request, you can safely retry the request with the same clientToken parameter value.
   * If you omit a clientToken value, the Amazon Web Services SDK that you are using inserts a value
   * for you. This way, the SDK can safely retry requests multiple times after a network error. You
   * must provide your own value for other use cases. If you specify input parameters that differ
   * from your first request, an error
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFlowRequestSchema: Schema<CreateFlowRequest> = s.object<CreateFlowRequest>(
  {
    flowName: s.string(),
    description: s.optional(s.string()),
    kmsArn: s.optional(s.string()),
    triggerConfig: triggerConfigSchema,
    sourceFlowConfig: sourceFlowConfigSchema,
    destinationFlowConfigList: s.array(s.lazy(() => destinationFlowConfigSchema)),
    tasks: s.array(s.lazy(() => taskSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    metadataCatalogConfig: s.optional(s.lazy(() => metadataCatalogConfigSchema)),
    clientToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
