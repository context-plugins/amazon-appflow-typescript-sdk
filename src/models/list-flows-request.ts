import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListFlowsRequest = {
  /** Specifies the maximum number of items that should be returned in the result set. */
  maxResults?: number;
  /** The pagination token for next page of data. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFlowsRequestSchema: Schema<ListFlowsRequest> = s.object<ListFlowsRequest>(
  {
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
