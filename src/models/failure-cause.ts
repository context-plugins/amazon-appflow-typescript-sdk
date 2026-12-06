import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the private connection provisioning failure cause. */
export const FailureCause = {
  ConnectorAuthentication: "CONNECTOR_AUTHENTICATION",
  ConnectorServer: "CONNECTOR_SERVER",
  InternalServer: "INTERNAL_SERVER",
  AccessDenied: "ACCESS_DENIED",
  Validation: "VALIDATION",
} as const;
export type FailureCause = (typeof FailureCause)[keyof typeof FailureCause] | (string & {});

export const failureCauseSchema: EnumSchema<FailureCause> = s.enumOf<FailureCause>(FailureCause);
