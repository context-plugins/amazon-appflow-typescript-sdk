import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operation to be performed on the provided SAPOData source fields. */
export const SapoData = {
  Projection: "PROJECTION",
  LessThan: "LESS_THAN",
  Contains: "CONTAINS",
  GreaterThan: "GREATER_THAN",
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
export type SapoData = (typeof SapoData)[keyof typeof SapoData] | (string & {});

export const sapoDataSchema: EnumSchema<SapoData> = s.enumOf<SapoData>(SapoData);
