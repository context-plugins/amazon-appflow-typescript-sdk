import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationFieldPropertiesSchema,
  type DestinationFieldProperties,
} from "./destination-field-properties.js";
import { sourceFieldPropertiesSchema, type SourceFieldProperties } from "./source-field-properties.js";
import {
  supportedFieldTypeDetailsSchema,
  type SupportedFieldTypeDetails,
} from "./supported-field-type-details.js";

export type ConnectorEntityField = {
  /** The unique identifier of the connector field. */
  identifier: string;
  /** The parent identifier of the connector field. */
  parentIdentifier?: string;
  /** The label applied to a connector entity field. */
  label?: string;
  /** Booelan value that indicates whether this field can be used as a primary key. */
  isPrimaryKey?: boolean;
  /** Default value that can be assigned to this field. */
  defaultValue?: string;
  /** Booelan value that indicates whether this field is deprecated or not. */
  isDeprecated?: boolean;
  supportedFieldTypeDetails?: SupportedFieldTypeDetails;
  /** A description of the connector entity field. */
  description?: string;
  sourceProperties?: SourceFieldProperties;
  destinationProperties?: DestinationFieldProperties;
  /** A map that has specific properties related to the ConnectorEntityField. */
  customProperties?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorEntityFieldSchema: Schema<ConnectorEntityField> = s.object<ConnectorEntityField>(
  {
    identifier: s.string(),
    parentIdentifier: s.optional(s.string()),
    label: s.optional(s.string()),
    isPrimaryKey: s.optional(s.boolean()),
    defaultValue: s.optional(s.string()),
    isDeprecated: s.optional(s.boolean()),
    supportedFieldTypeDetails: s.optional(s.lazy(() => supportedFieldTypeDetailsSchema)),
    description: s.optional(s.string()),
    sourceProperties: s.optional(s.lazy(() => sourceFieldPropertiesSchema)),
    destinationProperties: s.optional(s.lazy(() => destinationFieldPropertiesSchema)),
    customProperties: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
