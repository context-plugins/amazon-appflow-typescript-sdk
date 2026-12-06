import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectorDetailSchema, type ConnectorDetail } from "./connector-detail.js";

export type ListConnectorsResponse = {
  /** Contains information about the connectors supported by Amazon AppFlow. */
  connectors?: ConnectorDetail[];
  /**
   * The pagination token for the next page of data. If nextToken=null, this means that all records
   * have been fetched.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConnectorsResponseSchema: Schema<ListConnectorsResponse> = s.object<ListConnectorsResponse>(
  {
    connectors: s.optional(s.array(s.lazy(() => connectorDetailSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
