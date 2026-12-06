import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectorProvisioningConfigSchema,
  type ConnectorProvisioningConfig,
} from "./connector-provisioning-config.js";

export type UpdateConnectorRegistrationRequest = {
  /**
   * The name of the connector. The name is unique for each connector registration in your AWS
   * account.
   */
  connectorLabel: string;
  /** A description about the update that you're applying to the connector. */
  description?: string;
  connectorProvisioningConfig?: ConnectorProvisioningConfig;
  /**
   * The clientToken parameter is an idempotency token. It ensures that your
   * UpdateConnectorRegistration request completes only once. You choose the value to pass. For
   * example, if you don't receive a response from your request, you can safely retry the request
   * with the same clientToken parameter value. If you omit a clientToken value, the Amazon Web
   * Services SDK that you are using inserts a value for you. This way, the SDK can safely retry
   * requests multiple times after a network error. You must provide your own value for other use
   * cases. If you specify input parameters that differ from your first r
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateConnectorRegistrationRequestSchema: Schema<UpdateConnectorRegistrationRequest> =
  s.object<UpdateConnectorRegistrationRequest>(
    {
      connectorLabel: s.string(),
      description: s.optional(s.string()),
      connectorProvisioningConfig: s.optional(s.lazy(() => connectorProvisioningConfigSchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
