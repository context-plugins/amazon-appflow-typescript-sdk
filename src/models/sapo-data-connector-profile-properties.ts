import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { oAuthPropertiesSchema, type OAuthProperties } from "./oauth-properties.js";

export type SapoDataConnectorProfileProperties = {
  /** The location of the SAPOData resource. */
  applicationHostUrl: string;
  /** The application path to catalog service. */
  applicationServicePath: string;
  /** The port number of the SAPOData instance. */
  portNumber: number;
  /** The client number for the client creating the connection. */
  clientNumber: string;
  /** The logon language of SAPOData instance. */
  logonLanguage?: string;
  /** The SAPOData Private Link service name to be used for private data transfers. */
  privateLinkServiceName?: string;
  oAuthProperties?: OAuthProperties;
  /**
   * If you set this parameter to true, Amazon AppFlow bypasses the single sign-on (SSO) settings in
   * your SAP account when it accesses your SAP OData instance. Whether you need this option depends
   * on the types of credentials that you applied to your SAP OData connection profile. If your
   * profile uses basic authentication credentials, SAP SSO can prevent Amazon AppFlow from
   * connecting to your account with your username and password. In this case, bypassing SSO makes
   * it possible for Amazon AppFlow to connect successfully. However, if your profile uses OAuth
   * credentials, this parameter has no affect.
   */
  disableSso?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sapoDataConnectorProfilePropertiesSchema: Schema<SapoDataConnectorProfileProperties> =
  s.object<SapoDataConnectorProfileProperties>(
    {
      applicationHostUrl: s.string(),
      applicationServicePath: s.string(),
      portNumber: s.int(),
      clientNumber: s.string(),
      logonLanguage: s.optional(s.string()),
      privateLinkServiceName: s.optional(s.string()),
      oAuthProperties: s.optional(s.lazy(() => oAuthPropertiesSchema)),
      disableSso: s.optional(s.boolean()),
      _keysMap: {
        disableSso: "disableSSO",
      },
    },
    { additionalProperties: s.json() },
  );
