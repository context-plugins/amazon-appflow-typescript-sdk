import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionModeSchema, type ConnectionMode } from "./connection-mode.js";
import { connectorProfileConfigSchema, type ConnectorProfileConfig } from "./connector-profile-config.js";

export type UpdateConnectorProfileRequest = {
  /**
   * The name of the connector profile and is unique for each ConnectorProfile in the Amazon Web
   * Services account.
   */
  connectorProfileName: string;
  /** Indicates the connection mode and if it is public or private. */
  connectionMode: ConnectionMode;
  connectorProfileConfig: ConnectorProfileConfig;
  /**
   * The clientToken parameter is an idempotency token. It ensures that your UpdateConnectorProfile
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

export const updateConnectorProfileRequestSchema: Schema<UpdateConnectorProfileRequest> =
  s.object<UpdateConnectorProfileRequest>(
    {
      connectorProfileName: s.string(),
      connectionMode: connectionModeSchema,
      connectorProfileConfig: connectorProfileConfigSchema,
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
