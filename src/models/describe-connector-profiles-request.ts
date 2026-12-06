import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectorTypeVariantCpezplSchema,
  type ConnectorTypeVariantCpezpl,
} from "./connector-type-variant-cpezpl.js";

export type DescribeConnectorProfilesRequest = {
  /**
   * The name of the connector profile. The name is unique for each ConnectorProfile in the Amazon
   * Web Services account.
   */
  connectorProfileNames?: string[];
  /** The type of connector, such as Salesforce, Amplitude, and so on. */
  connectorType?: ConnectorTypeVariantCpezpl;
  /**
   * The name of the connector. The name is unique for each ConnectorRegistration in your Amazon Web
   * Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.
   */
  connectorLabel?: string;
  /**
   * Specifies the maximum number of items that should be returned in the result set. The default
   * for maxResults is 20 (for all paginated API operations).
   */
  maxResults?: number;
  /** The pagination token for the next page of data. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConnectorProfilesRequestSchema: Schema<DescribeConnectorProfilesRequest> =
  s.object<DescribeConnectorProfilesRequest>(
    {
      connectorProfileNames: s.optional(s.array(s.string())),
      connectorType: s.optional(s.lazy(() => connectorTypeVariantCpezplSchema)),
      connectorLabel: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
