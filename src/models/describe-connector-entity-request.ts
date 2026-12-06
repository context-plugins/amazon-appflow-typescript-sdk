import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectorTypeDescribeConnectorEntityRequestSchema,
  type ConnectorTypeDescribeConnectorEntityRequest,
} from "./connector-type-describe-connector-entity-request.js";

export type DescribeConnectorEntityRequest = {
  /** The entity name for that connector. */
  connectorEntityName: string;
  /** The type of connector application, such as Salesforce, Amplitude, and so on. */
  connectorType?: ConnectorTypeDescribeConnectorEntityRequest;
  /**
   * The name of the connector profile. The name is unique for each ConnectorProfile in the Amazon
   * Web Services account.
   */
  connectorProfileName?: string;
  /** The version of the API that's used by the connector. */
  apiVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConnectorEntityRequestSchema: Schema<DescribeConnectorEntityRequest> =
  s.object<DescribeConnectorEntityRequest>(
    {
      connectorEntityName: s.string(),
      connectorType: s.optional(s.lazy(() => connectorTypeDescribeConnectorEntityRequestSchema)),
      connectorProfileName: s.optional(s.string()),
      apiVersion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
