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
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  connectorAuthenticationExceptionSchema,
  type ConnectorAuthenticationException,
} from "../models/connector-authentication-exception.js";
import {
  connectorServerExceptionSchema,
  type ConnectorServerException,
} from "../models/connector-server-exception.js";
import {
  createConnectorProfileRequestSchema,
  type CreateConnectorProfileRequest,
} from "../models/create-connector-profile-request.js";
import {
  createConnectorProfileResponseSchema,
  type CreateConnectorProfileResponse,
} from "../models/create-connector-profile-response.js";
import {
  deleteConnectorProfileRequestSchema,
  type DeleteConnectorProfileRequest,
} from "../models/delete-connector-profile-request.js";
import {
  describeConnectorEntityRequestSchema,
  type DescribeConnectorEntityRequest,
} from "../models/describe-connector-entity-request.js";
import {
  describeConnectorEntityResponseSchema,
  type DescribeConnectorEntityResponse,
} from "../models/describe-connector-entity-response.js";
import {
  describeConnectorProfilesRequestSchema,
  type DescribeConnectorProfilesRequest,
} from "../models/describe-connector-profiles-request.js";
import {
  describeConnectorProfilesResponseSchema,
  type DescribeConnectorProfilesResponse,
} from "../models/describe-connector-profiles-response.js";
import {
  describeConnectorRequestSchema,
  type DescribeConnectorRequest,
} from "../models/describe-connector-request.js";
import {
  describeConnectorResponseSchema,
  type DescribeConnectorResponse,
} from "../models/describe-connector-response.js";
import {
  describeConnectorsRequestSchema,
  type DescribeConnectorsRequest,
} from "../models/describe-connectors-request.js";
import {
  describeConnectorsResponseSchema,
  type DescribeConnectorsResponse,
} from "../models/describe-connectors-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listConnectorEntitiesRequestSchema,
  type ListConnectorEntitiesRequest,
} from "../models/list-connector-entities-request.js";
import {
  listConnectorEntitiesResponseSchema,
  type ListConnectorEntitiesResponse,
} from "../models/list-connector-entities-response.js";
import {
  listConnectorsRequestSchema,
  type ListConnectorsRequest,
} from "../models/list-connectors-request.js";
import {
  listConnectorsResponseSchema,
  type ListConnectorsResponse,
} from "../models/list-connectors-response.js";
import {
  registerConnectorRequestSchema,
  type RegisterConnectorRequest,
} from "../models/register-connector-request.js";
import {
  registerConnectorResponseSchema,
  type RegisterConnectorResponse,
} from "../models/register-connector-response.js";
import {
  resetConnectorMetadataCacheRequestSchema,
  type ResetConnectorMetadataCacheRequest,
} from "../models/reset-connector-metadata-cache-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  unregisterConnectorRequestSchema,
  type UnregisterConnectorRequest,
} from "../models/unregister-connector-request.js";
import {
  updateConnectorProfileRequestSchema,
  type UpdateConnectorProfileRequest,
} from "../models/update-connector-profile-request.js";
import {
  updateConnectorProfileResponseSchema,
  type UpdateConnectorProfileResponse,
} from "../models/update-connector-profile-response.js";
import {
  updateConnectorRegistrationRequestSchema,
  type UpdateConnectorRegistrationRequest,
} from "../models/update-connector-registration-request.js";
import {
  updateConnectorRegistrationResponseSchema,
  type UpdateConnectorRegistrationResponse,
} from "../models/update-connector-registration-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Connectors {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Connector Profile
   *
   * @remarks
   * Creates a new connector profile associated with your Amazon Web Services account. There is a
   * soft quota of 100 connector profiles per Amazon Web Services account. If you need more
   * connector profiles than this quota allows, you can submit a request to the Amazon AppFlow team
   * through the Amazon AppFlow support channel. In each connector profile that you create, you can
   * provide the credentials and properties for only one connector.
   *
   * @returns Success
   *
   * @throws {@link Connectors.CreateConnectorProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAppflowError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createConnectorProfile(
    request: Connectors.CreateConnectorProfileRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreateConnectorProfileResponse, Connectors.CreateConnectorProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/create-connector-profile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createConnectorProfileRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createConnectorProfileResponseSchema },
        errorFactory: Connectors.CreateConnectorProfileError,
      },
      options,
    );
  }

  /**
   * Delete Connector Profile
   *
   * @remarks
   * Enables you to delete an existing connector profile.
   *
   * @returns Success
   *
   * @throws {@link Connectors.DeleteConnectorProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAppflowError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteConnectorProfile(
    request: Connectors.DeleteConnectorProfileRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Connectors.DeleteConnectorProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/delete-connector-profile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteConnectorProfileRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Connectors.DeleteConnectorProfileError,
      },
      options,
    );
  }

  /**
   * Describe Connector
   *
   * @remarks
   * Describes the given custom connector registered in your Amazon Web Services account. This API
   * can be used for custom connectors that are registered in your account and also for Amazon
   * authored connectors.
   *
   * @returns Success
   *
   * @throws {@link Connectors.DescribeConnectorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAppflowError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeConnector(
    request: Connectors.DescribeConnectorRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeConnectorResponse, Connectors.DescribeConnectorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/describe-connector"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => describeConnectorRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeConnectorResponseSchema },
        errorFactory: Connectors.DescribeConnectorError,
      },
      options,
    );
  }

  /**
   * Describe Connector Entity
   *
   * @remarks
   * Provides details regarding the entity used with the connector, with a description of the data
   * model for each field in that entity.
   *
   * @returns Success
   *
   * @throws {@link Connectors.DescribeConnectorEntityError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAppflowError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeConnectorEntity(
    request: Connectors.DescribeConnectorEntityRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeConnectorEntityResponse, Connectors.DescribeConnectorEntityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/describe-connector-entity"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => describeConnectorEntityRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeConnectorEntityResponseSchema },
        errorFactory: Connectors.DescribeConnectorEntityError,
      },
      options,
    );
  }

  /**
   * Describe Connector Profiles
   *
   * @remarks
   * Returns a list of connector-profile details matching the provided connector-profile names and
   * connector-types. Both input lists are optional, and you can use them to filter the result. If
   * no names or connector-types are provided, returns all connector profiles in a paginated form.
   * If there is no match, this operation returns an empty list.
   *
   * @returns Success
   *
   * @throws {@link Connectors.DescribeConnectorProfilesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAppflowError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeConnectorProfiles(
    request: Connectors.DescribeConnectorProfilesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeConnectorProfilesResponse, Connectors.DescribeConnectorProfilesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/describe-connector-profiles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => describeConnectorProfilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeConnectorProfilesResponseSchema },
        errorFactory: Connectors.DescribeConnectorProfilesError,
      },
      options,
    );
  }

  /**
   * Describe Connectors
   *
   * @remarks
   * Describes the connectors vended by Amazon AppFlow for specified connector types. If you don't
   * specify a connector type, this operation describes all connectors vended by Amazon AppFlow. If
   * there are more connectors than can be returned in one page, the response contains a nextToken
   * object, which can be be passed in to the next call to the DescribeConnectors API operation to
   * retrieve the next page.
   *
   * @returns Success
   *
   * @throws {@link Connectors.DescribeConnectorsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAppflowError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeConnectors(
    request: Connectors.DescribeConnectorsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeConnectorsResponse, Connectors.DescribeConnectorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/describe-connectors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => describeConnectorsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeConnectorsResponseSchema },
        errorFactory: Connectors.DescribeConnectorsError,
      },
      options,
    );
  }

  /**
   * List Connector Entities
   *
   * @remarks
   * Returns the list of available connector entities supported by Amazon AppFlow. For example, you
   * can query Salesforce for Account and Opportunity entities, or query ServiceNow for the Incident
   * entity.
   *
   * @returns Success
   *
   * @throws {@link Connectors.ListConnectorEntitiesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAppflowError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listConnectorEntities(
    request: Connectors.ListConnectorEntitiesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListConnectorEntitiesResponse, Connectors.ListConnectorEntitiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/list-connector-entities"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listConnectorEntitiesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listConnectorEntitiesResponseSchema },
        errorFactory: Connectors.ListConnectorEntitiesError,
      },
      options,
    );
  }

  /**
   * List Connectors
   *
   * @remarks
   * Returns the list of all registered custom connectors in your Amazon Web Services account. This
   * API lists only custom connectors registered in this account, not the Amazon Web Services
   * authored connectors.
   *
   * @returns Success
   *
   * @throws {@link Connectors.ListConnectorsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAppflowError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listConnectors(
    request: Connectors.ListConnectorsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListConnectorsResponse, Connectors.ListConnectorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/list-connectors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listConnectorsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listConnectorsResponseSchema },
        errorFactory: Connectors.ListConnectorsError,
      },
      options,
    );
  }

  /**
   * Register Connector
   *
   * @remarks
   * Registers a new custom connector with your Amazon Web Services account. Before you can register
   * the connector, you must deploy the associated AWS lambda function in your account.
   *
   * @returns Success
   *
   * @throws {@link Connectors.RegisterConnectorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAppflowError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  registerConnector(
    request: Connectors.RegisterConnectorRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<RegisterConnectorResponse, Connectors.RegisterConnectorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/register-connector"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => registerConnectorRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: registerConnectorResponseSchema },
        errorFactory: Connectors.RegisterConnectorError,
      },
      options,
    );
  }

  /**
   * Reset Connector Metadata Cache
   *
   * @remarks
   * Resets metadata about your connector entities that Amazon AppFlow stored in its cache. Use this
   * action when you want Amazon AppFlow to return the latest information about the data that you
   * have in a source application. Amazon AppFlow returns metadata about your entities when you use
   * the ListConnectorEntities or DescribeConnectorEntities actions. Following these actions, Amazon
   * AppFlow caches the metadata to reduce the number of API requests that it must send to the
   * source application. Amazon AppFlow automatically resets the cache once every hour, but you can
   * use this action when you want to get the latest metadata right away.
   *
   * @returns Success
   *
   * @throws {@link Connectors.ResetConnectorMetadataCacheError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAppflowError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resetConnectorMetadataCache(
    request: Connectors.ResetConnectorMetadataCacheRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Connectors.ResetConnectorMetadataCacheError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/reset-connector-metadata-cache"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => resetConnectorMetadataCacheRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Connectors.ResetConnectorMetadataCacheError,
      },
      options,
    );
  }

  /**
   * Unregister Connector
   *
   * @remarks
   * Unregisters the custom connector registered in your account that matches the connector label
   * provided in the request.
   *
   * @returns Success
   *
   * @throws {@link Connectors.UnregisterConnectorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAppflowError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  unregisterConnector(
    request: Connectors.UnregisterConnectorRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Connectors.UnregisterConnectorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/unregister-connector"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => unregisterConnectorRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Connectors.UnregisterConnectorError,
      },
      options,
    );
  }

  /**
   * Update Connector Profile
   *
   * @remarks
   * Updates a given connector profile associated with your account.
   *
   * @returns Success
   *
   * @throws {@link Connectors.UpdateConnectorProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAppflowError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateConnectorProfile(
    request: Connectors.UpdateConnectorProfileRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateConnectorProfileResponse, Connectors.UpdateConnectorProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/update-connector-profile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateConnectorProfileRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateConnectorProfileResponseSchema },
        errorFactory: Connectors.UpdateConnectorProfileError,
      },
      options,
    );
  }

  /**
   * Update Connector Registration
   *
   * @remarks
   * Updates a custom connector that you've previously registered. This operation updates the
   * connector with one of the following: The latest version of the AWS Lambda function that's
   * assigned to the connector A new AWS Lambda function that you specify
   *
   * @returns Success
   *
   * @throws {@link Connectors.UpdateConnectorRegistrationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAppflowError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateConnectorRegistration(
    request: Connectors.UpdateConnectorRegistrationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateConnectorRegistrationResponse, Connectors.UpdateConnectorRegistrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/update-connector-registration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateConnectorRegistrationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateConnectorRegistrationResponseSchema },
        errorFactory: Connectors.UpdateConnectorRegistrationError,
      },
      options,
    );
  }
}

export namespace Connectors {
  export type CreateConnectorProfileRequestParams = {
    body?: CreateConnectorProfileRequest;
  };

  export class CreateConnectorProfileError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"connectorAuthenticationException", ConnectorAuthenticationException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateConnectorProfileError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 401,
        kind: "connectorAuthenticationException",
        decode: { kind: "json", schema: connectorAuthenticationExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteConnectorProfileRequestParams = {
    body?: DeleteConnectorProfileRequest;
  };

  export class DeleteConnectorProfileError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConnectorProfileError> = [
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

  export type DescribeConnectorRequestParams = {
    body?: DescribeConnectorRequest;
  };

  export class DescribeConnectorError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeConnectorError> = [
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

  export type DescribeConnectorEntityRequestParams = {
    body?: DescribeConnectorEntityRequest;
  };

  export class DescribeConnectorEntityError extends ApiError {
    declare readonly payload:
      | Declared<"connectorAuthenticationException", ConnectorAuthenticationException>
      | Declared<"connectorServerException", ConnectorServerException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeConnectorEntityError> = [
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
    ];
  }

  export type DescribeConnectorProfilesRequestParams = {
    body?: DescribeConnectorProfilesRequest;
  };

  export class DescribeConnectorProfilesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeConnectorProfilesError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DescribeConnectorsRequestParams = {
    body?: DescribeConnectorsRequest;
  };

  export class DescribeConnectorsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeConnectorsError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListConnectorEntitiesRequestParams = {
    body?: ListConnectorEntitiesRequest;
  };

  export class ListConnectorEntitiesError extends ApiError {
    declare readonly payload:
      | Declared<"connectorAuthenticationException", ConnectorAuthenticationException>
      | Declared<"connectorServerException", ConnectorServerException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListConnectorEntitiesError> = [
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
    ];
  }

  export type ListConnectorsRequestParams = {
    body?: ListConnectorsRequest;
  };

  export class ListConnectorsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListConnectorsError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type RegisterConnectorRequestParams = {
    body?: RegisterConnectorRequest;
  };

  export class RegisterConnectorError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"connectorAuthenticationException", ConnectorAuthenticationException>
      | Declared<"connectorServerException", ConnectorServerException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterConnectorError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ResetConnectorMetadataCacheRequestParams = {
    body?: ResetConnectorMetadataCacheRequest;
  };

  export class ResetConnectorMetadataCacheError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResetConnectorMetadataCacheError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UnregisterConnectorRequestParams = {
    body?: UnregisterConnectorRequest;
  };

  export class UnregisterConnectorError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UnregisterConnectorError> = [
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

  export type UpdateConnectorProfileRequestParams = {
    body?: UpdateConnectorProfileRequest;
  };

  export class UpdateConnectorProfileError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"connectorAuthenticationException", ConnectorAuthenticationException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateConnectorProfileError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 401,
        kind: "connectorAuthenticationException",
        decode: { kind: "json", schema: connectorAuthenticationExceptionSchema },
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateConnectorRegistrationRequestParams = {
    body?: UpdateConnectorRegistrationRequest;
  };

  export class UpdateConnectorRegistrationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"connectorAuthenticationException", ConnectorAuthenticationException>
      | Declared<"connectorServerException", ConnectorServerException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateConnectorRegistrationError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
