import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the connection mode and specifies whether it is public or private. Private flows use
 * Amazon Web Services PrivateLink to route data over Amazon Web Services infrastructure without
 * exposing it to the public internet.
 */
export const ConnectionModeCreateConnectorProfileRequest = {
  Public: "Public",
  Private: "Private",
} as const;
export type ConnectionModeCreateConnectorProfileRequest =
  | (typeof ConnectionModeCreateConnectorProfileRequest)[keyof typeof ConnectionModeCreateConnectorProfileRequest]
  | (string & {});

export const connectionModeCreateConnectorProfileRequestSchema: EnumSchema<ConnectionModeCreateConnectorProfileRequest> =
  s.enumOf<ConnectionModeCreateConnectorProfileRequest>(ConnectionModeCreateConnectorProfileRequest);
