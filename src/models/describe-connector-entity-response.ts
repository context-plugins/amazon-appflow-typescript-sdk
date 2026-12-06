import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectorEntityFieldSchema, type ConnectorEntityField } from "./connector-entity-field.js";

export type DescribeConnectorEntityResponse = {
  /**
   * Describes the fields for that connector entity. For example, for an account entity, the fields
   * would be account name, account ID, and so on.
   */
  connectorEntityFields: ConnectorEntityField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConnectorEntityResponseSchema: Schema<DescribeConnectorEntityResponse> =
  s.object<DescribeConnectorEntityResponse>(
    {
      connectorEntityFields: s.array(s.lazy(() => connectorEntityFieldSchema)),
    },
    { additionalProperties: s.json() },
  );
