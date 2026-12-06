import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { amplitudeSchema, type Amplitude } from "./amplitude.js";
import { customConnectorSchema, type CustomConnector } from "./custom-connector.js";
import { datadogSchema, type Datadog } from "./datadog.js";
import { dynatraceSchema, type Dynatrace } from "./dynatrace.js";
import { googleAnalyticsSchema, type GoogleAnalytics } from "./google-analytics.js";
import { inforNexusSchema, type InforNexus } from "./infor-nexus.js";
import { marketoSchema, type Marketo } from "./marketo.js";
import { pardotSchema, type Pardot } from "./pardot.js";
import { s3Schema, type S3 } from "./s3.js";
import { salesforceSchema, type Salesforce } from "./salesforce.js";
import { sapoDataSchema, type SapoData } from "./sapo-data.js";
import { serviceNowSchema, type ServiceNow } from "./service-now.js";
import { singularSchema, type Singular } from "./singular.js";
import { slackSchema, type Slack } from "./slack.js";
import { trendmicroSchema, type Trendmicro } from "./trendmicro.js";
import { veevaSchema, type Veeva } from "./veeva.js";
import { zendeskSchema, type Zendesk } from "./zendesk.js";

export type ConnectorOperator = {
  /** The operation to be performed on the provided Amplitude source fields. */
  amplitude?: Amplitude;
  /** The operation to be performed on the provided Datadog source fields. */
  datadog?: Datadog;
  /** The operation to be performed on the provided Dynatrace source fields. */
  dynatrace?: Dynatrace;
  /** The operation to be performed on the provided Google Analytics source fields. */
  googleAnalytics?: GoogleAnalytics;
  /** The operation to be performed on the provided Infor Nexus source fields. */
  inforNexus?: InforNexus;
  /** The operation to be performed on the provided Marketo source fields. */
  marketo?: Marketo;
  /** The operation to be performed on the provided Amazon S3 source fields. */
  s3?: S3;
  /** The operation to be performed on the provided Salesforce source fields. */
  salesforce?: Salesforce;
  /** The operation to be performed on the provided ServiceNow source fields. */
  serviceNow?: ServiceNow;
  /** The operation to be performed on the provided Singular source fields. */
  singular?: Singular;
  /** The operation to be performed on the provided Slack source fields. */
  slack?: Slack;
  /** The operation to be performed on the provided Trend Micro source fields. */
  trendmicro?: Trendmicro;
  /** The operation to be performed on the provided Veeva source fields. */
  veeva?: Veeva;
  /** The operation to be performed on the provided Zendesk source fields. */
  zendesk?: Zendesk;
  /** The operation to be performed on the provided SAPOData source fields. */
  sapoData?: SapoData;
  /** Operators supported by the custom connector. */
  customConnector?: CustomConnector;
  /** The operation to be performed on the provided Salesforce Pardot source fields. */
  pardot?: Pardot;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorOperatorSchema: Schema<ConnectorOperator> = s.object<ConnectorOperator>(
  {
    amplitude: s.optional(s.lazy(() => amplitudeSchema)),
    datadog: s.optional(s.lazy(() => datadogSchema)),
    dynatrace: s.optional(s.lazy(() => dynatraceSchema)),
    googleAnalytics: s.optional(s.lazy(() => googleAnalyticsSchema)),
    inforNexus: s.optional(s.lazy(() => inforNexusSchema)),
    marketo: s.optional(s.lazy(() => marketoSchema)),
    s3: s.optional(s.lazy(() => s3Schema)),
    salesforce: s.optional(s.lazy(() => salesforceSchema)),
    serviceNow: s.optional(s.lazy(() => serviceNowSchema)),
    singular: s.optional(s.lazy(() => singularSchema)),
    slack: s.optional(s.lazy(() => slackSchema)),
    trendmicro: s.optional(s.lazy(() => trendmicroSchema)),
    veeva: s.optional(s.lazy(() => veevaSchema)),
    zendesk: s.optional(s.lazy(() => zendeskSchema)),
    sapoData: s.optional(s.lazy(() => sapoDataSchema)),
    customConnector: s.optional(s.lazy(() => customConnectorSchema)),
    pardot: s.optional(s.lazy(() => pardotSchema)),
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
