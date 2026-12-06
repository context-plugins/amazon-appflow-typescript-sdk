import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldTypeDetailsSchema, type FieldTypeDetails } from "./field-type-details.js";

export type SupportedFieldTypeDetails = {
  v1: FieldTypeDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const supportedFieldTypeDetailsSchema: Schema<SupportedFieldTypeDetails> =
  s.object<SupportedFieldTypeDetails>(
    {
      v1: fieldTypeDetailsSchema,
    },
    { additionalProperties: s.json() },
  );
