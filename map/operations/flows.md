<!-- Generated file — do not edit; regenerated with the SDK. -->

# Flows — operations

Accessor: `client.flows` · Source: `src/resources/flows.ts` · 9 operations · Request and error types: namespace `Flows`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-appflow`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelFlowExecutions

- **Signature**: `cancelFlowExecutions(request?: Flows.CancelFlowExecutionsRequestParams, options?: RequestOptions): ApiPromise<CancelFlowExecutionsResponse, Flows.CancelFlowExecutionsError>`
- **Wire**: `POST /cancel-flow-executions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelFlowExecutionsResponse`
- **Error**: `AmazonAppflowError` with `kind: "api"`, an instance of `Flows.CancelFlowExecutionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.CancelFlowExecutionsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CancelFlowExecutionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CancelFlowExecutionsRequest` | `cancelFlowExecutionsRequestSchema` | `src/models/cancel-flow-executions-request.ts` |
| `CancelFlowExecutionsResponse` | `cancelFlowExecutionsResponseSchema` | `src/models/cancel-flow-executions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createFlow

- **Signature**: `createFlow(request?: Flows.CreateFlowRequestParams, options?: RequestOptions): ApiPromise<CreateFlowResponse, Flows.CreateFlowError>`
- **Wire**: `POST /create-flow`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateFlowResponse`
- **Error**: `AmazonAppflowError` with `kind: "api"`, an instance of `Flows.CreateFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"connectorAuthenticationException"` [401] `ConnectorAuthenticationException` · `"connectorServerException"` [400] `ConnectorServerException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.CreateFlowRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateFlowRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateFlowRequest` | `createFlowRequestSchema` | `src/models/create-flow-request.ts` |
| `CreateFlowResponse` | `createFlowResponseSchema` | `src/models/create-flow-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ConnectorAuthenticationException` | `connectorAuthenticationExceptionSchema` | `src/models/connector-authentication-exception.ts` |
| `ConnectorServerException` | `connectorServerExceptionSchema` | `src/models/connector-server-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |

### deleteFlow

- **Signature**: `deleteFlow(request?: Flows.DeleteFlowRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Flows.DeleteFlowError>`
- **Wire**: `POST /delete-flow`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonAppflowError` with `kind: "api"`, an instance of `Flows.DeleteFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.DeleteFlowRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteFlowRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteFlowRequest` | `deleteFlowRequestSchema` | `src/models/delete-flow-request.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### describeFlow

- **Signature**: `describeFlow(request?: Flows.DescribeFlowRequestParams, options?: RequestOptions): ApiPromise<DescribeFlowResponse, Flows.DescribeFlowError>`
- **Wire**: `POST /describe-flow`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeFlowResponse`
- **Error**: `AmazonAppflowError` with `kind: "api"`, an instance of `Flows.DescribeFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.DescribeFlowRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DescribeFlowRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeFlowRequest` | `describeFlowRequestSchema` | `src/models/describe-flow-request.ts` |
| `DescribeFlowResponse` | `describeFlowResponseSchema` | `src/models/describe-flow-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### describeFlowExecutionRecords

- **Signature**: `describeFlowExecutionRecords(request?: Flows.DescribeFlowExecutionRecordsRequestParams, options?: RequestOptions): ApiPromise<DescribeFlowExecutionRecordsResponse, Flows.DescribeFlowExecutionRecordsError>`
- **Wire**: `POST /describe-flow-execution-records`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeFlowExecutionRecordsResponse`
- **Error**: `AmazonAppflowError` with `kind: "api"`, an instance of `Flows.DescribeFlowExecutionRecordsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.DescribeFlowExecutionRecordsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DescribeFlowExecutionRecordsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeFlowExecutionRecordsRequest` | `describeFlowExecutionRecordsRequestSchema` | `src/models/describe-flow-execution-records-request.ts` |
| `DescribeFlowExecutionRecordsResponse` | `describeFlowExecutionRecordsResponseSchema` | `src/models/describe-flow-execution-records-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listFlows

- **Signature**: `listFlows(request?: Flows.ListFlowsRequestParams, options?: RequestOptions): ApiPromise<ListFlowsResponse, Flows.ListFlowsError>`
- **Wire**: `POST /list-flows`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListFlowsResponse`
- **Error**: `AmazonAppflowError` with `kind: "api"`, an instance of `Flows.ListFlowsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.ListFlowsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListFlowsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListFlowsRequest` | `listFlowsRequestSchema` | `src/models/list-flows-request.ts` |
| `ListFlowsResponse` | `listFlowsResponseSchema` | `src/models/list-flows-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startFlow

- **Signature**: `startFlow(request?: Flows.StartFlowRequestParams, options?: RequestOptions): ApiPromise<StartFlowResponse, Flows.StartFlowError>`
- **Wire**: `POST /start-flow`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartFlowResponse`
- **Error**: `AmazonAppflowError` with `kind: "api"`, an instance of `Flows.StartFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.StartFlowRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `StartFlowRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StartFlowRequest` | `startFlowRequestSchema` | `src/models/start-flow-request.ts` |
| `StartFlowResponse` | `startFlowResponseSchema` | `src/models/start-flow-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |

### stopFlow

- **Signature**: `stopFlow(request?: Flows.StopFlowRequestParams, options?: RequestOptions): ApiPromise<StopFlowResponse, Flows.StopFlowError>`
- **Wire**: `POST /stop-flow`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopFlowResponse`
- **Error**: `AmazonAppflowError` with `kind: "api"`, an instance of `Flows.StopFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"unsupportedOperationException"` [400] `UnsupportedOperationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.StopFlowRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `StopFlowRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StopFlowRequest` | `stopFlowRequestSchema` | `src/models/stop-flow-request.ts` |
| `StopFlowResponse` | `stopFlowResponseSchema` | `src/models/stop-flow-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `UnsupportedOperationException` | `unsupportedOperationExceptionSchema` | `src/models/unsupported-operation-exception.ts` |

### updateFlow

- **Signature**: `updateFlow(request?: Flows.UpdateFlowRequestParams, options?: RequestOptions): ApiPromise<UpdateFlowResponse, Flows.UpdateFlowError>`
- **Wire**: `POST /update-flow`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateFlowResponse`
- **Error**: `AmazonAppflowError` with `kind: "api"`, an instance of `Flows.UpdateFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"connectorAuthenticationException"` [401] `ConnectorAuthenticationException` · `"connectorServerException"` [400] `ConnectorServerException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.UpdateFlowRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateFlowRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateFlowRequest` | `updateFlowRequestSchema` | `src/models/update-flow-request.ts` |
| `UpdateFlowResponse` | `updateFlowResponseSchema` | `src/models/update-flow-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ConnectorAuthenticationException` | `connectorAuthenticationExceptionSchema` | `src/models/connector-authentication-exception.ts` |
| `ConnectorServerException` | `connectorServerExceptionSchema` | `src/models/connector-server-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |

