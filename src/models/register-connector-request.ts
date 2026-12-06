import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectorProvisioningConfigSchema,
  type ConnectorProvisioningConfig,
} from "./connector-provisioning-config.js";
import {
  connectorProvisioningTypeRegisterConnectorRequestSchema,
  type ConnectorProvisioningTypeRegisterConnectorRequest,
} from "./connector-provisioning-type-register-connector-request.js";

export type RegisterConnectorRequest = {
  /**
   * The name of the connector. The name is unique for each ConnectorRegistration in your Amazon Web
   * Services account.
   */
  connectorLabel?: string;
  /** A description about the connector that's being registered. */
  description?: string;
  /** The provisioning type of the connector. Currently the only supported value is LAMBDA. */
  connectorProvisioningType?: ConnectorProvisioningTypeRegisterConnectorRequest;
  connectorProvisioningConfig?: ConnectorProvisioningConfig;
  /**
   * The clientToken parameter is an idempotency token. It ensures that your RegisterConnector
   * request completes only once. You choose the value to pass. For example, if you don't receive a
   * response from your request, you can safely retry the request with the same clientToken
   * parameter value. If you omit a clientToken value, the Amazon Web Services SDK that you are
   * using inserts a value for you. This way, the SDK can safely retry requests multiple times after
   * a network error. You must provide your own value for other use cases. If you specify input
   * parameters that differ from your first request, an
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerConnectorRequestSchema: Schema<RegisterConnectorRequest> =
  s.object<RegisterConnectorRequest>(
    {
      connectorLabel: s.optional(s.string()),
      description: s.optional(s.string()),
      connectorProvisioningType: s.optional(
        s.lazy(() => connectorProvisioningTypeRegisterConnectorRequestSchema),
      ),
      connectorProvisioningConfig: s.optional(s.lazy(() => connectorProvisioningConfigSchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
