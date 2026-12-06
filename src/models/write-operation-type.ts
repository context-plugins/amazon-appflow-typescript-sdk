import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the type of write operation to be performed in the custom connector when it's used as
 * destination.
 */
export const WriteOperationType = {
  Insert: "INSERT",
  Upsert: "UPSERT",
  Update: "UPDATE",
  Delete: "DELETE",
} as const;
export type WriteOperationType = (typeof WriteOperationType)[keyof typeof WriteOperationType] | (string & {});

export const writeOperationTypeSchema: EnumSchema<WriteOperationType> =
  s.enumOf<WriteOperationType>(WriteOperationType);
