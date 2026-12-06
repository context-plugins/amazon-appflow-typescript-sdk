import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorHandlingConfigSchema, type ErrorHandlingConfig } from "./error-handling-config.js";

export type RedshiftDestinationProperties = {
  /** The object specified in the Amazon Redshift flow destination. */
  object: string;
  /** The intermediate bucket that Amazon AppFlow uses when moving data into Amazon Redshift. */
  intermediateBucketName: string;
  /** The object key for the bucket in which Amazon AppFlow places the destination files. */
  bucketPrefix?: string;
  errorHandlingConfig?: ErrorHandlingConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftDestinationPropertiesSchema: Schema<RedshiftDestinationProperties> =
  s.object<RedshiftDestinationProperties>(
    {
      object: s.string(),
      intermediateBucketName: s.string(),
      bucketPrefix: s.optional(s.string()),
      errorHandlingConfig: s.optional(s.lazy(() => errorHandlingConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
