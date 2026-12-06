import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectorTypeDescribeConnectorsRequestSchema,
  type ConnectorTypeDescribeConnectorsRequest,
} from "./connector-type-describe-connectors-request.js";

export type DescribeConnectorsRequest = {
  /** The type of connector, such as Salesforce, Amplitude, and so on. */
  connectorTypes?: ConnectorTypeDescribeConnectorsRequest[];
  /** The maximum number of items that should be returned in the result set. The default is 20. */
  maxResults?: number;
  /** The pagination token for the next page of data. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConnectorsRequestSchema: Schema<DescribeConnectorsRequest> =
  s.object<DescribeConnectorsRequest>(
    {
      connectorTypes: s.optional(s.array(s.lazy(() => connectorTypeDescribeConnectorsRequestSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
