import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectorProfileSchema, type ConnectorProfile } from "./connector-profile.js";

export type DescribeConnectorProfilesResponse = {
  /** Returns information about the connector profiles associated with the flow. */
  connectorProfileDetails?: ConnectorProfile[];
  /**
   * The pagination token for the next page of data. If nextToken=null, this means that all records
   * have been fetched.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConnectorProfilesResponseSchema: Schema<DescribeConnectorProfilesResponse> =
  s.object<DescribeConnectorProfilesResponse>(
    {
      connectorProfileDetails: s.optional(s.array(s.lazy(() => connectorProfileSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
