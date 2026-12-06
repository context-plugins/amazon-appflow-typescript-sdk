import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTransferApiSchema, type DataTransferApi } from "./data-transfer-api.js";

export type CustomConnectorSourceProperties = {
  /** The entity specified in the custom connector as a source in the flow. */
  entityName: string;
  /** Custom properties that are required to use the custom connector as a source. */
  customProperties?: Record<string, string>;
  dataTransferApi?: DataTransferApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customConnectorSourcePropertiesSchema: Schema<CustomConnectorSourceProperties> =
  s.object<CustomConnectorSourceProperties>(
    {
      entityName: s.string(),
      customProperties: s.optional(s.record(s.string(), s.string())),
      dataTransferApi: s.optional(s.lazy(() => dataTransferApiSchema)),
    },
    { additionalProperties: s.json() },
  );
