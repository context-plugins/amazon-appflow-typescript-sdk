import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectorTypeVariantCpezplSchema,
  type ConnectorTypeVariantCpezpl,
} from "./connector-type-variant-cpezpl.js";

export type ListConnectorEntitiesRequest = {
  /**
   * The name of the connector profile. The name is unique for each ConnectorProfile in the Amazon
   * Web Services account, and is used to query the downstream connector.
   */
  connectorProfileName?: string;
  /** The type of connector, such as Salesforce, Amplitude, and so on. */
  connectorType?: ConnectorTypeVariantCpezpl;
  /**
   * This optional parameter is specific to connector implementation. Some connectors support
   * multiple levels or categories of entities. You can find out the list of roots for such
   * providers by sending a request without the entitiesPath parameter. If the connector supports
   * entities at different roots, this initial request returns the list of roots. Otherwise, this
   * request returns all entities supported by the provider.
   */
  entitiesPath?: string;
  /** The version of the API that's used by the connector. */
  apiVersion?: string;
  /** The maximum number of items that the operation returns in the response. */
  maxResults?: number;
  /**
   * A token that was provided by your prior ListConnectorEntities operation if the response was too
   * big for the page size. You specify this token to get the next page of results in paginated
   * response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConnectorEntitiesRequestSchema: Schema<ListConnectorEntitiesRequest> =
  s.object<ListConnectorEntitiesRequest>(
    {
      connectorProfileName: s.optional(s.string()),
      connectorType: s.optional(s.lazy(() => connectorTypeVariantCpezplSchema)),
      entitiesPath: s.optional(s.string()),
      apiVersion: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
