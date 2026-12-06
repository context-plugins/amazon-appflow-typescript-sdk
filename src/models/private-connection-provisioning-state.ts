import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureCauseSchema, type FailureCause } from "./failure-cause.js";
import { statusSchema, type Status } from "./status.js";

export type PrivateConnectionProvisioningState = {
  /** Specifies the private connection provisioning status. */
  status?: Status;
  /** Specifies the private connection provisioning failure reason. */
  failureMessage?: string;
  /** Specifies the private connection provisioning failure cause. */
  failureCause?: FailureCause;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privateConnectionProvisioningStateSchema: Schema<PrivateConnectionProvisioningState> =
  s.object<PrivateConnectionProvisioningState>(
    {
      status: s.optional(s.lazy(() => statusSchema)),
      failureMessage: s.optional(s.string()),
      failureCause: s.optional(s.lazy(() => failureCauseSchema)),
    },
    { additionalProperties: s.json() },
  );
