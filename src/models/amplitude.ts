import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operation to be performed on the provided Amplitude source fields. */
export const Amplitude = {
  Between: "BETWEEN",
} as const;
export type Amplitude = (typeof Amplitude)[keyof typeof Amplitude] | (string & {});

export const amplitudeSchema: EnumSchema<Amplitude> = s.enumOf<Amplitude>(Amplitude);
