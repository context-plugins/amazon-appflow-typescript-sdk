import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnregisterConnectorRequest = {
  /**
   * The label of the connector. The label is unique for each ConnectorRegistration in your Amazon
   * Web Services account.
   */
  connectorLabel: string;
  /**
   * Indicates whether Amazon AppFlow should unregister the connector, even if it is currently in
   * use in one or more connector profiles. The default value is false.
   */
  forceDelete?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unregisterConnectorRequestSchema: Schema<UnregisterConnectorRequest> =
  s.object<UnregisterConnectorRequest>(
    {
      connectorLabel: s.string(),
      forceDelete: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
