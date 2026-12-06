import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListConnectorEntitiesResponse = {
  /**
   * The response of ListConnectorEntities lists entities grouped by category. This map's key
   * represents the group name, and its value contains the list of entities belonging to that group.
   */
  connectorEntityMap: Record<string, unknown>;
  /**
   * A token that you specify in your next ListConnectorEntities operation to get the next page of
   * results in paginated response. The ListConnectorEntities operation provides this token if the
   * response is too big for the page size.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConnectorEntitiesResponseSchema: Schema<ListConnectorEntitiesResponse> =
  s.object<ListConnectorEntitiesResponse>(
    {
      connectorEntityMap: s.record(s.string(), s.unknown()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
