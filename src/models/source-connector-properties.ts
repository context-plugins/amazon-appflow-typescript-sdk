import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  amplitudeSourcePropertiesSchema,
  type AmplitudeSourceProperties,
} from "./amplitude-source-properties.js";
import {
  customConnectorSourcePropertiesSchema,
  type CustomConnectorSourceProperties,
} from "./custom-connector-source-properties.js";
import { datadogSourcePropertiesSchema, type DatadogSourceProperties } from "./datadog-source-properties.js";
import {
  dynatraceSourcePropertiesSchema,
  type DynatraceSourceProperties,
} from "./dynatrace-source-properties.js";
import {
  googleAnalyticsSourcePropertiesSchema,
  type GoogleAnalyticsSourceProperties,
} from "./google-analytics-source-properties.js";
import {
  inforNexusSourcePropertiesSchema,
  type InforNexusSourceProperties,
} from "./infor-nexus-source-properties.js";
import { marketoSourcePropertiesSchema, type MarketoSourceProperties } from "./marketo-source-properties.js";
import { pardotSourcePropertiesSchema, type PardotSourceProperties } from "./pardot-source-properties.js";
import { s3SourcePropertiesSchema, type S3SourceProperties } from "./s3-source-properties.js";
import {
  salesforceSourcePropertiesSchema,
  type SalesforceSourceProperties,
} from "./salesforce-source-properties.js";
import {
  sapoDataSourcePropertiesSchema,
  type SapoDataSourceProperties,
} from "./sapo-data-source-properties.js";
import {
  serviceNowSourcePropertiesSchema,
  type ServiceNowSourceProperties,
} from "./service-now-source-properties.js";
import {
  singularSourcePropertiesSchema,
  type SingularSourceProperties,
} from "./singular-source-properties.js";
import { slackSourcePropertiesSchema, type SlackSourceProperties } from "./slack-source-properties.js";
import {
  trendmicroSourcePropertiesSchema,
  type TrendmicroSourceProperties,
} from "./trendmicro-source-properties.js";
import { veevaSourcePropertiesSchema, type VeevaSourceProperties } from "./veeva-source-properties.js";
import { zendeskSourcePropertiesSchema, type ZendeskSourceProperties } from "./zendesk-source-properties.js";

export type SourceConnectorProperties = {
  amplitude?: AmplitudeSourceProperties;
  datadog?: DatadogSourceProperties;
  dynatrace?: DynatraceSourceProperties;
  googleAnalytics?: GoogleAnalyticsSourceProperties;
  inforNexus?: InforNexusSourceProperties;
  marketo?: MarketoSourceProperties;
  s3?: S3SourceProperties;
  salesforce?: SalesforceSourceProperties;
  serviceNow?: ServiceNowSourceProperties;
  singular?: SingularSourceProperties;
  slack?: SlackSourceProperties;
  trendmicro?: TrendmicroSourceProperties;
  veeva?: VeevaSourceProperties;
  zendesk?: ZendeskSourceProperties;
  sapoData?: SapoDataSourceProperties;
  customConnector?: CustomConnectorSourceProperties;
  pardot?: PardotSourceProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceConnectorPropertiesSchema: Schema<SourceConnectorProperties> =
  s.object<SourceConnectorProperties>(
    {
      amplitude: s.optional(s.lazy(() => amplitudeSourcePropertiesSchema)),
      datadog: s.optional(s.lazy(() => datadogSourcePropertiesSchema)),
      dynatrace: s.optional(s.lazy(() => dynatraceSourcePropertiesSchema)),
      googleAnalytics: s.optional(s.lazy(() => googleAnalyticsSourcePropertiesSchema)),
      inforNexus: s.optional(s.lazy(() => inforNexusSourcePropertiesSchema)),
      marketo: s.optional(s.lazy(() => marketoSourcePropertiesSchema)),
      s3: s.optional(s.lazy(() => s3SourcePropertiesSchema)),
      salesforce: s.optional(s.lazy(() => salesforceSourcePropertiesSchema)),
      serviceNow: s.optional(s.lazy(() => serviceNowSourcePropertiesSchema)),
      singular: s.optional(s.lazy(() => singularSourcePropertiesSchema)),
      slack: s.optional(s.lazy(() => slackSourcePropertiesSchema)),
      trendmicro: s.optional(s.lazy(() => trendmicroSourcePropertiesSchema)),
      veeva: s.optional(s.lazy(() => veevaSourcePropertiesSchema)),
      zendesk: s.optional(s.lazy(() => zendeskSourcePropertiesSchema)),
      sapoData: s.optional(s.lazy(() => sapoDataSourcePropertiesSchema)),
      customConnector: s.optional(s.lazy(() => customConnectorSourcePropertiesSchema)),
      pardot: s.optional(s.lazy(() => pardotSourcePropertiesSchema)),
      _keysMap: {
        amplitude: "Amplitude",
        datadog: "Datadog",
        dynatrace: "Dynatrace",
        googleAnalytics: "GoogleAnalytics",
        inforNexus: "InforNexus",
        marketo: "Marketo",
        s3: "S3",
        salesforce: "Salesforce",
        serviceNow: "ServiceNow",
        singular: "Singular",
        slack: "Slack",
        trendmicro: "Trendmicro",
        veeva: "Veeva",
        zendesk: "Zendesk",
        sapoData: "SAPOData",
        customConnector: "CustomConnector",
        pardot: "Pardot",
      },
    },
    { additionalProperties: s.json() },
  );
