import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionModeSchema, type ConnectionMode } from "./connection-mode.js";
import {
  connectorProfilePropertiesSchema,
  type ConnectorProfileProperties,
} from "./connector-profile-properties.js";
import {
  connectorTypeVariantCpezplSchema,
  type ConnectorTypeVariantCpezpl,
} from "./connector-type-variant-cpezpl.js";
import {
  privateConnectionProvisioningStateSchema,
  type PrivateConnectionProvisioningState,
} from "./private-connection-provisioning-state.js";

export type ConnectorProfile = {
  /** The Amazon Resource Name (ARN) of the connector profile. */
  connectorProfileArn?: string;
  /**
   * The name of the connector profile. The name is unique for each ConnectorProfile in the Amazon
   * Web Services account.
   */
  connectorProfileName?: string;
  /** The type of connector, such as Salesforce, Amplitude, and so on. */
  connectorType?: ConnectorTypeVariantCpezpl;
  /** The label for the connector profile being created. */
  connectorLabel?: string;
  /** Indicates the connection mode and if it is public or private. */
  connectionMode?: ConnectionMode;
  /** The Amazon Resource Name (ARN) of the connector profile credentials. */
  credentialsArn?: string;
  connectorProfileProperties?: ConnectorProfileProperties;
  /** Specifies when the connector profile was created. */
  createdAt?: Date;
  /** Specifies when the connector profile was last updated. */
  lastUpdatedAt?: Date;
  privateConnectionProvisioningState?: PrivateConnectionProvisioningState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorProfileSchema: Schema<ConnectorProfile> = s.object<ConnectorProfile>(
  {
    connectorProfileArn: s.optional(s.string()),
    connectorProfileName: s.optional(s.string()),
    connectorType: s.optional(s.lazy(() => connectorTypeVariantCpezplSchema)),
    connectorLabel: s.optional(s.string()),
    connectionMode: s.optional(s.lazy(() => connectionModeSchema)),
    credentialsArn: s.optional(s.string()),
    connectorProfileProperties: s.optional(s.lazy(() => connectorProfilePropertiesSchema)),
    createdAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
    privateConnectionProvisioningState: s.optional(s.lazy(() => privateConnectionProvisioningStateSchema)),
  },
  { additionalProperties: s.json() },
);
