import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LambdaConnectorProvisioningConfig = {
  /** Lambda ARN of the connector being registered. */
  lambdaArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaConnectorProvisioningConfigSchema: Schema<LambdaConnectorProvisioningConfig> =
  s.object<LambdaConnectorProvisioningConfig>(
    {
      lambdaArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
