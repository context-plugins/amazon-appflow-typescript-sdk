import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataTransferApiSalesforceMetadataSchema,
  type DataTransferApiSalesforceMetadata,
} from "./data-transfer-api-salesforce-metadata.js";
import {
  oauth2GrantTypesSupportedSchema,
  type Oauth2GrantTypesSupported,
} from "./oauth2-grant-types-supported.js";

export type SalesforceMetadata = {
  /** The desired authorization scope for the Salesforce account. */
  oAuthScopes?: string[];
  /**
   * The Salesforce APIs that you can have Amazon AppFlow use when your flows transfers data to or
   * from Salesforce.
   */
  dataTransferApis?: DataTransferApiSalesforceMetadata[];
  /**
   * The OAuth 2.0 grant types that Amazon AppFlow can use when it requests an access token from
   * Salesforce. Amazon AppFlow requires an access token each time it attempts to access your
   * Salesforce records. AUTHORIZATION_CODE Amazon AppFlow passes an authorization code when it
   * requests the access token from Salesforce. Amazon AppFlow receives the authorization code from
   * Salesforce after you log in to your Salesforce account and authorize Amazon AppFlow to access
   * your records. JWT_BEARER Amazon AppFlow passes a JSON web token (JWT) when it requests the
   * access token from Salesforce. You provide the JW
   */
  oauth2GrantTypesSupported?: Oauth2GrantTypesSupported[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const salesforceMetadataSchema: Schema<SalesforceMetadata> = s.object<SalesforceMetadata>(
  {
    oAuthScopes: s.optional(s.array(s.string())),
    dataTransferApis: s.optional(s.array(s.lazy(() => dataTransferApiSalesforceMetadataSchema))),
    oauth2GrantTypesSupported: s.optional(s.array(s.lazy(() => oauth2GrantTypesSupportedSchema))),
  },
  { additionalProperties: s.json() },
);
