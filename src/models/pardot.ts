import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operation to be performed on the provided Salesforce Pardot source fields. */
export const Pardot = {
  Projection: "PROJECTION",
  EqualTo: "EQUAL_TO",
  NoOp: "NO_OP",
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
} as const;
export type Pardot = (typeof Pardot)[keyof typeof Pardot] | (string & {});

export const pardotSchema: EnumSchema<Pardot> = s.enumOf<Pardot>(Pardot);
