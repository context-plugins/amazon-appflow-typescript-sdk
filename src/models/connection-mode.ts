import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates the connection mode and if it is public or private. */
export const ConnectionMode = {
  Public: "Public",
  Private: "Private",
} as const;
export type ConnectionMode = (typeof ConnectionMode)[keyof typeof ConnectionMode] | (string & {});

export const connectionModeSchema: EnumSchema<ConnectionMode> = s.enumOf<ConnectionMode>(ConnectionMode);
