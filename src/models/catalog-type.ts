import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of metadata catalog that Amazon AppFlow used for the associated flow run. This parameter
 * returns the following value: GLUE The metadata catalog is provided by the Glue Data Catalog. Glue
 * includes the Glue Data Catalog as a component.
 */
export const CatalogType = {
  Glue: "GLUE",
} as const;
export type CatalogType = (typeof CatalogType)[keyof typeof CatalogType] | (string & {});

export const catalogTypeSchema: EnumSchema<CatalogType> = s.enumOf<CatalogType>(CatalogType);
