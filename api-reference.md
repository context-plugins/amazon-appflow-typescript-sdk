# Reference

> Source: [AmazonAppflowClient](src/client.ts)

## Connectors

> Source: [Connectors](src/resources/connectors.ts)

<details>
<summary><code>createConnectorProfile(request?: Connectors.CreateConnectorProfileRequestParams, options?: RequestOptions): ApiPromise&lt;CreateConnectorProfileResponse, Connectors.CreateConnectorProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new connector profile associated with your Amazon Web Services account. There is a soft quota of 100 connector profiles per Amazon Web Services account. If you need more connector profiles than this quota allows, you can submit a request to the Amazon AppFlow team through the Amazon AppFlow support channel. In each connector profile that you create, you can provide the credentials and properties for only one connector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connectors.createConnectorProfile();
  // TODO: Handle 'response' of type CreateConnectorProfileResponse
} catch (err) {
  // TODO: Handle 'err' of type Connectors.CreateConnectorProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectors.createConnectorProfile().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateConnectorProfileResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateConnectorProfileRequest](src/models/create-connector-profile-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectors.createConnectorProfile(request)`

- **OnSuccess**: <code>[CreateConnectorProfileResponse](src/models/create-connector-profile-response.ts)</code>
- **OnError**: throws <code>[Connectors.CreateConnectorProfileError](src/resources/connectors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectors.createConnectorProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateConnectorProfileResponse, Connectors.CreateConnectorProfileError&gt;</code>, with `result.value` of type <code>[CreateConnectorProfileResponse](src/models/create-connector-profile-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteConnectorProfile(request?: Connectors.DeleteConnectorProfileRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Connectors.DeleteConnectorProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables you to delete an existing connector profile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connectors.deleteConnectorProfile();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Connectors.DeleteConnectorProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectors.deleteConnectorProfile().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteConnectorProfileRequest](src/models/delete-connector-profile-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectors.deleteConnectorProfile(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Connectors.DeleteConnectorProfileError](src/resources/connectors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectors.deleteConnectorProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Connectors.DeleteConnectorProfileError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeConnector(request?: Connectors.DescribeConnectorRequestParams, options?: RequestOptions): ApiPromise&lt;DescribeConnectorResponse, Connectors.DescribeConnectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the given custom connector registered in your Amazon Web Services account. This API can be used for custom connectors that are registered in your account and also for Amazon authored connectors.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connectors.describeConnector();
  // TODO: Handle 'response' of type DescribeConnectorResponse
} catch (err) {
  // TODO: Handle 'err' of type Connectors.DescribeConnectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectors.describeConnector().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeConnectorResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DescribeConnectorRequest](src/models/describe-connector-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectors.describeConnector(request)`

- **OnSuccess**: <code>[DescribeConnectorResponse](src/models/describe-connector-response.ts)</code>
- **OnError**: throws <code>[Connectors.DescribeConnectorError](src/resources/connectors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectors.describeConnector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeConnectorResponse, Connectors.DescribeConnectorError&gt;</code>, with `result.value` of type <code>[DescribeConnectorResponse](src/models/describe-connector-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeConnectorEntity(request?: Connectors.DescribeConnectorEntityRequestParams, options?: RequestOptions): ApiPromise&lt;DescribeConnectorEntityResponse, Connectors.DescribeConnectorEntityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides details regarding the entity used with the connector, with a description of the data model for each field in that entity.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connectors.describeConnectorEntity();
  // TODO: Handle 'response' of type DescribeConnectorEntityResponse
} catch (err) {
  // TODO: Handle 'err' of type Connectors.DescribeConnectorEntityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectors.describeConnectorEntity().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeConnectorEntityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DescribeConnectorEntityRequest](src/models/describe-connector-entity-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectors.describeConnectorEntity(request)`

- **OnSuccess**: <code>[DescribeConnectorEntityResponse](src/models/describe-connector-entity-response.ts)</code>
- **OnError**: throws <code>[Connectors.DescribeConnectorEntityError](src/resources/connectors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectors.describeConnectorEntity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeConnectorEntityResponse, Connectors.DescribeConnectorEntityError&gt;</code>, with `result.value` of type <code>[DescribeConnectorEntityResponse](src/models/describe-connector-entity-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeConnectorProfiles(request?: Connectors.DescribeConnectorProfilesRequestParams, options?: RequestOptions): ApiPromise&lt;DescribeConnectorProfilesResponse, Connectors.DescribeConnectorProfilesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of connector-profile details matching the provided connector-profile names and connector-types. Both input lists are optional, and you can use them to filter the result. If no names or connector-types are provided, returns all connector profiles in a paginated form. If there is no match, this operation returns an empty list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connectors.describeConnectorProfiles();
  // TODO: Handle 'response' of type DescribeConnectorProfilesResponse
} catch (err) {
  // TODO: Handle 'err' of type Connectors.DescribeConnectorProfilesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectors.describeConnectorProfiles().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeConnectorProfilesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DescribeConnectorProfilesRequest](src/models/describe-connector-profiles-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectors.describeConnectorProfiles(request)`

- **OnSuccess**: <code>[DescribeConnectorProfilesResponse](src/models/describe-connector-profiles-response.ts)</code>
- **OnError**: throws <code>[Connectors.DescribeConnectorProfilesError](src/resources/connectors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectors.describeConnectorProfiles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeConnectorProfilesResponse, Connectors.DescribeConnectorProfilesError&gt;</code>, with `result.value` of type <code>[DescribeConnectorProfilesResponse](src/models/describe-connector-profiles-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeConnectors(request?: Connectors.DescribeConnectorsRequestParams, options?: RequestOptions): ApiPromise&lt;DescribeConnectorsResponse, Connectors.DescribeConnectorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the connectors vended by Amazon AppFlow for specified connector types. If you don't specify a connector type, this operation describes all connectors vended by Amazon AppFlow. If there are more connectors than can be returned in one page, the response contains a nextToken object, which can be be passed in to the next call to the DescribeConnectors API operation to retrieve the next page.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connectors.describeConnectors();
  // TODO: Handle 'response' of type DescribeConnectorsResponse
} catch (err) {
  // TODO: Handle 'err' of type Connectors.DescribeConnectorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectors.describeConnectors().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeConnectorsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DescribeConnectorsRequest](src/models/describe-connectors-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectors.describeConnectors(request)`

- **OnSuccess**: <code>[DescribeConnectorsResponse](src/models/describe-connectors-response.ts)</code>
- **OnError**: throws <code>[Connectors.DescribeConnectorsError](src/resources/connectors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectors.describeConnectors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeConnectorsResponse, Connectors.DescribeConnectorsError&gt;</code>, with `result.value` of type <code>[DescribeConnectorsResponse](src/models/describe-connectors-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listConnectorEntities(request?: Connectors.ListConnectorEntitiesRequestParams, options?: RequestOptions): ApiPromise&lt;ListConnectorEntitiesResponse, Connectors.ListConnectorEntitiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the list of available connector entities supported by Amazon AppFlow. For example, you can query Salesforce for Account and Opportunity entities, or query ServiceNow for the Incident entity.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connectors.listConnectorEntities();
  // TODO: Handle 'response' of type ListConnectorEntitiesResponse
} catch (err) {
  // TODO: Handle 'err' of type Connectors.ListConnectorEntitiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectors.listConnectorEntities().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListConnectorEntitiesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListConnectorEntitiesRequest](src/models/list-connector-entities-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectors.listConnectorEntities(request)`

- **OnSuccess**: <code>[ListConnectorEntitiesResponse](src/models/list-connector-entities-response.ts)</code>
- **OnError**: throws <code>[Connectors.ListConnectorEntitiesError](src/resources/connectors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectors.listConnectorEntities(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListConnectorEntitiesResponse, Connectors.ListConnectorEntitiesError&gt;</code>, with `result.value` of type <code>[ListConnectorEntitiesResponse](src/models/list-connector-entities-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listConnectors(request?: Connectors.ListConnectorsRequestParams, options?: RequestOptions): ApiPromise&lt;ListConnectorsResponse, Connectors.ListConnectorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the list of all registered custom connectors in your Amazon Web Services account. This API lists only custom connectors registered in this account, not the Amazon Web Services authored connectors.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connectors.listConnectors();
  // TODO: Handle 'response' of type ListConnectorsResponse
} catch (err) {
  // TODO: Handle 'err' of type Connectors.ListConnectorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectors.listConnectors().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListConnectorsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListConnectorsRequest](src/models/list-connectors-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectors.listConnectors(request)`

- **OnSuccess**: <code>[ListConnectorsResponse](src/models/list-connectors-response.ts)</code>
- **OnError**: throws <code>[Connectors.ListConnectorsError](src/resources/connectors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectors.listConnectors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListConnectorsResponse, Connectors.ListConnectorsError&gt;</code>, with `result.value` of type <code>[ListConnectorsResponse](src/models/list-connectors-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerConnector(request?: Connectors.RegisterConnectorRequestParams, options?: RequestOptions): ApiPromise&lt;RegisterConnectorResponse, Connectors.RegisterConnectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Registers a new custom connector with your Amazon Web Services account. Before you can register the connector, you must deploy the associated AWS lambda function in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connectors.registerConnector();
  // TODO: Handle 'response' of type RegisterConnectorResponse
} catch (err) {
  // TODO: Handle 'err' of type Connectors.RegisterConnectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectors.registerConnector().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RegisterConnectorResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RegisterConnectorRequest](src/models/register-connector-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectors.registerConnector(request)`

- **OnSuccess**: <code>[RegisterConnectorResponse](src/models/register-connector-response.ts)</code>
- **OnError**: throws <code>[Connectors.RegisterConnectorError](src/resources/connectors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectors.registerConnector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RegisterConnectorResponse, Connectors.RegisterConnectorError&gt;</code>, with `result.value` of type <code>[RegisterConnectorResponse](src/models/register-connector-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resetConnectorMetadataCache(request?: Connectors.ResetConnectorMetadataCacheRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Connectors.ResetConnectorMetadataCacheError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Resets metadata about your connector entities that Amazon AppFlow stored in its cache. Use this action when you want Amazon AppFlow to return the latest information about the data that you have in a source application. Amazon AppFlow returns metadata about your entities when you use the ListConnectorEntities or DescribeConnectorEntities actions. Following these actions, Amazon AppFlow caches the metadata to reduce the number of API requests that it must send to the source application. Amazon AppFlow automatically resets the cache once every hour, but you can use this action when you want to get the latest metadata right away.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connectors.resetConnectorMetadataCache();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Connectors.ResetConnectorMetadataCacheError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectors.resetConnectorMetadataCache().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ResetConnectorMetadataCacheRequest](src/models/reset-connector-metadata-cache-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectors.resetConnectorMetadataCache(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Connectors.ResetConnectorMetadataCacheError](src/resources/connectors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectors.resetConnectorMetadataCache(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Connectors.ResetConnectorMetadataCacheError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>unregisterConnector(request?: Connectors.UnregisterConnectorRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Connectors.UnregisterConnectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Unregisters the custom connector registered in your account that matches the connector label provided in the request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connectors.unregisterConnector();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Connectors.UnregisterConnectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectors.unregisterConnector().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UnregisterConnectorRequest](src/models/unregister-connector-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectors.unregisterConnector(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Connectors.UnregisterConnectorError](src/resources/connectors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectors.unregisterConnector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Connectors.UnregisterConnectorError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateConnectorProfile(request?: Connectors.UpdateConnectorProfileRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateConnectorProfileResponse, Connectors.UpdateConnectorProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a given connector profile associated with your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connectors.updateConnectorProfile();
  // TODO: Handle 'response' of type UpdateConnectorProfileResponse
} catch (err) {
  // TODO: Handle 'err' of type Connectors.UpdateConnectorProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectors.updateConnectorProfile().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateConnectorProfileResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateConnectorProfileRequest](src/models/update-connector-profile-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectors.updateConnectorProfile(request)`

- **OnSuccess**: <code>[UpdateConnectorProfileResponse](src/models/update-connector-profile-response.ts)</code>
- **OnError**: throws <code>[Connectors.UpdateConnectorProfileError](src/resources/connectors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectors.updateConnectorProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateConnectorProfileResponse, Connectors.UpdateConnectorProfileError&gt;</code>, with `result.value` of type <code>[UpdateConnectorProfileResponse](src/models/update-connector-profile-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateConnectorRegistration(request?: Connectors.UpdateConnectorRegistrationRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateConnectorRegistrationResponse, Connectors.UpdateConnectorRegistrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a custom connector that you've previously registered. This operation updates the connector with one of the following: The latest version of the AWS Lambda function that's assigned to the connector A new AWS Lambda function that you specify

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connectors.updateConnectorRegistration();
  // TODO: Handle 'response' of type UpdateConnectorRegistrationResponse
} catch (err) {
  // TODO: Handle 'err' of type Connectors.UpdateConnectorRegistrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectors.updateConnectorRegistration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateConnectorRegistrationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateConnectorRegistrationRequest](src/models/update-connector-registration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectors.updateConnectorRegistration(request)`

- **OnSuccess**: <code>[UpdateConnectorRegistrationResponse](src/models/update-connector-registration-response.ts)</code>
- **OnError**: throws <code>[Connectors.UpdateConnectorRegistrationError](src/resources/connectors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectors.updateConnectorRegistration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateConnectorRegistrationResponse, Connectors.UpdateConnectorRegistrationError&gt;</code>, with `result.value` of type <code>[UpdateConnectorRegistrationResponse](src/models/update-connector-registration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Flows

> Source: [Flows](src/resources/flows.ts)

<details>
<summary><code>cancelFlowExecutions(request?: Flows.CancelFlowExecutionsRequestParams, options?: RequestOptions): ApiPromise&lt;CancelFlowExecutionsResponse, Flows.CancelFlowExecutionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels active runs for a flow. You can cancel all of the active runs for a flow, or you can cancel specific runs by providing their IDs. You can cancel a flow run only when the run is in progress. You can't cancel a run that has already completed or failed. You also can't cancel a run that's scheduled to occur but hasn't started yet. To prevent a scheduled run, you can deactivate the flow with the StopFlow action. You cannot resume a run after you cancel it. When you send your request, the status for each run becomes CancelStarted. When the cancellation completes, the status becomes Canceled. When you cancel a run, you still incur charges for any data that the run already processed before the cancellation. If the run had already written some data to the flow destination, then that data remains in the destination. If you configured the flow to use a batch API (such as the Salesforce Bulk API 2.0), then the run will finish reading or writing its entire batch of data after the cancellation. For these operations, the data processing charges for Amazon AppFlow apply. For the pricing information, see Amazon AppFlow pricing.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.cancelFlowExecutions();
  // TODO: Handle 'response' of type CancelFlowExecutionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.CancelFlowExecutionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows.cancelFlowExecutions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelFlowExecutionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CancelFlowExecutionsRequest](src/models/cancel-flow-executions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.cancelFlowExecutions(request)`

- **OnSuccess**: <code>[CancelFlowExecutionsResponse](src/models/cancel-flow-executions-response.ts)</code>
- **OnError**: throws <code>[Flows.CancelFlowExecutionsError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.cancelFlowExecutions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelFlowExecutionsResponse, Flows.CancelFlowExecutionsError&gt;</code>, with `result.value` of type <code>[CancelFlowExecutionsResponse](src/models/cancel-flow-executions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createFlow(request?: Flows.CreateFlowRequestParams, options?: RequestOptions): ApiPromise&lt;CreateFlowResponse, Flows.CreateFlowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables your application to create a new flow using Amazon AppFlow. You must create a connector profile before calling this API. Please note that the Request Syntax below shows syntax for multiple destinations, however, you can only transfer data to one item in this list at a time. Amazon AppFlow does not currently support flows to multiple destinations at once.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.createFlow();
  // TODO: Handle 'response' of type CreateFlowResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.CreateFlowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows.createFlow().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateFlowResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateFlowRequest](src/models/create-flow-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.createFlow(request)`

- **OnSuccess**: <code>[CreateFlowResponse](src/models/create-flow-response.ts)</code>
- **OnError**: throws <code>[Flows.CreateFlowError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.createFlow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateFlowResponse, Flows.CreateFlowError&gt;</code>, with `result.value` of type <code>[CreateFlowResponse](src/models/create-flow-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteFlow(request?: Flows.DeleteFlowRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Flows.DeleteFlowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables your application to delete an existing flow. Before deleting the flow, Amazon AppFlow validates the request by checking the flow configuration and status. You can delete flows one at a time.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.deleteFlow();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Flows.DeleteFlowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows.deleteFlow().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteFlowRequest](src/models/delete-flow-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.deleteFlow(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Flows.DeleteFlowError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.deleteFlow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Flows.DeleteFlowError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFlow(request?: Flows.DescribeFlowRequestParams, options?: RequestOptions): ApiPromise&lt;DescribeFlowResponse, Flows.DescribeFlowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides a description of the specified flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.describeFlow();
  // TODO: Handle 'response' of type DescribeFlowResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.DescribeFlowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows.describeFlow().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeFlowResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DescribeFlowRequest](src/models/describe-flow-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.describeFlow(request)`

- **OnSuccess**: <code>[DescribeFlowResponse](src/models/describe-flow-response.ts)</code>
- **OnError**: throws <code>[Flows.DescribeFlowError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.describeFlow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeFlowResponse, Flows.DescribeFlowError&gt;</code>, with `result.value` of type <code>[DescribeFlowResponse](src/models/describe-flow-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFlowExecutionRecords(request?: Flows.DescribeFlowExecutionRecordsRequestParams, options?: RequestOptions): ApiPromise&lt;DescribeFlowExecutionRecordsResponse, Flows.DescribeFlowExecutionRecordsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fetches the execution history of the flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.describeFlowExecutionRecords();
  // TODO: Handle 'response' of type DescribeFlowExecutionRecordsResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.DescribeFlowExecutionRecordsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows.describeFlowExecutionRecords().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeFlowExecutionRecordsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DescribeFlowExecutionRecordsRequest](src/models/describe-flow-execution-records-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.describeFlowExecutionRecords(request)`

- **OnSuccess**: <code>[DescribeFlowExecutionRecordsResponse](src/models/describe-flow-execution-records-response.ts)</code>
- **OnError**: throws <code>[Flows.DescribeFlowExecutionRecordsError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.describeFlowExecutionRecords(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeFlowExecutionRecordsResponse, Flows.DescribeFlowExecutionRecordsError&gt;</code>, with `result.value` of type <code>[DescribeFlowExecutionRecordsResponse](src/models/describe-flow-execution-records-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFlows(request?: Flows.ListFlowsRequestParams, options?: RequestOptions): ApiPromise&lt;ListFlowsResponse, Flows.ListFlowsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all of the flows associated with your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.listFlows();
  // TODO: Handle 'response' of type ListFlowsResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.ListFlowsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows.listFlows().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListFlowsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListFlowsRequest](src/models/list-flows-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.listFlows(request)`

- **OnSuccess**: <code>[ListFlowsResponse](src/models/list-flows-response.ts)</code>
- **OnError**: throws <code>[Flows.ListFlowsError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.listFlows(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListFlowsResponse, Flows.ListFlowsError&gt;</code>, with `result.value` of type <code>[ListFlowsResponse](src/models/list-flows-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startFlow(request?: Flows.StartFlowRequestParams, options?: RequestOptions): ApiPromise&lt;StartFlowResponse, Flows.StartFlowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Activates an existing flow. For on-demand flows, this operation runs the flow immediately. For schedule and event-triggered flows, this operation activates the flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.startFlow();
  // TODO: Handle 'response' of type StartFlowResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.StartFlowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows.startFlow().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartFlowResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[StartFlowRequest](src/models/start-flow-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.startFlow(request)`

- **OnSuccess**: <code>[StartFlowResponse](src/models/start-flow-response.ts)</code>
- **OnError**: throws <code>[Flows.StartFlowError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.startFlow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartFlowResponse, Flows.StartFlowError&gt;</code>, with `result.value` of type <code>[StartFlowResponse](src/models/start-flow-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopFlow(request?: Flows.StopFlowRequestParams, options?: RequestOptions): ApiPromise&lt;StopFlowResponse, Flows.StopFlowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deactivates the existing flow. For on-demand flows, this operation returns an unsupportedOperationException error message. For schedule and event-triggered flows, this operation deactivates the flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.stopFlow();
  // TODO: Handle 'response' of type StopFlowResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.StopFlowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows.stopFlow().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StopFlowResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[StopFlowRequest](src/models/stop-flow-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.stopFlow(request)`

- **OnSuccess**: <code>[StopFlowResponse](src/models/stop-flow-response.ts)</code>
- **OnError**: throws <code>[Flows.StopFlowError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.stopFlow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StopFlowResponse, Flows.StopFlowError&gt;</code>, with `result.value` of type <code>[StopFlowResponse](src/models/stop-flow-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFlow(request?: Flows.UpdateFlowRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateFlowResponse, Flows.UpdateFlowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.updateFlow();
  // TODO: Handle 'response' of type UpdateFlowResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.UpdateFlowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows.updateFlow().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateFlowResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateFlowRequest](src/models/update-flow-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.updateFlow(request)`

- **OnSuccess**: <code>[UpdateFlowResponse](src/models/update-flow-response.ts)</code>
- **OnError**: throws <code>[Flows.UpdateFlowError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.updateFlow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateFlowResponse, Flows.UpdateFlowError&gt;</code>, with `result.value` of type <code>[UpdateFlowResponse](src/models/update-flow-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the tags that are associated with a specified flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the specified flow. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Applies a tag to the specified flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that you want to tag. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a tag from the specified flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that you want to untag. |
| <code>tagKeys</code> | <code>string[]</code> | The tag keys associated with the tag that you want to remove from your flow. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAppflowError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

