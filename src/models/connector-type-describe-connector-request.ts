import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The connector type, such as CUSTOMCONNECTOR, Saleforce, Marketo. Please choose CUSTOMCONNECTOR
 * for Lambda based custom connectors.
 */
export const ConnectorTypeDescribeConnectorRequest = {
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
export type ConnectorTypeDescribeConnectorRequest =
  | (typeof ConnectorTypeDescribeConnectorRequest)[keyof typeof ConnectorTypeDescribeConnectorRequest]
  | (string & {});

export const connectorTypeDescribeConnectorRequestSchema: EnumSchema<ConnectorTypeDescribeConnectorRequest> =
  s.enumOf<ConnectorTypeDescribeConnectorRequest>(ConnectorTypeDescribeConnectorRequest);
