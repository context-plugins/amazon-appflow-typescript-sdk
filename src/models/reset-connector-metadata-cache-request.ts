import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectorTypeResetConnectorMetadataCacheRequestSchema,
  type ConnectorTypeResetConnectorMetadataCacheRequest,
} from "./connector-type-reset-connector-metadata-cache-request.js";

export type ResetConnectorMetadataCacheRequest = {
  /**
   * The name of the connector profile that you want to reset cached metadata for. You can omit this
   * parameter if you're resetting the cache for any of the following connectors: Connect Customer,
   * Amazon EventBridge, Amazon Lookout for Metrics, Amazon S3, or Upsolver. If you're resetting the
   * cache for any other connector, you must include this parameter in your request.
   */
  connectorProfileName?: string;
  /**
   * The type of connector to reset cached metadata for. You must include this parameter in your
   * request if you're resetting the cache for any of the following connectors: Connect Customer,
   * Amazon EventBridge, Amazon Lookout for Metrics, Amazon S3, or Upsolver. If you're resetting the
   * cache for any other connector, you can omit this parameter from your request.
   */
  connectorType?: ConnectorTypeResetConnectorMetadataCacheRequest;
  /**
   * Use this parameter if you want to reset cached metadata about the details for an individual
   * entity. If you don't include this parameter in your request, Amazon AppFlow only resets cached
   * metadata about entity names, not entity details.
   */
  connectorEntityName?: string;
  /**
   * Use this parameter only if you’re resetting the cached metadata about a nested entity. Only
   * some connectors support nested entities. A nested entity is one that has another entity as a
   * parent. To use this parameter, specify the name of the parent entity. To look up the
   * parent-child relationship of entities, you can send a ListConnectorEntities request that omits
   * the entitiesPath parameter. Amazon AppFlow will return a list of top-level entities. For each
   * one, it indicates whether the entity has nested entities. Then, in a subsequent
   * ListConnectorEntities request, you can specify a parent entit
   */
  entitiesPath?: string;
  /**
   * The API version that you specified in the connector profile that you’re resetting cached
   * metadata for. You must use this parameter only if the connector supports multiple API versions
   * or if the connector type is CustomConnector. To look up how many versions a connector supports,
   * use the DescribeConnectors action. In the response, find the value that Amazon AppFlow returns
   * for the connectorVersion parameter. To look up the connector type, use the
   * DescribeConnectorProfiles action. In the response, find the value that Amazon AppFlow returns
   * for the connectorType parameter. To look up the API vers
   */
  apiVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resetConnectorMetadataCacheRequestSchema: Schema<ResetConnectorMetadataCacheRequest> =
  s.object<ResetConnectorMetadataCacheRequest>(
    {
      connectorProfileName: s.optional(s.string()),
      connectorType: s.optional(s.lazy(() => connectorTypeResetConnectorMetadataCacheRequestSchema)),
      connectorEntityName: s.optional(s.string()),
      entitiesPath: s.optional(s.string()),
      apiVersion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
