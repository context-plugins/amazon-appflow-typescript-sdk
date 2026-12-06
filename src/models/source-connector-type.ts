import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the source connector type, such as Salesforce, Amazon S3, Amplitude, and so on. */
export const SourceConnectorType = {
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
export type SourceConnectorType =
  | (typeof SourceConnectorType)[keyof typeof SourceConnectorType]
  | (string & {});

export const sourceConnectorTypeSchema: EnumSchema<SourceConnectorType> =
  s.enumOf<SourceConnectorType>(SourceConnectorType);
