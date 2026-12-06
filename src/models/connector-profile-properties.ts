import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customConnectorProfilePropertiesSchema,
  type CustomConnectorProfileProperties,
} from "./custom-connector-profile-properties.js";
import {
  datadogConnectorProfilePropertiesSchema,
  type DatadogConnectorProfileProperties,
} from "./datadog-connector-profile-properties.js";
import {
  dynatraceConnectorProfilePropertiesSchema,
  type DynatraceConnectorProfileProperties,
} from "./dynatrace-connector-profile-properties.js";
import {
  inforNexusConnectorProfilePropertiesSchema,
  type InforNexusConnectorProfileProperties,
} from "./infor-nexus-connector-profile-properties.js";
import {
  marketoConnectorProfilePropertiesSchema,
  type MarketoConnectorProfileProperties,
} from "./marketo-connector-profile-properties.js";
import {
  pardotConnectorProfilePropertiesSchema,
  type PardotConnectorProfileProperties,
} from "./pardot-connector-profile-properties.js";
import {
  redshiftConnectorProfilePropertiesSchema,
  type RedshiftConnectorProfileProperties,
} from "./redshift-connector-profile-properties.js";
import {
  salesforceConnectorProfilePropertiesSchema,
  type SalesforceConnectorProfileProperties,
} from "./salesforce-connector-profile-properties.js";
import {
  sapoDataConnectorProfilePropertiesSchema,
  type SapoDataConnectorProfileProperties,
} from "./sapo-data-connector-profile-properties.js";
import {
  serviceNowConnectorProfilePropertiesSchema,
  type ServiceNowConnectorProfileProperties,
} from "./service-now-connector-profile-properties.js";
import {
  slackConnectorProfilePropertiesSchema,
  type SlackConnectorProfileProperties,
} from "./slack-connector-profile-properties.js";
import {
  snowflakeConnectorProfilePropertiesSchema,
  type SnowflakeConnectorProfileProperties,
} from "./snowflake-connector-profile-properties.js";
import {
  veevaConnectorProfilePropertiesSchema,
  type VeevaConnectorProfileProperties,
} from "./veeva-connector-profile-properties.js";
import {
  zendeskConnectorProfilePropertiesSchema,
  type ZendeskConnectorProfileProperties,
} from "./zendesk-connector-profile-properties.js";

export type ConnectorProfileProperties = {
  amplitude?: Record<string, unknown>;
  datadog?: DatadogConnectorProfileProperties;
  dynatrace?: DynatraceConnectorProfileProperties;
  googleAnalytics?: Record<string, unknown>;
  honeycode?: Record<string, unknown>;
  inforNexus?: InforNexusConnectorProfileProperties;
  marketo?: MarketoConnectorProfileProperties;
  redshift?: RedshiftConnectorProfileProperties;
  salesforce?: SalesforceConnectorProfileProperties;
  serviceNow?: ServiceNowConnectorProfileProperties;
  singular?: Record<string, unknown>;
  slack?: SlackConnectorProfileProperties;
  snowflake?: SnowflakeConnectorProfileProperties;
  trendmicro?: Record<string, unknown>;
  veeva?: VeevaConnectorProfileProperties;
  zendesk?: ZendeskConnectorProfileProperties;
  sapoData?: SapoDataConnectorProfileProperties;
  customConnector?: CustomConnectorProfileProperties;
  pardot?: PardotConnectorProfileProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorProfilePropertiesSchema: Schema<ConnectorProfileProperties> =
  s.object<ConnectorProfileProperties>(
    {
      amplitude: s.optional(s.record(s.string(), s.unknown())),
      datadog: s.optional(s.lazy(() => datadogConnectorProfilePropertiesSchema)),
      dynatrace: s.optional(s.lazy(() => dynatraceConnectorProfilePropertiesSchema)),
      googleAnalytics: s.optional(s.record(s.string(), s.unknown())),
      honeycode: s.optional(s.record(s.string(), s.unknown())),
      inforNexus: s.optional(s.lazy(() => inforNexusConnectorProfilePropertiesSchema)),
      marketo: s.optional(s.lazy(() => marketoConnectorProfilePropertiesSchema)),
      redshift: s.optional(s.lazy(() => redshiftConnectorProfilePropertiesSchema)),
      salesforce: s.optional(s.lazy(() => salesforceConnectorProfilePropertiesSchema)),
      serviceNow: s.optional(s.lazy(() => serviceNowConnectorProfilePropertiesSchema)),
      singular: s.optional(s.record(s.string(), s.unknown())),
      slack: s.optional(s.lazy(() => slackConnectorProfilePropertiesSchema)),
      snowflake: s.optional(s.lazy(() => snowflakeConnectorProfilePropertiesSchema)),
      trendmicro: s.optional(s.record(s.string(), s.unknown())),
      veeva: s.optional(s.lazy(() => veevaConnectorProfilePropertiesSchema)),
      zendesk: s.optional(s.lazy(() => zendeskConnectorProfilePropertiesSchema)),
      sapoData: s.optional(s.lazy(() => sapoDataConnectorProfilePropertiesSchema)),
      customConnector: s.optional(s.lazy(() => customConnectorProfilePropertiesSchema)),
      pardot: s.optional(s.lazy(() => pardotConnectorProfilePropertiesSchema)),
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
