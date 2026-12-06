import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectorTypeDescribeConnectorRequestSchema,
  type ConnectorTypeDescribeConnectorRequest,
} from "./connector-type-describe-connector-request.js";

export type DescribeConnectorRequest = {
  /**
   * The connector type, such as CUSTOMCONNECTOR, Saleforce, Marketo. Please choose CUSTOMCONNECTOR
   * for Lambda based custom connectors.
   */
  connectorType: ConnectorTypeDescribeConnectorRequest;
  /**
   * The label of the connector. The label is unique for each ConnectorRegistration in your Amazon
   * Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.
   */
  connectorLabel?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConnectorRequestSchema: Schema<DescribeConnectorRequest> =
  s.object<DescribeConnectorRequest>(
    {
      connectorType: connectorTypeDescribeConnectorRequestSchema,
      connectorLabel: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
