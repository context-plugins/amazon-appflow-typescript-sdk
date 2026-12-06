import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GlueDataCatalogConfig = {
  /**
   * The Amazon Resource Name (ARN) of an IAM role that grants Amazon AppFlow the permissions it
   * needs to create Data Catalog tables, databases, and partitions. For an example IAM policy that
   * has the required permissions, see Identity-based policy examples for Amazon AppFlow.
   */
  roleArn: string;
  /**
   * The name of the Data Catalog database that stores the metadata tables that Amazon AppFlow
   * creates in your Amazon Web Services account. These tables contain metadata for the data that's
   * transferred by the flow that you configure with this parameter. When you configure a new flow
   * with this parameter, you must specify an existing database.
   */
  databaseName: string;
  /**
   * A naming prefix for each Data Catalog table that Amazon AppFlow creates for the flow that you
   * configure with this setting. Amazon AppFlow adds the prefix to the beginning of the each table
   * name.
   */
  tablePrefix: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const glueDataCatalogConfigSchema: Schema<GlueDataCatalogConfig> = s.object<GlueDataCatalogConfig>(
  {
    roleArn: s.string(),
    databaseName: s.string(),
    tablePrefix: s.string(),
  },
  { additionalProperties: s.json() },
);
