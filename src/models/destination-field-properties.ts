import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { supportedWriteOperationSchema, type SupportedWriteOperation } from "./supported-write-operation.js";

export type DestinationFieldProperties = {
  /** Specifies if the destination field can be created by the current user. */
  isCreatable?: boolean;
  /** Specifies if the destination field can have a null value. */
  isNullable?: boolean;
  /**
   * Specifies if the flow run can either insert new rows in the destination field if they do not
   * already exist, or update them if they do.
   */
  isUpsertable?: boolean;
  /** Specifies whether the field can be updated during an UPDATE or UPSERT write operation. */
  isUpdatable?: boolean;
  /** Specifies whether the field can use the default value during a Create operation. */
  isDefaultedOnCreate?: boolean;
  /**
   * A list of supported write operations. For each write operation listed, this field can be used
   * in idFieldNames when that write operation is present as a destination option.
   */
  supportedWriteOperations?: SupportedWriteOperation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationFieldPropertiesSchema: Schema<DestinationFieldProperties> =
  s.object<DestinationFieldProperties>(
    {
      isCreatable: s.optional(s.boolean()),
      isNullable: s.optional(s.boolean()),
      isUpsertable: s.optional(s.boolean()),
      isUpdatable: s.optional(s.boolean()),
      isDefaultedOnCreate: s.optional(s.boolean()),
      supportedWriteOperations: s.optional(s.array(s.lazy(() => supportedWriteOperationSchema))),
    },
    { additionalProperties: s.json() },
  );
