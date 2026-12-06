import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectorConfigurationSchema, type ConnectorConfiguration } from "./connector-configuration.js";
import { connectorDetailSchema, type ConnectorDetail } from "./connector-detail.js";

export type DescribeConnectorsResponse = {
  /** The configuration that is applied to the connectors used in the flow. */
  connectorConfigurations?: Record<string, ConnectorConfiguration>;
  /** Information about the connectors supported in Amazon AppFlow. */
  connectors?: ConnectorDetail[];
  /** The pagination token for the next page of data. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConnectorsResponseSchema: Schema<DescribeConnectorsResponse> =
  s.object<DescribeConnectorsResponse>(
    {
      connectorConfigurations: s.optional(
        s.record(
          s.string(),
          s.lazy(() => connectorConfigurationSchema),
        ),
      ),
      connectors: s.optional(s.array(s.lazy(() => connectorDetailSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
