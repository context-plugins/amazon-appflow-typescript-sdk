import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of connector application, such as Salesforce, Amplitude, and so on. */
export const ConnectorTypeDescribeConnectorEntityRequest = {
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
export type ConnectorTypeDescribeConnectorEntityRequest =
  | (typeof ConnectorTypeDescribeConnectorEntityRequest)[keyof typeof ConnectorTypeDescribeConnectorEntityRequest]
  | (string & {});

export const connectorTypeDescribeConnectorEntityRequestSchema: EnumSchema<ConnectorTypeDescribeConnectorEntityRequest> =
  s.enumOf<ConnectorTypeDescribeConnectorEntityRequest>(ConnectorTypeDescribeConnectorEntityRequest);
