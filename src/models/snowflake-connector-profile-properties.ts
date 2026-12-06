import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SnowflakeConnectorProfileProperties = {
  /** The name of the Snowflake warehouse. */
  warehouse: string;
  /**
   * The name of the Amazon S3 stage that was created while setting up an Amazon S3 stage in the
   * Snowflake account. This is written in the following format: .
   */
  stage: string;
  /** The name of the Amazon S3 bucket associated with Snowflake. */
  bucketName: string;
  /** The bucket path that refers to the Amazon S3 bucket associated with Snowflake. */
  bucketPrefix?: string;
  /** The Snowflake Private Link service name to be used for private data transfers. */
  privateLinkServiceName?: string;
  /** The name of the account. */
  accountName?: string;
  /** The Amazon Web Services Region of the Snowflake account. */
  region?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snowflakeConnectorProfilePropertiesSchema: Schema<SnowflakeConnectorProfileProperties> =
  s.object<SnowflakeConnectorProfileProperties>(
    {
      warehouse: s.string(),
      stage: s.string(),
      bucketName: s.string(),
      bucketPrefix: s.optional(s.string()),
      privateLinkServiceName: s.optional(s.string()),
      accountName: s.optional(s.string()),
      region: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
