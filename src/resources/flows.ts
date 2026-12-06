import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  cancelFlowExecutionsRequestSchema,
  type CancelFlowExecutionsRequest,
} from "../models/cancel-flow-executions-request.js";
import {
  cancelFlowExecutionsResponseSchema,
  type CancelFlowExecutionsResponse,
} from "../models/cancel-flow-executions-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  connectorAuthenticationExceptionSchema,
  type ConnectorAuthenticationException,
} from "../models/connector-authentication-exception.js";
import {
  connectorServerExceptionSchema,
  type ConnectorServerException,
} from "../models/connector-server-exception.js";
import { createFlowRequestSchema, type CreateFlowRequest } from "../models/create-flow-request.js";
import { createFlowResponseSchema, type CreateFlowResponse } from "../models/create-flow-response.js";
import { deleteFlowRequestSchema, type DeleteFlowRequest } from "../models/delete-flow-request.js";
import {
  describeFlowExecutionRecordsRequestSchema,
  type DescribeFlowExecutionRecordsRequest,
} from "../models/describe-flow-execution-records-request.js";
import {
  describeFlowExecutionRecordsResponseSchema,
  type DescribeFlowExecutionRecordsResponse,
} from "../models/describe-flow-execution-records-response.js";
import { describeFlowRequestSchema, type DescribeFlowRequest } from "../models/describe-flow-request.js";
import { describeFlowResponseSchema, type DescribeFlowResponse } from "../models/describe-flow-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listFlowsRequestSchema, type ListFlowsRequest } from "../models/list-flows-request.js";
import { listFlowsResponseSchema, type ListFlowsResponse } from "../models/list-flows-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { startFlowRequestSchema, type StartFlowRequest } from "../models/start-flow-request.js";
import { startFlowResponseSchema, type StartFlowResponse } from "../models/start-flow-response.js";
import { stopFlowRequestSchema, type StopFlowRequest } from "../models/stop-flow-request.js";
import { stopFlowResponseSchema, type StopFlowResponse } from "../models/stop-flow-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  unsupportedOperationExceptionSchema,
  type UnsupportedOperationException,
} from "../models/unsupported-operation-exception.js";
import { updateFlowRequestSchema, type UpdateFlowRequest } from "../models/update-flow-request.js";
import { updateFlowResponseSchema, type UpdateFlowResponse } from "../models/update-flow-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Flows {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Flow Executions
   *
   * @remarks
   * Cancels active runs for a flow. You can cancel all of the active runs for a flow, or you can
   * cancel specific runs by providing their IDs. You can cancel a flow run only when the run is in
   * progress. You can't cancel a run that has already completed or failed. You also can't cancel a
   * run that's scheduled to occur but hasn't started yet. To prevent a scheduled run, you can
   * deactivate the flow with the StopFlow action. You cannot resume a run after you cancel it. When
   * you send your request, the status for each run becomes CancelStarted. When the cancellation
   * completes, the status becomes Canceled. When you cancel a run, you still incur charges for any
   * data that the run already processed before the cancellation. If the run had already written
   * some data to the flow destination, then that data remains in the destination. If you configured
   * the flow to use a batch API (such as the Salesforce Bulk API 2.0), then the run will finish
   * reading or writing its entire batch of data after the cancellation. For these operations, the
   * data processing charges for Amazon AppFlow apply. For the pricing information, see Amazon
   * AppFlow pricing.
   *
   * @returns Success
   *
   * @throws {@link Flows.CancelFlowExecutionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAppflowError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelFlowExecutions(
    request: Flows.CancelFlowExecutionsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CancelFlowExecutionsResponse, Flows.CancelFlowExecutionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/cancel-flow-executions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => cancelFlowExecutionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: cancelFlowExecutionsResponseSchema },
        errorFactory: Flows.CancelFlowExecutionsError,
      },
      options,
    );
  }

  /**
   * Create Flow
   *
   * @remarks
   * Enables your application to create a new flow using Amazon AppFlow. You must create a connector
   * profile before calling this API. Please note that the Request Syntax below shows syntax for
   * multiple destinations, however, you can only transfer data to one item in this list at a time.
   * Amazon AppFlow does not currently support flows to multiple destinations at once.
   *
   * @returns Success
   *
   * @throws {@link Flows.CreateFlowError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAppflowError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createFlow(
    request: Flows.CreateFlowRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreateFlowResponse, Flows.CreateFlowError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/create-flow"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createFlowRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createFlowResponseSchema },
        errorFactory: Flows.CreateFlowError,
      },
      options,
    );
  }

  /**
   * Delete Flow
   *
   * @remarks
   * Enables your application to delete an existing flow. Before deleting the flow, Amazon AppFlow
   * validates the request by checking the flow configuration and status. You can delete flows one
   * at a time.
   *
   * @returns Success
   *
   * @throws {@link Flows.DeleteFlowError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAppflowError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteFlow(
    request: Flows.DeleteFlowRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Flows.DeleteFlowError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/delete-flow"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteFlowRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Flows.DeleteFlowError,
      },
      options,
    );
  }

  /**
   * Describe Flow
   *
   * @remarks
   * Provides a description of the specified flow.
   *
   * @returns Success
   *
   * @throws {@link Flows.DescribeFlowError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAppflowError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFlow(
    request: Flows.DescribeFlowRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeFlowResponse, Flows.DescribeFlowError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/describe-flow"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => describeFlowRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeFlowResponseSchema },
        errorFactory: Flows.DescribeFlowError,
      },
      options,
    );
  }

  /**
   * Describe Flow Execution Records
   *
   * @remarks
   * Fetches the execution history of the flow.
   *
   * @returns Success
   *
   * @throws {@link Flows.DescribeFlowExecutionRecordsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAppflowError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFlowExecutionRecords(
    request: Flows.DescribeFlowExecutionRecordsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeFlowExecutionRecordsResponse, Flows.DescribeFlowExecutionRecordsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/describe-flow-execution-records"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => describeFlowExecutionRecordsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeFlowExecutionRecordsResponseSchema },
        errorFactory: Flows.DescribeFlowExecutionRecordsError,
      },
      options,
    );
  }

  /**
   * List Flows
   *
   * @remarks
   * Lists all of the flows associated with your account.
   *
   * @returns Success
   *
   * @throws {@link Flows.ListFlowsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAppflowError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listFlows(
    request: Flows.ListFlowsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListFlowsResponse, Flows.ListFlowsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/list-flows"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => listFlowsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: listFlowsResponseSchema },
        errorFactory: Flows.ListFlowsError,
      },
      options,
    );
  }

  /**
   * Start Flow
   *
   * @remarks
   * Activates an existing flow. For on-demand flows, this operation runs the flow immediately. For
   * schedule and event-triggered flows, this operation activates the flow.
   *
   * @returns Success
   *
   * @throws {@link Flows.StartFlowError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAppflowError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startFlow(
    request: Flows.StartFlowRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<StartFlowResponse, Flows.StartFlowError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/start-flow"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => startFlowRequestSchema)) },
      },
      {
        success: { kind: "json", schema: startFlowResponseSchema },
        errorFactory: Flows.StartFlowError,
      },
      options,
    );
  }

  /**
   * Stop Flow
   *
   * @remarks
   * Deactivates the existing flow. For on-demand flows, this operation returns an
   * unsupportedOperationException error message. For schedule and event-triggered flows, this
   * operation deactivates the flow.
   *
   * @returns Success
   *
   * @throws {@link Flows.StopFlowError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAppflowError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopFlow(
    request: Flows.StopFlowRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<StopFlowResponse, Flows.StopFlowError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/stop-flow"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => stopFlowRequestSchema)) },
      },
      {
        success: { kind: "json", schema: stopFlowResponseSchema },
        errorFactory: Flows.StopFlowError,
      },
      options,
    );
  }

  /**
   * Update Flow
   *
   * @remarks
   * Updates an existing flow.
   *
   * @returns Success
   *
   * @throws {@link Flows.UpdateFlowError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAppflowError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateFlow(
    request: Flows.UpdateFlowRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateFlowResponse, Flows.UpdateFlowError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/update-flow"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateFlowRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateFlowResponseSchema },
        errorFactory: Flows.UpdateFlowError,
      },
      options,
    );
  }
}

export namespace Flows {
  export type CancelFlowExecutionsRequestParams = {
    body?: CancelFlowExecutionsRequest;
  };

  export class CancelFlowExecutionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelFlowExecutionsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateFlowRequestParams = {
    body?: CreateFlowRequest;
  };

  export class CreateFlowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"connectorAuthenticationException", ConnectorAuthenticationException>
      | Declared<"connectorServerException", ConnectorServerException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateFlowError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 401,
        kind: "connectorAuthenticationException",
        decode: { kind: "json", schema: connectorAuthenticationExceptionSchema },
      },
      {
        on: 400,
        kind: "connectorServerException",
        decode: { kind: "json", schema: connectorServerExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
    ];
  }

  export type DeleteFlowRequestParams = {
    body?: DeleteFlowRequest;
  };

  export class DeleteFlowError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFlowError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DescribeFlowRequestParams = {
    body?: DescribeFlowRequest;
  };

  export class DescribeFlowError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFlowError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DescribeFlowExecutionRecordsRequestParams = {
    body?: DescribeFlowExecutionRecordsRequest;
  };

  export class DescribeFlowExecutionRecordsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFlowExecutionRecordsError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListFlowsRequestParams = {
    body?: ListFlowsRequest;
  };

  export class ListFlowsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFlowsError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StartFlowRequestParams = {
    body?: StartFlowRequest;
  };

  export class StartFlowError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartFlowError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
    ];
  }

  export type StopFlowRequestParams = {
    body?: StopFlowRequest;
  };

  export class StopFlowError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"unsupportedOperationException", UnsupportedOperationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopFlowError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "unsupportedOperationException",
        decode: { kind: "json", schema: unsupportedOperationExceptionSchema },
      },
    ];
  }

  export type UpdateFlowRequestParams = {
    body?: UpdateFlowRequest;
  };

  export class UpdateFlowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"connectorAuthenticationException", ConnectorAuthenticationException>
      | Declared<"connectorServerException", ConnectorServerException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFlowError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 401,
        kind: "connectorAuthenticationException",
        decode: { kind: "json", schema: connectorAuthenticationExceptionSchema },
      },
      {
        on: 400,
        kind: "connectorServerException",
        decode: { kind: "json", schema: connectorServerExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
    ];
  }
}
