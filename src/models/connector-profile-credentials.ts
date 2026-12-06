import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  amplitudeConnectorProfileCredentialsSchema,
  type AmplitudeConnectorProfileCredentials,
} from "./amplitude-connector-profile-credentials.js";
import {
  customConnectorProfileCredentialsSchema,
  type CustomConnectorProfileCredentials,
} from "./custom-connector-profile-credentials.js";
import {
  datadogConnectorProfileCredentialsSchema,
  type DatadogConnectorProfileCredentials,
} from "./datadog-connector-profile-credentials.js";
import {
  dynatraceConnectorProfileCredentialsSchema,
  type DynatraceConnectorProfileCredentials,
} from "./dynatrace-connector-profile-credentials.js";
import {
  googleAnalyticsConnectorProfileCredentialsSchema,
  type GoogleAnalyticsConnectorProfileCredentials,
} from "./google-analytics-connector-profile-credentials.js";
import {
  honeycodeConnectorProfileCredentialsSchema,
  type HoneycodeConnectorProfileCredentials,
} from "./honeycode-connector-profile-credentials.js";
import {
  inforNexusConnectorProfileCredentialsSchema,
  type InforNexusConnectorProfileCredentials,
} from "./infor-nexus-connector-profile-credentials.js";
import {
  marketoConnectorProfileCredentialsSchema,
  type MarketoConnectorProfileCredentials,
} from "./marketo-connector-profile-credentials.js";
import {
  pardotConnectorProfileCredentialsSchema,
  type PardotConnectorProfileCredentials,
} from "./pardot-connector-profile-credentials.js";
import {
  redshiftConnectorProfileCredentialsSchema,
  type RedshiftConnectorProfileCredentials,
} from "./redshift-connector-profile-credentials.js";
import {
  salesforceConnectorProfileCredentialsSchema,
  type SalesforceConnectorProfileCredentials,
} from "./salesforce-connector-profile-credentials.js";
import {
  sapoDataConnectorProfileCredentialsSchema,
  type SapoDataConnectorProfileCredentials,
} from "./sapo-data-connector-profile-credentials.js";
import {
  serviceNowConnectorProfileCredentialsSchema,
  type ServiceNowConnectorProfileCredentials,
} from "./service-now-connector-profile-credentials.js";
import {
  singularConnectorProfileCredentialsSchema,
  type SingularConnectorProfileCredentials,
} from "./singular-connector-profile-credentials.js";
import {
  slackConnectorProfileCredentialsSchema,
  type SlackConnectorProfileCredentials,
} from "./slack-connector-profile-credentials.js";
import {
  snowflakeConnectorProfileCredentialsSchema,
  type SnowflakeConnectorProfileCredentials,
} from "./snowflake-connector-profile-credentials.js";
import {
  trendmicroConnectorProfileCredentialsSchema,
  type TrendmicroConnectorProfileCredentials,
} from "./trendmicro-connector-profile-credentials.js";
import {
  veevaConnectorProfileCredentialsSchema,
  type VeevaConnectorProfileCredentials,
} from "./veeva-connector-profile-credentials.js";
import {
  zendeskConnectorProfileCredentialsSchema,
  type ZendeskConnectorProfileCredentials,
} from "./zendesk-connector-profile-credentials.js";

export type ConnectorProfileCredentials = {
  amplitude?: AmplitudeConnectorProfileCredentials;
  datadog?: DatadogConnectorProfileCredentials;
  dynatrace?: DynatraceConnectorProfileCredentials;
  googleAnalytics?: GoogleAnalyticsConnectorProfileCredentials;
  honeycode?: HoneycodeConnectorProfileCredentials;
  inforNexus?: InforNexusConnectorProfileCredentials;
  marketo?: MarketoConnectorProfileCredentials;
  redshift?: RedshiftConnectorProfileCredentials;
  salesforce?: SalesforceConnectorProfileCredentials;
  serviceNow?: ServiceNowConnectorProfileCredentials;
  singular?: SingularConnectorProfileCredentials;
  slack?: SlackConnectorProfileCredentials;
  snowflake?: SnowflakeConnectorProfileCredentials;
  trendmicro?: TrendmicroConnectorProfileCredentials;
  veeva?: VeevaConnectorProfileCredentials;
  zendesk?: ZendeskConnectorProfileCredentials;
  sapoData?: SapoDataConnectorProfileCredentials;
  customConnector?: CustomConnectorProfileCredentials;
  pardot?: PardotConnectorProfileCredentials;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorProfileCredentialsSchema: Schema<ConnectorProfileCredentials> =
  s.object<ConnectorProfileCredentials>(
    {
      amplitude: s.optional(s.lazy(() => amplitudeConnectorProfileCredentialsSchema)),
      datadog: s.optional(s.lazy(() => datadogConnectorProfileCredentialsSchema)),
      dynatrace: s.optional(s.lazy(() => dynatraceConnectorProfileCredentialsSchema)),
      googleAnalytics: s.optional(s.lazy(() => googleAnalyticsConnectorProfileCredentialsSchema)),
      honeycode: s.optional(s.lazy(() => honeycodeConnectorProfileCredentialsSchema)),
      inforNexus: s.optional(s.lazy(() => inforNexusConnectorProfileCredentialsSchema)),
      marketo: s.optional(s.lazy(() => marketoConnectorProfileCredentialsSchema)),
      redshift: s.optional(s.lazy(() => redshiftConnectorProfileCredentialsSchema)),
      salesforce: s.optional(s.lazy(() => salesforceConnectorProfileCredentialsSchema)),
      serviceNow: s.optional(s.lazy(() => serviceNowConnectorProfileCredentialsSchema)),
      singular: s.optional(s.lazy(() => singularConnectorProfileCredentialsSchema)),
      slack: s.optional(s.lazy(() => slackConnectorProfileCredentialsSchema)),
      snowflake: s.optional(s.lazy(() => snowflakeConnectorProfileCredentialsSchema)),
      trendmicro: s.optional(s.lazy(() => trendmicroConnectorProfileCredentialsSchema)),
      veeva: s.optional(s.lazy(() => veevaConnectorProfileCredentialsSchema)),
      zendesk: s.optional(s.lazy(() => zendeskConnectorProfileCredentialsSchema)),
      sapoData: s.optional(s.lazy(() => sapoDataConnectorProfileCredentialsSchema)),
      customConnector: s.optional(s.lazy(() => customConnectorProfileCredentialsSchema)),
      pardot: s.optional(s.lazy(() => pardotConnectorProfileCredentialsSchema)),
      _keysMap: {
        amplitude: "Amplitude",
        datadog: "Datadog",
        dynatrace: "Dynatrace",
        googleAnalytics: "GoogleAnalytics",
        honeycode: "Honeycode",
        inforNexus: "InforNexus",
        marketo: "Marketo",
        redshift: "Redshift",
        salesforce: "Salesforce",
        serviceNow: "ServiceNow",
        singular: "Singular",
        slack: "Slack",
        snowflake: "Snowflake",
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
