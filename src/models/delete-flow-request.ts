import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteFlowRequest = {
  /**
   * The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-)
   * only.
   */
  flowName: string;
  /** Indicates whether Amazon AppFlow should delete the flow, even if it is currently in use. */
  forceDelete?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFlowRequestSchema: Schema<DeleteFlowRequest> = s.object<DeleteFlowRequest>(
  {
    flowName: s.string(),
    forceDelete: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
