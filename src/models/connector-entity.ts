import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectorEntity = {
  /** The name of the connector entity. */
  name: string;
  /** The label applied to the connector entity. */
  label?: string;
  /**
   * Specifies whether the connector entity is a parent or a category and has more entities nested
   * underneath it. If another call is made with entitiesPath =
   * "the_current_entity_name_with_hasNestedEntities_true", then it returns the nested entities
   * underneath it. This provides a way to retrieve all supported entities in a recursive fashion.
   */
  hasNestedEntities?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorEntitySchema: Schema<ConnectorEntity> = s.object<ConnectorEntity>(
  {
    name: s.string(),
    label: s.optional(s.string()),
    hasNestedEntities: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
