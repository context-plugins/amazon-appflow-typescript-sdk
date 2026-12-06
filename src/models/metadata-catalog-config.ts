import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { glueDataCatalogConfigSchema, type GlueDataCatalogConfig } from "./glue-data-catalog-config.js";

export type MetadataCatalogConfig = {
  glueDataCatalog?: GlueDataCatalogConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataCatalogConfigSchema: Schema<MetadataCatalogConfig> = s.object<MetadataCatalogConfig>(
  {
    glueDataCatalog: s.optional(s.lazy(() => glueDataCatalogConfigSchema)),
  },
  { additionalProperties: s.json() },
);
