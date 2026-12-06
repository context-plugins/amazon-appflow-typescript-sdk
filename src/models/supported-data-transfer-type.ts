import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SupportedDataTransferType = {
  Record: "RECORD",
  File: "FILE",
} as const;
export type SupportedDataTransferType =
  | (typeof SupportedDataTransferType)[keyof typeof SupportedDataTransferType]
  | (string & {});

export const supportedDataTransferTypeSchema: EnumSchema<SupportedDataTransferType> =
  s.enumOf<SupportedDataTransferType>(SupportedDataTransferType);
