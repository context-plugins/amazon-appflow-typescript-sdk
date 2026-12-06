import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The provisioning type of the connector. Currently the only supported value is LAMBDA. */
export const ConnectorProvisioningTypeRegisterConnectorRequest = {
  Lambda: "LAMBDA",
} as const;
export type ConnectorProvisioningTypeRegisterConnectorRequest =
  | (typeof ConnectorProvisioningTypeRegisterConnectorRequest)[keyof typeof ConnectorProvisioningTypeRegisterConnectorRequest]
  | (string & {});

export const connectorProvisioningTypeRegisterConnectorRequestSchema: EnumSchema<ConnectorProvisioningTypeRegisterConnectorRequest> =
  s.enumOf<ConnectorProvisioningTypeRegisterConnectorRequest>(
    ConnectorProvisioningTypeRegisterConnectorRequest,
  );
