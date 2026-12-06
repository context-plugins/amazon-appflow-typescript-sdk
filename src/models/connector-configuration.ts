import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authenticationConfigSchema, type AuthenticationConfig } from "./authentication-config.js";
import { connectorMetadataSchema, type ConnectorMetadata } from "./connector-metadata.js";
import {
  connectorProvisioningConfigSchema,
  type ConnectorProvisioningConfig,
} from "./connector-provisioning-config.js";
import {
  connectorProvisioningTypeSchema,
  type ConnectorProvisioningType,
} from "./connector-provisioning-type.js";
import { connectorRuntimeSettingSchema, type ConnectorRuntimeSetting } from "./connector-runtime-setting.js";
import { connectorTypeSchema, type ConnectorType } from "./connector-type.js";
import { dataTransferApiSchema, type DataTransferApi } from "./data-transfer-api.js";
import {
  supportedDataTransferTypeSchema,
  type SupportedDataTransferType,
} from "./supported-data-transfer-type.js";
import {
  supportedDestinationConnectorSchema,
  type SupportedDestinationConnector,
} from "./supported-destination-connector.js";
import { supportedOperatorSchema, type SupportedOperator } from "./supported-operator.js";
import {
  supportedSchedulingFrequencySchema,
  type SupportedSchedulingFrequency,
} from "./supported-scheduling-frequency.js";
import { supportedTriggerTypeSchema, type SupportedTriggerType } from "./supported-trigger-type.js";
import { supportedWriteOperationSchema, type SupportedWriteOperation } from "./supported-write-operation.js";

export type ConnectorConfiguration = {
  /** Specifies whether the connector can be used as a source. */
  canUseAsSource?: boolean;
  /** Specifies whether the connector can be used as a destination. */
  canUseAsDestination?: boolean;
  /** Lists the connectors that are available for use as destinations. */
  supportedDestinationConnectors?: SupportedDestinationConnector[];
  /** Specifies the supported flow frequency for that connector. */
  supportedSchedulingFrequencies?: SupportedSchedulingFrequency[];
  /** Specifies if PrivateLink is enabled for that connector. */
  isPrivateLinkEnabled?: boolean;
  /** Specifies if a PrivateLink endpoint URL is required. */
  isPrivateLinkEndpointUrlRequired?: boolean;
  /** Specifies the supported trigger types for the flow. */
  supportedTriggerTypes?: SupportedTriggerType[];
  connectorMetadata?: ConnectorMetadata;
  /** The connector type. */
  connectorType?: ConnectorType;
  /** The label used for registering the connector. */
  connectorLabel?: string;
  /** A description about the connector. */
  connectorDescription?: string;
  /** The owner who developed the connector. */
  connectorOwner?: string;
  /** The connector name. */
  connectorName?: string;
  /** The connector version. */
  connectorVersion?: string;
  /** The Amazon Resource Name (ARN) for the registered connector. */
  connectorArn?: string;
  /** The connection modes that the connector supports. */
  connectorModes?: string[];
  authenticationConfig?: AuthenticationConfig;
  /** The required connector runtime settings. */
  connectorRuntimeSettings?: ConnectorRuntimeSetting[];
  /** A list of API versions that are supported by the connector. */
  supportedApiVersions?: string[];
  /** A list of operators supported by the connector. */
  supportedOperators?: SupportedOperator[];
  /** A list of write operations supported by the connector. */
  supportedWriteOperations?: SupportedWriteOperation[];
  /** The provisioning type used to register the connector. */
  connectorProvisioningType?: ConnectorProvisioningType;
  connectorProvisioningConfig?: ConnectorProvisioningConfig;
  /** Logo URL of the connector. */
  logoUrl?: string;
  /** The date on which the connector was registered. */
  registeredAt?: Date;
  /** Information about who registered the connector. */
  registeredBy?: string;
  /**
   * The data transfer types that the connector supports. RECORD Structured records. FILE Files or
   * binary data.
   */
  supportedDataTransferTypes?: SupportedDataTransferType[];
  /** The APIs of the connector application that Amazon AppFlow can use to transfer your data. */
  supportedDataTransferApis?: DataTransferApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorConfigurationSchema: Schema<ConnectorConfiguration> = s.object<ConnectorConfiguration>(
  {
    canUseAsSource: s.optional(s.boolean()),
    canUseAsDestination: s.optional(s.boolean()),
    supportedDestinationConnectors: s.optional(s.array(s.lazy(() => supportedDestinationConnectorSchema))),
    supportedSchedulingFrequencies: s.optional(s.array(s.lazy(() => supportedSchedulingFrequencySchema))),
    isPrivateLinkEnabled: s.optional(s.boolean()),
    isPrivateLinkEndpointUrlRequired: s.optional(s.boolean()),
    supportedTriggerTypes: s.optional(s.array(s.lazy(() => supportedTriggerTypeSchema))),
    connectorMetadata: s.optional(s.lazy(() => connectorMetadataSchema)),
    connectorType: s.optional(s.lazy(() => connectorTypeSchema)),
    connectorLabel: s.optional(s.string()),
    connectorDescription: s.optional(s.string()),
    connectorOwner: s.optional(s.string()),
    connectorName: s.optional(s.string()),
    connectorVersion: s.optional(s.string()),
    connectorArn: s.optional(s.string()),
    connectorModes: s.optional(s.array(s.string())),
    authenticationConfig: s.optional(s.lazy(() => authenticationConfigSchema)),
    connectorRuntimeSettings: s.optional(s.array(s.lazy(() => connectorRuntimeSettingSchema))),
    supportedApiVersions: s.optional(s.array(s.string())),
    supportedOperators: s.optional(s.array(s.lazy(() => supportedOperatorSchema))),
    supportedWriteOperations: s.optional(s.array(s.lazy(() => supportedWriteOperationSchema))),
    connectorProvisioningType: s.optional(s.lazy(() => connectorProvisioningTypeSchema)),
    connectorProvisioningConfig: s.optional(s.lazy(() => connectorProvisioningConfigSchema)),
    logoUrl: s.optional(s.string()),
    registeredAt: s.optional(s.dateTime()),
    registeredBy: s.optional(s.string()),
    supportedDataTransferTypes: s.optional(s.array(s.lazy(() => supportedDataTransferTypeSchema))),
    supportedDataTransferApis: s.optional(s.array(s.lazy(() => dataTransferApiSchema))),
    _keysMap: {
      logoUrl: "logoURL",
    },
  },
  { additionalProperties: s.json() },
);
