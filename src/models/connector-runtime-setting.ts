import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectorRuntimeSetting = {
  /** Contains value information about the connector runtime setting. */
  key?: string;
  /** Data type of the connector runtime setting. */
  dataType?: string;
  /** Indicates whether this connector runtime setting is required. */
  isRequired?: boolean;
  /** A label used for connector runtime setting. */
  label?: string;
  /** A description about the connector runtime setting. */
  description?: string;
  /** Indicates the scope of the connector runtime setting. */
  scope?: string;
  /**
   * Contains default values for the connector runtime setting that are supplied by the connector.
   */
  connectorSuppliedValueOptions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorRuntimeSettingSchema: Schema<ConnectorRuntimeSetting> =
  s.object<ConnectorRuntimeSetting>(
    {
      key: s.optional(s.string()),
      dataType: s.optional(s.string()),
      isRequired: s.optional(s.boolean()),
      label: s.optional(s.string()),
      description: s.optional(s.string()),
      scope: s.optional(s.string()),
      connectorSuppliedValueOptions: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
