import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SalesforceConnectorProfileProperties = {
  /** The location of the Salesforce resource. */
  instanceUrl?: string;
  /** Indicates whether the connector profile applies to a sandbox or production environment. */
  isSandboxEnvironment?: boolean;
  /**
   * If the connection mode for the connector profile is private, this parameter sets whether Amazon
   * AppFlow uses the private network to send metadata and authorization calls to Salesforce. Amazon
   * AppFlow sends private calls through Amazon Web Services PrivateLink. These calls travel through
   * Amazon Web Services infrastructure without being exposed to the public internet. Set either of
   * the following values: true Amazon AppFlow sends all calls to Salesforce over the private
   * network. These private calls are: Calls to get metadata about your Salesforce records. This
   * metadata describes your Salesforce o
   */
  usePrivateLinkForMetadataAndAuthorization?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const salesforceConnectorProfilePropertiesSchema: Schema<SalesforceConnectorProfileProperties> =
  s.object<SalesforceConnectorProfileProperties>(
    {
      instanceUrl: s.optional(s.string()),
      isSandboxEnvironment: s.optional(s.boolean()),
      usePrivateLinkForMetadataAndAuthorization: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
