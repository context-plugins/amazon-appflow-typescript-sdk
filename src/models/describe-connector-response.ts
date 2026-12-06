import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectorConfigurationSchema, type ConnectorConfiguration } from "./connector-configuration.js";

export type DescribeConnectorResponse = {
  connectorConfiguration?: ConnectorConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConnectorResponseSchema: Schema<DescribeConnectorResponse> =
  s.object<DescribeConnectorResponse>(
    {
      connectorConfiguration: s.optional(s.lazy(() => connectorConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
