import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the particular task implementation that Amazon AppFlow performs. */
export const TaskType = {
  Arithmetic: "Arithmetic",
  Filter: "Filter",
  Map: "Map",
  MapAll: "Map_all",
  Mask: "Mask",
  Merge: "Merge",
  Passthrough: "Passthrough",
  Truncate: "Truncate",
  Validate: "Validate",
  Partition: "Partition",
} as const;
export type TaskType = (typeof TaskType)[keyof typeof TaskType] | (string & {});

export const taskTypeSchema: EnumSchema<TaskType> = s.enumOf<TaskType>(TaskType);
