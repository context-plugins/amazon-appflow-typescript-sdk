import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lambdaConnectorProvisioningConfigSchema,
  type LambdaConnectorProvisioningConfig,
} from "./lambda-connector-provisioning-config.js";

export type ConnectorProvisioningConfig = {
  lambda?: LambdaConnectorProvisioningConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorProvisioningConfigSchema: Schema<ConnectorProvisioningConfig> =
  s.object<ConnectorProvisioningConfig>(
    {
      lambda: s.optional(s.lazy(() => lambdaConnectorProvisioningConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
