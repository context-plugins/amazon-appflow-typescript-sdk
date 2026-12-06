import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectorProvisioningTypeConnectorDetailSchema,
  type ConnectorProvisioningTypeConnectorDetail,
} from "./connector-provisioning-type-connector-detail.js";
import { connectorTypeSchema, type ConnectorType } from "./connector-type.js";
import {
  supportedDataTransferTypeSchema,
  type SupportedDataTransferType,
} from "./supported-data-transfer-type.js";

export type ConnectorDetail = {
  /** A description about the registered connector. */
  connectorDescription?: string;
  /** The name of the connector. */
  connectorName?: string;
  /** The owner of the connector. */
  connectorOwner?: string;
  /** The connector version. */
  connectorVersion?: string;
  /** The application type of the connector. */
  applicationType?: string;
  /** The connector type. */
  connectorType?: ConnectorType;
  /** A label used for the connector. */
  connectorLabel?: string;
  /** The time at which the connector was registered. */
  registeredAt?: Date;
  /** The user who registered the connector. */
  registeredBy?: string;
  /** The provisioning type that the connector uses. */
  connectorProvisioningType?: ConnectorProvisioningTypeConnectorDetail;
  /** The connection mode that the connector supports. */
  connectorModes?: string[];
  /**
   * The data transfer types that the connector supports. RECORD Structured records. FILE Files or
   * binary data.
   */
  supportedDataTransferTypes?: SupportedDataTransferType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorDetailSchema: Schema<ConnectorDetail> = s.object<ConnectorDetail>(
  {
    connectorDescription: s.optional(s.string()),
    connectorName: s.optional(s.string()),
    connectorOwner: s.optional(s.string()),
    connectorVersion: s.optional(s.string()),
    applicationType: s.optional(s.string()),
    connectorType: s.optional(s.lazy(() => connectorTypeSchema)),
    connectorLabel: s.optional(s.string()),
    registeredAt: s.optional(s.dateTime()),
    registeredBy: s.optional(s.string()),
    connectorProvisioningType: s.optional(s.lazy(() => connectorProvisioningTypeConnectorDetailSchema)),
    connectorModes: s.optional(s.array(s.string())),
    supportedDataTransferTypes: s.optional(s.array(s.lazy(() => supportedDataTransferTypeSchema))),
  },
  { additionalProperties: s.json() },
);
