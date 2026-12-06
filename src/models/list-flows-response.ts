import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowDefinitionSchema, type FlowDefinition } from "./flow-definition.js";

export type ListFlowsResponse = {
  /** The list of flows associated with your account. */
  flows?: FlowDefinition[];
  /** The pagination token for next page of data. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFlowsResponseSchema: Schema<ListFlowsResponse> = s.object<ListFlowsResponse>(
  {
    flows: s.optional(s.array(s.lazy(() => flowDefinitionSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
