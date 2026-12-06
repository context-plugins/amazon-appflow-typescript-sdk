import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of connector to reset cached metadata for. You must include this parameter in your
 * request if you're resetting the cache for any of the following connectors: Connect Customer,
 * Amazon EventBridge, Amazon Lookout for Metrics, Amazon S3, or Upsolver. If you're resetting the
 * cache for any other connector, you can omit this parameter from your request.
 */
export const ConnectorTypeResetConnectorMetadataCacheRequest = {
  Salesforce: "Salesforce",
  Singular: "Singular",
  Slack: "Slack",
  Redshift: "Redshift",
  S3: "S3",
  Marketo: "Marketo",
  Googleanalytics: "Googleanalytics",
  Zendesk: "Zendesk",
  Servicenow: "Servicenow",
  Datadog: "Datadog",
  Trendmicro: "Trendmicro",
  Snowflake: "Snowflake",
  Dynatrace: "Dynatrace",
  Infornexus: "Infornexus",
  Amplitude: "Amplitude",
  Veeva: "Veeva",
  EventBridge: "EventBridge",
  LookoutMetrics: "LookoutMetrics",
  Upsolver: "Upsolver",
  Honeycode: "Honeycode",
  CustomerProfiles: "CustomerProfiles",
  SapoData: "SAPOData",
  CustomConnector: "CustomConnector",
  Pardot: "Pardot",
} as const;
export type ConnectorTypeResetConnectorMetadataCacheRequest =
  | (typeof ConnectorTypeResetConnectorMetadataCacheRequest)[keyof typeof ConnectorTypeResetConnectorMetadataCacheRequest]
  | (string & {});

export const connectorTypeResetConnectorMetadataCacheRequestSchema: EnumSchema<ConnectorTypeResetConnectorMetadataCacheRequest> =
  s.enumOf<ConnectorTypeResetConnectorMetadataCacheRequest>(ConnectorTypeResetConnectorMetadataCacheRequest);
