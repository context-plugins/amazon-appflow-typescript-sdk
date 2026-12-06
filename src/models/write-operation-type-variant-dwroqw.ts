import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const WriteOperationTypeVariantDwroqw = {
  Insert: "INSERT",
  Upsert: "UPSERT",
  Update: "UPDATE",
  Delete: "DELETE",
} as const;
export type WriteOperationTypeVariantDwroqw =
  | (typeof WriteOperationTypeVariantDwroqw)[keyof typeof WriteOperationTypeVariantDwroqw]
  | (string & {});

export const writeOperationTypeVariantDwroqwSchema: EnumSchema<WriteOperationTypeVariantDwroqw> =
  s.enumOf<WriteOperationTypeVariantDwroqw>(WriteOperationTypeVariantDwroqw);
