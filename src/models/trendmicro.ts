import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operation to be performed on the provided Trend Micro source fields. */
export const Trendmicro = {
  Projection: "PROJECTION",
  EqualTo: "EQUAL_TO",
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
export type Trendmicro = (typeof Trendmicro)[keyof typeof Trendmicro] | (string & {});

export const trendmicroSchema: EnumSchema<Trendmicro> = s.enumOf<Trendmicro>(Trendmicro);
