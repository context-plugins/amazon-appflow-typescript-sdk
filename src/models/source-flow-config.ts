import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectorTypeVariantCpezplSchema,
  type ConnectorTypeVariantCpezpl,
} from "./connector-type-variant-cpezpl.js";
import { incrementalPullConfigSchema, type IncrementalPullConfig } from "./incremental-pull-config.js";
import {
  sourceConnectorPropertiesSchema,
  type SourceConnectorProperties,
} from "./source-connector-properties.js";

export type SourceFlowConfig = {
  /** The type of connector, such as Salesforce, Amplitude, and so on. */
  connectorType: ConnectorTypeVariantCpezpl;
  /** The API version of the connector when it's used as a source in the flow. */
  apiVersion?: string;
  /**
   * The name of the connector profile. This name must be unique for each connector profile in the
   * Amazon Web Services account.
   */
  connectorProfileName?: string;
  sourceConnectorProperties: SourceConnectorProperties;
  incrementalPullConfig?: IncrementalPullConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceFlowConfigSchema: Schema<SourceFlowConfig> = s.object<SourceFlowConfig>(
  {
    connectorType: connectorTypeVariantCpezplSchema,
    apiVersion: s.optional(s.string()),
    connectorProfileName: s.optional(s.string()),
    sourceConnectorProperties: sourceConnectorPropertiesSchema,
    incrementalPullConfig: s.optional(s.lazy(() => incrementalPullConfigSchema)),
  },
  { additionalProperties: s.json() },
);
