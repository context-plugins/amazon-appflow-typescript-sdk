import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customConnectorDestinationPropertiesSchema,
  type CustomConnectorDestinationProperties,
} from "./custom-connector-destination-properties.js";
import {
  customerProfilesDestinationPropertiesSchema,
  type CustomerProfilesDestinationProperties,
} from "./customer-profiles-destination-properties.js";
import {
  eventBridgeDestinationPropertiesSchema,
  type EventBridgeDestinationProperties,
} from "./event-bridge-destination-properties.js";
import {
  honeycodeDestinationPropertiesSchema,
  type HoneycodeDestinationProperties,
} from "./honeycode-destination-properties.js";
import {
  marketoDestinationPropertiesSchema,
  type MarketoDestinationProperties,
} from "./marketo-destination-properties.js";
import {
  redshiftDestinationPropertiesSchema,
  type RedshiftDestinationProperties,
} from "./redshift-destination-properties.js";
import { s3DestinationPropertiesSchema, type S3DestinationProperties } from "./s3-destination-properties.js";
import {
  salesforceDestinationPropertiesSchema,
  type SalesforceDestinationProperties,
} from "./salesforce-destination-properties.js";
import {
  sapoDataDestinationPropertiesSchema,
  type SapoDataDestinationProperties,
} from "./sapo-data-destination-properties.js";
import {
  snowflakeDestinationPropertiesSchema,
  type SnowflakeDestinationProperties,
} from "./snowflake-destination-properties.js";
import {
  upsolverDestinationPropertiesSchema,
  type UpsolverDestinationProperties,
} from "./upsolver-destination-properties.js";
import {
  zendeskDestinationPropertiesSchema,
  type ZendeskDestinationProperties,
} from "./zendesk-destination-properties.js";

export type DestinationConnectorProperties = {
  redshift?: RedshiftDestinationProperties;
  s3?: S3DestinationProperties;
  salesforce?: SalesforceDestinationProperties;
  snowflake?: SnowflakeDestinationProperties;
  eventBridge?: EventBridgeDestinationProperties;
  lookoutMetrics?: Record<string, unknown>;
  upsolver?: UpsolverDestinationProperties;
  honeycode?: HoneycodeDestinationProperties;
  customerProfiles?: CustomerProfilesDestinationProperties;
  zendesk?: ZendeskDestinationProperties;
  marketo?: MarketoDestinationProperties;
  customConnector?: CustomConnectorDestinationProperties;
  sapoData?: SapoDataDestinationProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationConnectorPropertiesSchema: Schema<DestinationConnectorProperties> =
  s.object<DestinationConnectorProperties>(
    {
      redshift: s.optional(s.lazy(() => redshiftDestinationPropertiesSchema)),
      s3: s.optional(s.lazy(() => s3DestinationPropertiesSchema)),
      salesforce: s.optional(s.lazy(() => salesforceDestinationPropertiesSchema)),
      snowflake: s.optional(s.lazy(() => snowflakeDestinationPropertiesSchema)),
      eventBridge: s.optional(s.lazy(() => eventBridgeDestinationPropertiesSchema)),
      lookoutMetrics: s.optional(s.record(s.string(), s.unknown())),
      upsolver: s.optional(s.lazy(() => upsolverDestinationPropertiesSchema)),
      honeycode: s.optional(s.lazy(() => honeycodeDestinationPropertiesSchema)),
      customerProfiles: s.optional(s.lazy(() => customerProfilesDestinationPropertiesSchema)),
      zendesk: s.optional(s.lazy(() => zendeskDestinationPropertiesSchema)),
      marketo: s.optional(s.lazy(() => marketoDestinationPropertiesSchema)),
      customConnector: s.optional(s.lazy(() => customConnectorDestinationPropertiesSchema)),
      sapoData: s.optional(s.lazy(() => sapoDataDestinationPropertiesSchema)),
      _keysMap: {
        redshift: "Redshift",
        s3: "S3",
        salesforce: "Salesforce",
        snowflake: "Snowflake",
        eventBridge: "EventBridge",
        lookoutMetrics: "LookoutMetrics",
        upsolver: "Upsolver",
        honeycode: "Honeycode",
        customerProfiles: "CustomerProfiles",
        zendesk: "Zendesk",
        marketo: "Marketo",
        customConnector: "CustomConnector",
        sapoData: "SAPOData",
      },
    },
    { additionalProperties: s.json() },
  );
