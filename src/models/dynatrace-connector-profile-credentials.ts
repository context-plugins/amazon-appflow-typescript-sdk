import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DynatraceConnectorProfileCredentials = {
  /** The API tokens used by Dynatrace API to authenticate various API calls. */
  apiToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dynatraceConnectorProfileCredentialsSchema: Schema<DynatraceConnectorProfileCredentials> =
  s.object<DynatraceConnectorProfileCredentials>(
    {
      apiToken: s.string(),
    },
    { additionalProperties: s.json() },
  );
