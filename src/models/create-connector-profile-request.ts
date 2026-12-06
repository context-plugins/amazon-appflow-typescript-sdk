import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionModeCreateConnectorProfileRequestSchema,
  type ConnectionModeCreateConnectorProfileRequest,
} from "./connection-mode-create-connector-profile-request.js";
import { connectorProfileConfigSchema, type ConnectorProfileConfig } from "./connector-profile-config.js";
import {
  connectorTypeVariantCpezplSchema,
  type ConnectorTypeVariantCpezpl,
} from "./connector-type-variant-cpezpl.js";

export type CreateConnectorProfileRequest = {
  /**
   * The name of the connector profile. The name is unique for each ConnectorProfile in your Amazon
   * Web Services account.
   */
  connectorProfileName: string;
  /**
   * The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for
   * encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If
   * you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key.
   */
  kmsArn?: string;
  /** The type of connector, such as Salesforce, Amplitude, and so on. */
  connectorType: ConnectorTypeVariantCpezpl;
  /**
   * The label of the connector. The label is unique for each ConnectorRegistration in your Amazon
   * Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.
   */
  connectorLabel?: string;
  /**
   * Indicates the connection mode and specifies whether it is public or private. Private flows use
   * Amazon Web Services PrivateLink to route data over Amazon Web Services infrastructure without
   * exposing it to the public internet.
   */
  connectionMode: ConnectionModeCreateConnectorProfileRequest;
  connectorProfileConfig: ConnectorProfileConfig;
  /**
   * The clientToken parameter is an idempotency token. It ensures that your CreateConnectorProfile
   * request completes only once. You choose the value to pass. For example, if you don't receive a
   * response from your request, you can safely retry the request with the same clientToken
   * parameter value. If you omit a clientToken value, the Amazon Web Services SDK that you are
   * using inserts a value for you. This way, the SDK can safely retry requests multiple times after
   * a network error. You must provide your own value for other use cases. If you specify input
   * parameters that differ from your first reques
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createConnectorProfileRequestSchema: Schema<CreateConnectorProfileRequest> =
  s.object<CreateConnectorProfileRequest>(
    {
      connectorProfileName: s.string(),
      kmsArn: s.optional(s.string()),
      connectorType: connectorTypeVariantCpezplSchema,
      connectorLabel: s.optional(s.string()),
      connectionMode: connectionModeCreateConnectorProfileRequestSchema,
      connectorProfileConfig: connectorProfileConfigSchema,
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
