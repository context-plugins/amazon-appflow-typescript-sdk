import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ErrorInfo = {
  /** Specifies the failure count for the attempted flow. */
  putFailuresCount?: number;
  /** Specifies the error message that appears if a flow fails. */
  executionMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorInfoSchema: Schema<ErrorInfo> = s.object<ErrorInfo>(
  {
    putFailuresCount: s.optional(s.int()),
    executionMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
