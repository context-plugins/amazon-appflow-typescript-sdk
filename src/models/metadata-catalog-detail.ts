import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { catalogTypeSchema, type CatalogType } from "./catalog-type.js";
import { registrationOutputSchema, type RegistrationOutput } from "./registration-output.js";

export type MetadataCatalogDetail = {
  /**
   * The type of metadata catalog that Amazon AppFlow used for the associated flow run. This
   * parameter returns the following value: GLUE The metadata catalog is provided by the Glue Data
   * Catalog. Glue includes the Glue Data Catalog as a component.
   */
  catalogType?: CatalogType;
  /**
   * The name of the table that stores the metadata for the associated flow run. The table stores
   * metadata that represents the data that the flow transferred. Amazon AppFlow stores the table in
   * the metadata catalog.
   */
  tableName?: string;
  tableRegistrationOutput?: RegistrationOutput;
  partitionRegistrationOutput?: RegistrationOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataCatalogDetailSchema: Schema<MetadataCatalogDetail> = s.object<MetadataCatalogDetail>(
  {
    catalogType: s.optional(s.lazy(() => catalogTypeSchema)),
    tableName: s.optional(s.string()),
    tableRegistrationOutput: s.optional(s.lazy(() => registrationOutputSchema)),
    partitionRegistrationOutput: s.optional(s.lazy(() => registrationOutputSchema)),
  },
  { additionalProperties: s.json() },
);
