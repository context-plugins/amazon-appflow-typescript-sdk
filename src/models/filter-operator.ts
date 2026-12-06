import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FilterOperator = {
  Projection: "PROJECTION",
  LessThan: "LESS_THAN",
  GreaterThan: "GREATER_THAN",
  Contains: "CONTAINS",
  Between: "BETWEEN",
  LessThanOrEqualTo: "LESS_THAN_OR_EQUAL_TO",
  GreaterThanOrEqualTo: "GREATER_THAN_OR_EQUAL_TO",
  EqualTo: "EQUAL_TO",
  NotEqualTo: "NOT_EQUAL_TO",
  Addition: "ADDITION",
  Multiplication: "MULTIPLICATION",
  Division: "DIVISION",
  Subtraction: "SUBTRACTION",
  MaskAll: "MASK_ALL",
  MaskFirstN: "MASK_FIRST_N",
  MaskLastN: "MASK_LAST_N",
  ValidateNonNull: "VALIDATE_NON_NULL",
  ValidateNonZero: "VALIDATE_NON_ZERO",
  ValidateNonNegative: "VALIDATE_NON_NEGATIVE",
  ValidateNumeric: "VALIDATE_NUMERIC",
  NoOp: "NO_OP",
} as const;
export type FilterOperator = (typeof FilterOperator)[keyof typeof FilterOperator] | (string & {});

export const filterOperatorSchema: EnumSchema<FilterOperator> = s.enumOf<FilterOperator>(FilterOperator);
