import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectorOperatorSchema, type ConnectorOperator } from "./connector-operator.js";
import { taskTypeSchema, type TaskType } from "./task-type.js";

export type Task = {
  /** The source fields to which a particular task is applied. */
  sourceFields: string[];
  connectorOperator?: ConnectorOperator;
  /**
   * A field in a destination connector, or a field value against which Amazon AppFlow validates a
   * source field.
   */
  destinationField?: string;
  /** Specifies the particular task implementation that Amazon AppFlow performs. */
  taskType: TaskType;
  /**
   * A map used to store task-related information. The execution service looks for particular
   * information based on the TaskType.
   */
  taskProperties?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskSchema: Schema<Task> = s.object<Task>(
  {
    sourceFields: s.array(s.string()),
    connectorOperator: s.optional(s.lazy(() => connectorOperatorSchema)),
    destinationField: s.optional(s.string()),
    taskType: taskTypeSchema,
    taskProperties: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
