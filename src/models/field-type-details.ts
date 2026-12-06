import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterOperatorSchema, type FilterOperator } from "./filter-operator.js";
import { rangeSchema, type Range } from "./range.js";

export type FieldTypeDetails = {
  /** The type of field, such as string, integer, date, and so on. */
  fieldType: string;
  /** The list of operators supported by a field. */
  filterOperators: FilterOperator[];
  /**
   * The list of values that a field can contain. For example, a Boolean fieldType can have two
   * values: "true" and "false".
   */
  supportedValues?: string[];
  /** The regular expression pattern for the field name. */
  valueRegexPattern?: string;
  /** The date format that the field supports. */
  supportedDateFormat?: string;
  fieldValueRange?: Range;
  fieldLengthRange?: Range;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldTypeDetailsSchema: Schema<FieldTypeDetails> = s.object<FieldTypeDetails>(
  {
    fieldType: s.string(),
    filterOperators: s.array(s.lazy(() => filterOperatorSchema)),
    supportedValues: s.optional(s.array(s.string())),
    valueRegexPattern: s.optional(s.string()),
    supportedDateFormat: s.optional(s.string()),
    fieldValueRange: s.optional(s.lazy(() => rangeSchema)),
    fieldLengthRange: s.optional(s.lazy(() => rangeSchema)),
  },
  { additionalProperties: s.json() },
);
