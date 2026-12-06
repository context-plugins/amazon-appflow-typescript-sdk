import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InforNexusConnectorProfileCredentials = {
  /** The Access Key portion of the credentials. */
  accessKeyId: string;
  /** The identifier for the user. */
  userId: string;
  /** The secret key used to sign requests. */
  secretAccessKey: string;
  /** The encryption keys used to encrypt data. */
  datakey: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inforNexusConnectorProfileCredentialsSchema: Schema<InforNexusConnectorProfileCredentials> =
  s.object<InforNexusConnectorProfileCredentials>(
    {
      accessKeyId: s.string(),
      userId: s.string(),
      secretAccessKey: s.string(),
      datakey: s.string(),
    },
    { additionalProperties: s.json() },
  );
