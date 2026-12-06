import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The provisioning type used to register the connector. */
export const ConnectorProvisioningType = {
  Lambda: "LAMBDA",
} as const;
export type ConnectorProvisioningType =
  | (typeof ConnectorProvisioningType)[keyof typeof ConnectorProvisioningType]
  | (string & {});

export const connectorProvisioningTypeSchema: EnumSchema<ConnectorProvisioningType> =
  s.enumOf<ConnectorProvisioningType>(ConnectorProvisioningType);
