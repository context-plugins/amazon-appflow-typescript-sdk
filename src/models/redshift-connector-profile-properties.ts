import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RedshiftConnectorProfileProperties = {
  /** The JDBC URL of the Amazon Redshift cluster. */
  databaseUrl?: string;
  /** A name for the associated Amazon S3 bucket. */
  bucketName: string;
  /** The object key for the destination bucket in which Amazon AppFlow places the files. */
  bucketPrefix?: string;
  /**
   * The Amazon Resource Name (ARN) of IAM role that grants Amazon Redshift read-only access to
   * Amazon S3. For more information, and for the polices that you attach to this role, see Allow
   * Amazon Redshift to access your Amazon AppFlow data in Amazon S3.
   */
  roleArn: string;
  /**
   * The Amazon Resource Name (ARN) of an IAM role that permits Amazon AppFlow to access your Amazon
   * Redshift database through the Data API. For more information, and for the polices that you
   * attach to this role, see Allow Amazon AppFlow to access Amazon Redshift databases with the Data
   * API.
   */
  dataApiRoleArn?: string;
  /**
   * Indicates whether the connector profile defines a connection to an Amazon Redshift Serverless
   * data warehouse.
   */
  isRedshiftServerless?: boolean;
  /** The unique ID that's assigned to an Amazon Redshift cluster. */
  clusterIdentifier?: string;
  /** The name of an Amazon Redshift workgroup. */
  workgroupName?: string;
  /** The name of an Amazon Redshift database. */
  databaseName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftConnectorProfilePropertiesSchema: Schema<RedshiftConnectorProfileProperties> =
  s.object<RedshiftConnectorProfileProperties>(
    {
      databaseUrl: s.optional(s.string()),
      bucketName: s.string(),
      bucketPrefix: s.optional(s.string()),
      roleArn: s.string(),
      dataApiRoleArn: s.optional(s.string()),
      isRedshiftServerless: s.optional(s.boolean()),
      clusterIdentifier: s.optional(s.string()),
      workgroupName: s.optional(s.string()),
      databaseName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
