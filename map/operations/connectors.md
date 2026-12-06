<!-- Generated file — do not edit; regenerated with the SDK. -->

# Connectors — operations

Accessor: `client.connectors` · Source: `src/resources/connectors.ts` · 13 operations · Request and error types: namespace `Connectors`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-appflow`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createConnectorProfile

- **Signature**: `createConnectorProfile(request?: Connectors.CreateConnectorProfileRequestParams, options?: RequestOptions): ApiPromise<CreateConnectorProfileResponse, Connectors.CreateConnectorProfileError>`
- **Wire**: `POST /create-connector-profile`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateConnectorProfileResponse`
- **Error**: `AmazonAppflowError` with `kind: "api"`, an instance of `Connectors.CreateConnectorProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"connectorAuthenticationException"` [401] `ConnectorAuthenticationException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Connectors.CreateConnectorProfileRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateConnectorProfileRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateConnectorProfileRequest` | `createConnectorProfileRequestSchema` | `src/models/create-connector-profile-request.ts` |
| `CreateConnectorProfileResponse` | `createConnectorProfileResponseSchema` | `src/models/create-connector-profile-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ConnectorAuthenticationException` | `connectorAuthenticationExceptionSchema` | `src/models/connector-authentication-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteConnectorProfile

- **Signature**: `deleteConnectorProfile(request?: Connectors.DeleteConnectorProfileRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Connectors.DeleteConnectorProfileError>`
- **Wire**: `POST /delete-connector-profile`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonAppflowError` with `kind: "api"`, an instance of `Connectors.DeleteConnectorProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Connectors.DeleteConnectorProfileRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteConnectorProfileRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteConnectorProfileRequest` | `deleteConnectorProfileRequestSchema` | `src/models/delete-connector-profile-request.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### describeConnector

- **Signature**: `describeConnector(request?: Connectors.DescribeConnectorRequestParams, options?: RequestOptions): ApiPromise<DescribeConnectorResponse, Connectors.DescribeConnectorError>`
- **Wire**: `POST /describe-connector`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeConnectorResponse`
- **Error**: `AmazonAppflowError` with `kind: "api"`, an instance of `Connectors.DescribeConnectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Connectors.DescribeConnectorRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DescribeConnectorRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeConnectorRequest` | `describeConnectorRequestSchema` | `src/models/describe-connector-request.ts` |
| `DescribeConnectorResponse` | `describeConnectorResponseSchema` | `src/models/describe-connector-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeConnectorEntity

- **Signature**: `describeConnectorEntity(request?: Connectors.DescribeConnectorEntityRequestParams, options?: RequestOptions): ApiPromise<DescribeConnectorEntityResponse, Connectors.DescribeConnectorEntityError>`
- **Wire**: `POST /describe-connector-entity`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeConnectorEntityResponse`
- **Error**: `AmazonAppflowError` with `kind: "api"`, an instance of `Connectors.DescribeConnectorEntityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectorAuthenticationException"` [401] `ConnectorAuthenticationException` · `"connectorServerException"` [400] `ConnectorServerException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Connectors.DescribeConnectorEntityRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DescribeConnectorEntityRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeConnectorEntityRequest` | `describeConnectorEntityRequestSchema` | `src/models/describe-connector-entity-request.ts` |
| `DescribeConnectorEntityResponse` | `describeConnectorEntityResponseSchema` | `src/models/describe-connector-entity-response.ts` |
| `ConnectorAuthenticationException` | `connectorAuthenticationExceptionSchema` | `src/models/connector-authentication-exception.ts` |
| `ConnectorServerException` | `connectorServerExceptionSchema` | `src/models/connector-server-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### describeConnectorProfiles

- **Signature**: `describeConnectorProfiles(request?: Connectors.DescribeConnectorProfilesRequestParams, options?: RequestOptions): ApiPromise<DescribeConnectorProfilesResponse, Connectors.DescribeConnectorProfilesError>`
- **Wire**: `POST /describe-connector-profiles`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeConnectorProfilesResponse`
- **Error**: `AmazonAppflowError` with `kind: "api"`, an instance of `Connectors.DescribeConnectorProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Connectors.DescribeConnectorProfilesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DescribeConnectorProfilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeConnectorProfilesRequest` | `describeConnectorProfilesRequestSchema` | `src/models/describe-connector-profiles-request.ts` |
| `DescribeConnectorProfilesResponse` | `describeConnectorProfilesResponseSchema` | `src/models/describe-connector-profiles-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeConnectors

- **Signature**: `describeConnectors(request?: Connectors.DescribeConnectorsRequestParams, options?: RequestOptions): ApiPromise<DescribeConnectorsResponse, Connectors.DescribeConnectorsError>`
- **Wire**: `POST /describe-connectors`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeConnectorsResponse`
- **Error**: `AmazonAppflowError` with `kind: "api"`, an instance of `Connectors.DescribeConnectorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Connectors.DescribeConnectorsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DescribeConnectorsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeConnectorsRequest` | `describeConnectorsRequestSchema` | `src/models/describe-connectors-request.ts` |
| `DescribeConnectorsResponse` | `describeConnectorsResponseSchema` | `src/models/describe-connectors-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listConnectorEntities

- **Signature**: `listConnectorEntities(request?: Connectors.ListConnectorEntitiesRequestParams, options?: RequestOptions): ApiPromise<ListConnectorEntitiesResponse, Connectors.ListConnectorEntitiesError>`
- **Wire**: `POST /list-connector-entities`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListConnectorEntitiesResponse`
- **Error**: `AmazonAppflowError` with `kind: "api"`, an instance of `Connectors.ListConnectorEntitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectorAuthenticationException"` [401] `ConnectorAuthenticationException` · `"connectorServerException"` [400] `ConnectorServerException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Connectors.ListConnectorEntitiesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListConnectorEntitiesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListConnectorEntitiesRequest` | `listConnectorEntitiesRequestSchema` | `src/models/list-connector-entities-request.ts` |
| `ListConnectorEntitiesResponse` | `listConnectorEntitiesResponseSchema` | `src/models/list-connector-entities-response.ts` |
| `ConnectorAuthenticationException` | `connectorAuthenticationExceptionSchema` | `src/models/connector-authentication-exception.ts` |
| `ConnectorServerException` | `connectorServerExceptionSchema` | `src/models/connector-server-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listConnectors

- **Signature**: `listConnectors(request?: Connectors.ListConnectorsRequestParams, options?: RequestOptions): ApiPromise<ListConnectorsResponse, Connectors.ListConnectorsError>`
- **Wire**: `POST /list-connectors`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListConnectorsResponse`
- **Error**: `AmazonAppflowError` with `kind: "api"`, an instance of `Connectors.ListConnectorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Connectors.ListConnectorsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListConnectorsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListConnectorsRequest` | `listConnectorsRequestSchema` | `src/models/list-connectors-request.ts` |
| `ListConnectorsResponse` | `listConnectorsResponseSchema` | `src/models/list-connectors-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### registerConnector

- **Signature**: `registerConnector(request?: Connectors.RegisterConnectorRequestParams, options?: RequestOptions): ApiPromise<RegisterConnectorResponse, Connectors.RegisterConnectorError>`
- **Wire**: `POST /register-connector`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RegisterConnectorResponse`
- **Error**: `AmazonAppflowError` with `kind: "api"`, an instance of `Connectors.RegisterConnectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"connectorAuthenticationException"` [401] `ConnectorAuthenticationException` · `"connectorServerException"` [400] `ConnectorServerException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Connectors.RegisterConnectorRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RegisterConnectorRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RegisterConnectorRequest` | `registerConnectorRequestSchema` | `src/models/register-connector-request.ts` |
| `RegisterConnectorResponse` | `registerConnectorResponseSchema` | `src/models/register-connector-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ConnectorAuthenticationException` | `connectorAuthenticationExceptionSchema` | `src/models/connector-authentication-exception.ts` |
| `ConnectorServerException` | `connectorServerExceptionSchema` | `src/models/connector-server-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### resetConnectorMetadataCache

- **Signature**: `resetConnectorMetadataCache(request?: Connectors.ResetConnectorMetadataCacheRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Connectors.ResetConnectorMetadataCacheError>`
- **Wire**: `POST /reset-connector-metadata-cache`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonAppflowError` with `kind: "api"`, an instance of `Connectors.ResetConnectorMetadataCacheError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Connectors.ResetConnectorMetadataCacheRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ResetConnectorMetadataCacheRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResetConnectorMetadataCacheRequest` | `resetConnectorMetadataCacheRequestSchema` | `src/models/reset-connector-metadata-cache-request.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### unregisterConnector

- **Signature**: `unregisterConnector(request?: Connectors.UnregisterConnectorRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Connectors.UnregisterConnectorError>`
- **Wire**: `POST /unregister-connector`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonAppflowError` with `kind: "api"`, an instance of `Connectors.UnregisterConnectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Connectors.UnregisterConnectorRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UnregisterConnectorRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UnregisterConnectorRequest` | `unregisterConnectorRequestSchema` | `src/models/unregister-connector-request.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### updateConnectorProfile

- **Signature**: `updateConnectorProfile(request?: Connectors.UpdateConnectorProfileRequestParams, options?: RequestOptions): ApiPromise<UpdateConnectorProfileResponse, Connectors.UpdateConnectorProfileError>`
- **Wire**: `POST /update-connector-profile`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateConnectorProfileResponse`
- **Error**: `AmazonAppflowError` with `kind: "api"`, an instance of `Connectors.UpdateConnectorProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"connectorAuthenticationException"` [401] `ConnectorAuthenticationException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Connectors.UpdateConnectorProfileRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateConnectorProfileRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateConnectorProfileRequest` | `updateConnectorProfileRequestSchema` | `src/models/update-connector-profile-request.ts` |
| `UpdateConnectorProfileResponse` | `updateConnectorProfileResponseSchema` | `src/models/update-connector-profile-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ConnectorAuthenticationException` | `connectorAuthenticationExceptionSchema` | `src/models/connector-authentication-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateConnectorRegistration

- **Signature**: `updateConnectorRegistration(request?: Connectors.UpdateConnectorRegistrationRequestParams, options?: RequestOptions): ApiPromise<UpdateConnectorRegistrationResponse, Connectors.UpdateConnectorRegistrationError>`
- **Wire**: `POST /update-connector-registration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateConnectorRegistrationResponse`
- **Error**: `AmazonAppflowError` with `kind: "api"`, an instance of `Connectors.UpdateConnectorRegistrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"connectorAuthenticationException"` [401] `ConnectorAuthenticationException` · `"connectorServerException"` [400] `ConnectorServerException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Connectors.UpdateConnectorRegistrationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateConnectorRegistrationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateConnectorRegistrationRequest` | `updateConnectorRegistrationRequestSchema` | `src/models/update-connector-registration-request.ts` |
| `UpdateConnectorRegistrationResponse` | `updateConnectorRegistrationResponseSchema` | `src/models/update-connector-registration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ConnectorAuthenticationException` | `connectorAuthenticationExceptionSchema` | `src/models/connector-authentication-exception.ts` |
| `ConnectorServerException` | `connectorServerExceptionSchema` | `src/models/connector-server-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

