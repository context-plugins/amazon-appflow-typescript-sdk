import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The provisioning type that the connector uses. */
export const ConnectorProvisioningTypeConnectorDetail = {
  Lambda: "LAMBDA",
} as const;
export type ConnectorProvisioningTypeConnectorDetail =
  | (typeof ConnectorProvisioningTypeConnectorDetail)[keyof typeof ConnectorProvisioningTypeConnectorDetail]
  | (string & {});

export const connectorProvisioningTypeConnectorDetailSchema: EnumSchema<ConnectorProvisioningTypeConnectorDetail> =
  s.enumOf<ConnectorProvisioningTypeConnectorDetail>(ConnectorProvisioningTypeConnectorDetail);
