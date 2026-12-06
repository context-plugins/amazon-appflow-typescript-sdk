import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SupportedWriteOperation = {
  Insert: "INSERT",
  Upsert: "UPSERT",
  Update: "UPDATE",
  Delete: "DELETE",
} as const;
export type SupportedWriteOperation =
  | (typeof SupportedWriteOperation)[keyof typeof SupportedWriteOperation]
  | (string & {});

export const supportedWriteOperationSchema: EnumSchema<SupportedWriteOperation> =
  s.enumOf<SupportedWriteOperation>(SupportedWriteOperation);
