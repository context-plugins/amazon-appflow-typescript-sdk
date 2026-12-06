import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteConnectorProfileRequest = {
  /**
   * The name of the connector profile. The name is unique for each ConnectorProfile in your
   * account.
   */
  connectorProfileName: string;
  /**
   * Indicates whether Amazon AppFlow should delete the profile, even if it is currently in use in
   * one or more flows.
   */
  forceDelete?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteConnectorProfileRequestSchema: Schema<DeleteConnectorProfileRequest> =
  s.object<DeleteConnectorProfileRequest>(
    {
      connectorProfileName: s.string(),
      forceDelete: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
