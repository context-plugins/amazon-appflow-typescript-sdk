import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomerProfilesDestinationProperties = {
  /** The unique name of the Connect Customer Customer Profiles domain. */
  domainName: string;
  /** The object specified in the Connect Customer Customer Profiles flow destination. */
  objectTypeName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customerProfilesDestinationPropertiesSchema: Schema<CustomerProfilesDestinationProperties> =
  s.object<CustomerProfilesDestinationProperties>(
    {
      domainName: s.string(),
      objectTypeName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
