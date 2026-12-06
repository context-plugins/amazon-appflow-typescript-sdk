import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { googleAnalyticsMetadataSchema, type GoogleAnalyticsMetadata } from "./google-analytics-metadata.js";
import { honeycodeMetadataSchema, type HoneycodeMetadata } from "./honeycode-metadata.js";
import { salesforceMetadataSchema, type SalesforceMetadata } from "./salesforce-metadata.js";
import { slackMetadataSchema, type SlackMetadata } from "./slack-metadata.js";
import { snowflakeMetadataSchema, type SnowflakeMetadata } from "./snowflake-metadata.js";
import { zendeskMetadataSchema, type ZendeskMetadata } from "./zendesk-metadata.js";

export type ConnectorMetadata = {
  amplitude?: Record<string, unknown>;
  datadog?: Record<string, unknown>;
  dynatrace?: Record<string, unknown>;
  googleAnalytics?: GoogleAnalyticsMetadata;
  inforNexus?: Record<string, unknown>;
  marketo?: Record<string, unknown>;
  redshift?: Record<string, unknown>;
  s3?: Record<string, unknown>;
  salesforce?: SalesforceMetadata;
  serviceNow?: Record<string, unknown>;
  singular?: Record<string, unknown>;
  slack?: SlackMetadata;
  snowflake?: SnowflakeMetadata;
  trendmicro?: Record<string, unknown>;
  veeva?: Record<string, unknown>;
  zendesk?: ZendeskMetadata;
  eventBridge?: Record<string, unknown>;
  upsolver?: Record<string, unknown>;
  customerProfiles?: Record<string, unknown>;
  honeycode?: HoneycodeMetadata;
  sapoData?: Record<string, unknown>;
  pardot?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorMetadataSchema: Schema<ConnectorMetadata> = s.object<ConnectorMetadata>(
  {
    amplitude: s.optional(s.record(s.string(), s.unknown())),
    datadog: s.optional(s.record(s.string(), s.unknown())),
    dynatrace: s.optional(s.record(s.string(), s.unknown())),
    googleAnalytics: s.optional(s.lazy(() => googleAnalyticsMetadataSchema)),
    inforNexus: s.optional(s.record(s.string(), s.unknown())),
    marketo: s.optional(s.record(s.string(), s.unknown())),
    redshift: s.optional(s.record(s.string(), s.unknown())),
    s3: s.optional(s.record(s.string(), s.unknown())),
    salesforce: s.optional(s.lazy(() => salesforceMetadataSchema)),
    serviceNow: s.optional(s.record(s.string(), s.unknown())),
    singular: s.optional(s.record(s.string(), s.unknown())),
    slack: s.optional(s.lazy(() => slackMetadataSchema)),
    snowflake: s.optional(s.lazy(() => snowflakeMetadataSchema)),
    trendmicro: s.optional(s.record(s.string(), s.unknown())),
    veeva: s.optional(s.record(s.string(), s.unknown())),
    zendesk: s.optional(s.lazy(() => zendeskMetadataSchema)),
    eventBridge: s.optional(s.record(s.string(), s.unknown())),
    upsolver: s.optional(s.record(s.string(), s.unknown())),
    customerProfiles: s.optional(s.record(s.string(), s.unknown())),
    honeycode: s.optional(s.lazy(() => honeycodeMetadataSchema)),
    sapoData: s.optional(s.record(s.string(), s.unknown())),
    pardot: s.optional(s.record(s.string(), s.unknown())),
    _keysMap: {
      amplitude: "Amplitude",
      datadog: "Datadog",
      dynatrace: "Dynatrace",
      googleAnalytics: "GoogleAnalytics",
      inforNexus: "InforNexus",
      marketo: "Marketo",
      redshift: "Redshift",
      s3: "S3",
      salesforce: "Salesforce",
      serviceNow: "ServiceNow",
      singular: "Singular",
      slack: "Slack",
      snowflake: "Snowflake",
      trendmicro: "Trendmicro",
      veeva: "Veeva",
      zendesk: "Zendesk",
      eventBridge: "EventBridge",
      upsolver: "Upsolver",
      customerProfiles: "CustomerProfiles",
      honeycode: "Honeycode",
      sapoData: "SAPOData",
      pardot: "Pardot",
    },
  },
  { additionalProperties: s.json() },
);
