import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListConnectorsRequest = {
  /**
   * Specifies the maximum number of items that should be returned in the result set. The default
   * for maxResults is 20 (for all paginated API operations).
   */
  maxResults?: number;
  /** The pagination token for the next page of data. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConnectorsRequestSchema: Schema<ListConnectorsRequest> = s.object<ListConnectorsRequest>(
  {
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
