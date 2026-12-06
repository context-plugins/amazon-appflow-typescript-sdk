import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectorTypeVariantCpezplSchema,
  type ConnectorTypeVariantCpezpl,
} from "./connector-type-variant-cpezpl.js";
import {
  destinationConnectorPropertiesSchema,
  type DestinationConnectorProperties,
} from "./destination-connector-properties.js";

export type DestinationFlowConfig = {
  /** The type of connector, such as Salesforce, Amplitude, and so on. */
  connectorType: ConnectorTypeVariantCpezpl;
  /** The API version that the destination connector uses. */
  apiVersion?: string;
  /**
   * The name of the connector profile. This name must be unique for each connector profile in the
   * Amazon Web Services account.
   */
  connectorProfileName?: string;
  destinationConnectorProperties: DestinationConnectorProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationFlowConfigSchema: Schema<DestinationFlowConfig> = s.object<DestinationFlowConfig>(
  {
    connectorType: connectorTypeVariantCpezplSchema,
    apiVersion: s.optional(s.string()),
    connectorProfileName: s.optional(s.string()),
    destinationConnectorProperties: destinationConnectorPropertiesSchema,
  },
  { additionalProperties: s.json() },
);
