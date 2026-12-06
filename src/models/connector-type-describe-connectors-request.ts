import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ConnectorTypeDescribeConnectorsRequest = {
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
export type ConnectorTypeDescribeConnectorsRequest =
  | (typeof ConnectorTypeDescribeConnectorsRequest)[keyof typeof ConnectorTypeDescribeConnectorsRequest]
  | (string & {});

export const connectorTypeDescribeConnectorsRequestSchema: EnumSchema<ConnectorTypeDescribeConnectorsRequest> =
  s.enumOf<ConnectorTypeDescribeConnectorsRequest>(ConnectorTypeDescribeConnectorsRequest);
