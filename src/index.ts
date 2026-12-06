export { AmazonAppflowClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { Connectors } from "./resources/connectors.js";
export { Flows } from "./resources/flows.js";
export { Tags } from "./resources/tags.js";

export { accessDeniedExceptionSchema, type AccessDeniedException } from "./models/access-denied-exception.js";
export {
  accessDeniedExceptionErrorSchema,
  type AccessDeniedExceptionError,
} from "./models/access-denied-exception-error.js";
export { aggregationConfigSchema, type AggregationConfig } from "./models/aggregation-config.js";
export { AggregationType, aggregationTypeSchema } from "./models/aggregation-type.js";
export { Amplitude, amplitudeSchema } from "./models/amplitude.js";
export {
  amplitudeConnectorProfileCredentialsSchema,
  type AmplitudeConnectorProfileCredentials,
} from "./models/amplitude-connector-profile-credentials.js";
export {
  amplitudeSourcePropertiesSchema,
  type AmplitudeSourceProperties,
} from "./models/amplitude-source-properties.js";
export { apiKeyCredentialsSchema, type ApiKeyCredentials } from "./models/api-key-credentials.js";
export { authParameterSchema, type AuthParameter } from "./models/auth-parameter.js";
export { authenticationConfigSchema, type AuthenticationConfig } from "./models/authentication-config.js";
export { AuthenticationType, authenticationTypeSchema } from "./models/authentication-type.js";
export {
  basicAuthCredentialsModelSchema,
  type BasicAuthCredentialsModel,
} from "./models/basic-auth-credentials-model.js";
export {
  cancelFlowExecutionsRequestSchema,
  type CancelFlowExecutionsRequest,
} from "./models/cancel-flow-executions-request.js";
export {
  cancelFlowExecutionsResponseSchema,
  type CancelFlowExecutionsResponse,
} from "./models/cancel-flow-executions-response.js";
export { CatalogType, catalogTypeSchema } from "./models/catalog-type.js";
export { conflictExceptionSchema, type ConflictException } from "./models/conflict-exception.js";
export {
  conflictExceptionErrorSchema,
  type ConflictExceptionError,
} from "./models/conflict-exception-error.js";
export { ConnectionMode, connectionModeSchema } from "./models/connection-mode.js";
export {
  ConnectionModeCreateConnectorProfileRequest,
  connectionModeCreateConnectorProfileRequestSchema,
} from "./models/connection-mode-create-connector-profile-request.js";
export {
  connectorAuthenticationExceptionSchema,
  type ConnectorAuthenticationException,
} from "./models/connector-authentication-exception.js";
export {
  connectorAuthenticationExceptionErrorSchema,
  type ConnectorAuthenticationExceptionError,
} from "./models/connector-authentication-exception-error.js";
export {
  connectorConfigurationSchema,
  type ConnectorConfiguration,
} from "./models/connector-configuration.js";
export { connectorDetailSchema, type ConnectorDetail } from "./models/connector-detail.js";
export { connectorEntitySchema, type ConnectorEntity } from "./models/connector-entity.js";
export { connectorEntityFieldSchema, type ConnectorEntityField } from "./models/connector-entity-field.js";
export { connectorMetadataSchema, type ConnectorMetadata } from "./models/connector-metadata.js";
export { connectorOAuthRequestSchema, type ConnectorOAuthRequest } from "./models/connector-oauth-request.js";
export { connectorOperatorSchema, type ConnectorOperator } from "./models/connector-operator.js";
export { connectorProfileSchema, type ConnectorProfile } from "./models/connector-profile.js";
export {
  connectorProfileConfigSchema,
  type ConnectorProfileConfig,
} from "./models/connector-profile-config.js";
export {
  connectorProfileCredentialsSchema,
  type ConnectorProfileCredentials,
} from "./models/connector-profile-credentials.js";
export {
  connectorProfilePropertiesSchema,
  type ConnectorProfileProperties,
} from "./models/connector-profile-properties.js";
export {
  connectorProvisioningConfigSchema,
  type ConnectorProvisioningConfig,
} from "./models/connector-provisioning-config.js";
export {
  ConnectorProvisioningType,
  connectorProvisioningTypeSchema,
} from "./models/connector-provisioning-type.js";
export {
  ConnectorProvisioningTypeConnectorDetail,
  connectorProvisioningTypeConnectorDetailSchema,
} from "./models/connector-provisioning-type-connector-detail.js";
export {
  ConnectorProvisioningTypeRegisterConnectorRequest,
  connectorProvisioningTypeRegisterConnectorRequestSchema,
} from "./models/connector-provisioning-type-register-connector-request.js";
export {
  connectorRuntimeSettingSchema,
  type ConnectorRuntimeSetting,
} from "./models/connector-runtime-setting.js";
export {
  connectorServerExceptionSchema,
  type ConnectorServerException,
} from "./models/connector-server-exception.js";
export {
  connectorServerExceptionErrorSchema,
  type ConnectorServerExceptionError,
} from "./models/connector-server-exception-error.js";
export { ConnectorType, connectorTypeSchema } from "./models/connector-type.js";
export {
  ConnectorTypeDescribeConnectorEntityRequest,
  connectorTypeDescribeConnectorEntityRequestSchema,
} from "./models/connector-type-describe-connector-entity-request.js";
export {
  ConnectorTypeDescribeConnectorRequest,
  connectorTypeDescribeConnectorRequestSchema,
} from "./models/connector-type-describe-connector-request.js";
export {
  ConnectorTypeDescribeConnectorsRequest,
  connectorTypeDescribeConnectorsRequestSchema,
} from "./models/connector-type-describe-connectors-request.js";
export {
  ConnectorTypeResetConnectorMetadataCacheRequest,
  connectorTypeResetConnectorMetadataCacheRequestSchema,
} from "./models/connector-type-reset-connector-metadata-cache-request.js";
export {
  ConnectorTypeVariantCpezpl,
  connectorTypeVariantCpezplSchema,
} from "./models/connector-type-variant-cpezpl.js";
export {
  createConnectorProfileRequestSchema,
  type CreateConnectorProfileRequest,
} from "./models/create-connector-profile-request.js";
export { createFlowRequestSchema, type CreateFlowRequest } from "./models/create-flow-request.js";
export {
  createConnectorProfileResponseSchema,
  type CreateConnectorProfileResponse,
} from "./models/create-connector-profile-response.js";
export { createFlowResponseSchema, type CreateFlowResponse } from "./models/create-flow-response.js";
export { customAuthConfigSchema, type CustomAuthConfig } from "./models/custom-auth-config.js";
export { customAuthCredentialsSchema, type CustomAuthCredentials } from "./models/custom-auth-credentials.js";
export { CustomConnector, customConnectorSchema } from "./models/custom-connector.js";
export {
  customConnectorDestinationPropertiesSchema,
  type CustomConnectorDestinationProperties,
} from "./models/custom-connector-destination-properties.js";
export {
  customConnectorProfileCredentialsSchema,
  type CustomConnectorProfileCredentials,
} from "./models/custom-connector-profile-credentials.js";
export {
  customConnectorProfilePropertiesSchema,
  type CustomConnectorProfileProperties,
} from "./models/custom-connector-profile-properties.js";
export {
  customConnectorSourcePropertiesSchema,
  type CustomConnectorSourceProperties,
} from "./models/custom-connector-source-properties.js";
export {
  customerProfilesDestinationPropertiesSchema,
  type CustomerProfilesDestinationProperties,
} from "./models/customer-profiles-destination-properties.js";
export { DataPullMode, dataPullModeSchema } from "./models/data-pull-mode.js";
export { dataTransferApiSchema, type DataTransferApi } from "./models/data-transfer-api.js";
export {
  DataTransferApiSalesforceDestinationProperties,
  dataTransferApiSalesforceDestinationPropertiesSchema,
} from "./models/data-transfer-api-salesforce-destination-properties.js";
export {
  DataTransferApiSalesforceMetadata,
  dataTransferApiSalesforceMetadataSchema,
} from "./models/data-transfer-api-salesforce-metadata.js";
export {
  DataTransferApiSalesforceSourceProperties,
  dataTransferApiSalesforceSourcePropertiesSchema,
} from "./models/data-transfer-api-salesforce-source-properties.js";
export { Datadog, datadogSchema } from "./models/datadog.js";
export {
  datadogConnectorProfileCredentialsSchema,
  type DatadogConnectorProfileCredentials,
} from "./models/datadog-connector-profile-credentials.js";
export {
  datadogConnectorProfilePropertiesSchema,
  type DatadogConnectorProfileProperties,
} from "./models/datadog-connector-profile-properties.js";
export {
  datadogSourcePropertiesSchema,
  type DatadogSourceProperties,
} from "./models/datadog-source-properties.js";
export {
  deleteConnectorProfileRequestSchema,
  type DeleteConnectorProfileRequest,
} from "./models/delete-connector-profile-request.js";
export { deleteFlowRequestSchema, type DeleteFlowRequest } from "./models/delete-flow-request.js";
export {
  describeConnectorEntityRequestSchema,
  type DescribeConnectorEntityRequest,
} from "./models/describe-connector-entity-request.js";
export {
  describeConnectorProfilesRequestSchema,
  type DescribeConnectorProfilesRequest,
} from "./models/describe-connector-profiles-request.js";
export {
  describeConnectorRequestSchema,
  type DescribeConnectorRequest,
} from "./models/describe-connector-request.js";
export {
  describeConnectorsRequestSchema,
  type DescribeConnectorsRequest,
} from "./models/describe-connectors-request.js";
export {
  describeFlowExecutionRecordsRequestSchema,
  type DescribeFlowExecutionRecordsRequest,
} from "./models/describe-flow-execution-records-request.js";
export { describeFlowRequestSchema, type DescribeFlowRequest } from "./models/describe-flow-request.js";
export {
  describeConnectorEntityResponseSchema,
  type DescribeConnectorEntityResponse,
} from "./models/describe-connector-entity-response.js";
export {
  describeConnectorProfilesResponseSchema,
  type DescribeConnectorProfilesResponse,
} from "./models/describe-connector-profiles-response.js";
export {
  describeConnectorResponseSchema,
  type DescribeConnectorResponse,
} from "./models/describe-connector-response.js";
export {
  describeConnectorsResponseSchema,
  type DescribeConnectorsResponse,
} from "./models/describe-connectors-response.js";
export {
  describeFlowExecutionRecordsResponseSchema,
  type DescribeFlowExecutionRecordsResponse,
} from "./models/describe-flow-execution-records-response.js";
export { describeFlowResponseSchema, type DescribeFlowResponse } from "./models/describe-flow-response.js";
export {
  destinationConnectorPropertiesSchema,
  type DestinationConnectorProperties,
} from "./models/destination-connector-properties.js";
export {
  DestinationConnectorType,
  destinationConnectorTypeSchema,
} from "./models/destination-connector-type.js";
export {
  destinationFieldPropertiesSchema,
  type DestinationFieldProperties,
} from "./models/destination-field-properties.js";
export { destinationFlowConfigSchema, type DestinationFlowConfig } from "./models/destination-flow-config.js";
export { Dynatrace, dynatraceSchema } from "./models/dynatrace.js";
export {
  dynatraceConnectorProfileCredentialsSchema,
  type DynatraceConnectorProfileCredentials,
} from "./models/dynatrace-connector-profile-credentials.js";
export {
  dynatraceConnectorProfilePropertiesSchema,
  type DynatraceConnectorProfileProperties,
} from "./models/dynatrace-connector-profile-properties.js";
export {
  dynatraceSourcePropertiesSchema,
  type DynatraceSourceProperties,
} from "./models/dynatrace-source-properties.js";
export { errorHandlingConfigSchema, type ErrorHandlingConfig } from "./models/error-handling-config.js";
export { errorInfoSchema, type ErrorInfo } from "./models/error-info.js";
export {
  eventBridgeDestinationPropertiesSchema,
  type EventBridgeDestinationProperties,
} from "./models/event-bridge-destination-properties.js";
export { executionDetailsSchema, type ExecutionDetails } from "./models/execution-details.js";
export { executionRecordSchema, type ExecutionRecord } from "./models/execution-record.js";
export { executionResultSchema, type ExecutionResult } from "./models/execution-result.js";
export { ExecutionStatus, executionStatusSchema } from "./models/execution-status.js";
export { FailureCause, failureCauseSchema } from "./models/failure-cause.js";
export { fieldTypeDetailsSchema, type FieldTypeDetails } from "./models/field-type-details.js";
export { FileType, fileTypeSchema } from "./models/file-type.js";
export {
  FileTypeUpsolverS3OutputFormatConfig,
  fileTypeUpsolverS3OutputFormatConfigSchema,
} from "./models/file-type-upsolver-s3-output-format-config.js";
export { FilterOperator, filterOperatorSchema } from "./models/filter-operator.js";
export { flowDefinitionSchema, type FlowDefinition } from "./models/flow-definition.js";
export { FlowStatus, flowStatusSchema } from "./models/flow-status.js";
export {
  glueDataCatalogConfigSchema,
  type GlueDataCatalogConfig,
} from "./models/glue-data-catalog-config.js";
export { GoogleAnalytics, googleAnalyticsSchema } from "./models/google-analytics.js";
export {
  googleAnalyticsConnectorProfileCredentialsSchema,
  type GoogleAnalyticsConnectorProfileCredentials,
} from "./models/google-analytics-connector-profile-credentials.js";
export {
  googleAnalyticsMetadataSchema,
  type GoogleAnalyticsMetadata,
} from "./models/google-analytics-metadata.js";
export {
  googleAnalyticsSourcePropertiesSchema,
  type GoogleAnalyticsSourceProperties,
} from "./models/google-analytics-source-properties.js";
export {
  honeycodeConnectorProfileCredentialsSchema,
  type HoneycodeConnectorProfileCredentials,
} from "./models/honeycode-connector-profile-credentials.js";
export {
  honeycodeDestinationPropertiesSchema,
  type HoneycodeDestinationProperties,
} from "./models/honeycode-destination-properties.js";
export { honeycodeMetadataSchema, type HoneycodeMetadata } from "./models/honeycode-metadata.js";
export { incrementalPullConfigSchema, type IncrementalPullConfig } from "./models/incremental-pull-config.js";
export { InforNexus, inforNexusSchema } from "./models/infor-nexus.js";
export {
  inforNexusConnectorProfileCredentialsSchema,
  type InforNexusConnectorProfileCredentials,
} from "./models/infor-nexus-connector-profile-credentials.js";
export {
  inforNexusConnectorProfilePropertiesSchema,
  type InforNexusConnectorProfileProperties,
} from "./models/infor-nexus-connector-profile-properties.js";
export {
  inforNexusSourcePropertiesSchema,
  type InforNexusSourceProperties,
} from "./models/infor-nexus-source-properties.js";
export {
  internalServerExceptionSchema,
  type InternalServerException,
} from "./models/internal-server-exception.js";
export {
  internalServerExceptionErrorSchema,
  type InternalServerExceptionError,
} from "./models/internal-server-exception-error.js";
export {
  lambdaConnectorProvisioningConfigSchema,
  type LambdaConnectorProvisioningConfig,
} from "./models/lambda-connector-provisioning-config.js";
export {
  listConnectorEntitiesRequestSchema,
  type ListConnectorEntitiesRequest,
} from "./models/list-connector-entities-request.js";
export { listConnectorsRequestSchema, type ListConnectorsRequest } from "./models/list-connectors-request.js";
export { listFlowsRequestSchema, type ListFlowsRequest } from "./models/list-flows-request.js";
export {
  listConnectorEntitiesResponseSchema,
  type ListConnectorEntitiesResponse,
} from "./models/list-connector-entities-response.js";
export {
  listConnectorsResponseSchema,
  type ListConnectorsResponse,
} from "./models/list-connectors-response.js";
export { listFlowsResponseSchema, type ListFlowsResponse } from "./models/list-flows-response.js";
export {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "./models/list-tags-for-resource-response.js";
export { Marketo, marketoSchema } from "./models/marketo.js";
export {
  marketoConnectorProfileCredentialsSchema,
  type MarketoConnectorProfileCredentials,
} from "./models/marketo-connector-profile-credentials.js";
export {
  marketoConnectorProfilePropertiesSchema,
  type MarketoConnectorProfileProperties,
} from "./models/marketo-connector-profile-properties.js";
export {
  marketoDestinationPropertiesSchema,
  type MarketoDestinationProperties,
} from "./models/marketo-destination-properties.js";
export {
  marketoSourcePropertiesSchema,
  type MarketoSourceProperties,
} from "./models/marketo-source-properties.js";
export { metadataCatalogConfigSchema, type MetadataCatalogConfig } from "./models/metadata-catalog-config.js";
export { metadataCatalogDetailSchema, type MetadataCatalogDetail } from "./models/metadata-catalog-detail.js";
export {
  MostRecentExecutionStatus,
  mostRecentExecutionStatusSchema,
} from "./models/most-recent-execution-status.js";
export { oAuth2CredentialsSchema, type OAuth2Credentials } from "./models/oauth2-credentials.js";
export { oAuth2CustomParameterSchema, type OAuth2CustomParameter } from "./models/oauth2-custom-parameter.js";
export { oAuth2DefaultsSchema, type OAuth2Defaults } from "./models/oauth2-defaults.js";
export { OAuth2GrantType, oAuth2GrantTypeSchema } from "./models/oauth2-grant-type.js";
export {
  OAuth2GrantTypeSalesforceConnectorProfileCredentials,
  oAuth2GrantTypeSalesforceConnectorProfileCredentialsSchema,
} from "./models/oauth2-grant-type-salesforce-connector-profile-credentials.js";
export { oAuth2PropertiesSchema, type OAuth2Properties } from "./models/oauth2-properties.js";
export { oAuthCredentialsSchema, type OAuthCredentials } from "./models/oauth-credentials.js";
export { oAuthPropertiesSchema, type OAuthProperties } from "./models/oauth-properties.js";
export {
  Oauth2GrantTypesSupported,
  oauth2GrantTypesSupportedSchema,
} from "./models/oauth2-grant-types-supported.js";
export { Pardot, pardotSchema } from "./models/pardot.js";
export {
  pardotConnectorProfileCredentialsSchema,
  type PardotConnectorProfileCredentials,
} from "./models/pardot-connector-profile-credentials.js";
export {
  pardotConnectorProfilePropertiesSchema,
  type PardotConnectorProfileProperties,
} from "./models/pardot-connector-profile-properties.js";
export {
  pardotSourcePropertiesSchema,
  type PardotSourceProperties,
} from "./models/pardot-source-properties.js";
export { PathPrefixHierarchy, pathPrefixHierarchySchema } from "./models/path-prefix-hierarchy.js";
export { prefixConfigSchema, type PrefixConfig } from "./models/prefix-config.js";
export { PrefixFormat, prefixFormatSchema } from "./models/prefix-format.js";
export { PrefixType, prefixTypeSchema } from "./models/prefix-type.js";
export {
  privateConnectionProvisioningStateSchema,
  type PrivateConnectionProvisioningState,
} from "./models/private-connection-provisioning-state.js";
export { rangeSchema, type Range } from "./models/range.js";
export {
  redshiftConnectorProfileCredentialsSchema,
  type RedshiftConnectorProfileCredentials,
} from "./models/redshift-connector-profile-credentials.js";
export {
  redshiftConnectorProfilePropertiesSchema,
  type RedshiftConnectorProfileProperties,
} from "./models/redshift-connector-profile-properties.js";
export {
  redshiftDestinationPropertiesSchema,
  type RedshiftDestinationProperties,
} from "./models/redshift-destination-properties.js";
export {
  registerConnectorRequestSchema,
  type RegisterConnectorRequest,
} from "./models/register-connector-request.js";
export {
  registerConnectorResponseSchema,
  type RegisterConnectorResponse,
} from "./models/register-connector-response.js";
export { registrationOutputSchema, type RegistrationOutput } from "./models/registration-output.js";
export {
  resetConnectorMetadataCacheRequestSchema,
  type ResetConnectorMetadataCacheRequest,
} from "./models/reset-connector-metadata-cache-request.js";
export {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./models/resource-not-found-exception.js";
export {
  resourceNotFoundExceptionErrorSchema,
  type ResourceNotFoundExceptionError,
} from "./models/resource-not-found-exception-error.js";
export { S3, s3Schema } from "./models/s3.js";
export {
  s3DestinationPropertiesSchema,
  type S3DestinationProperties,
} from "./models/s3-destination-properties.js";
export { S3InputFileType, s3InputFileTypeSchema } from "./models/s3-input-file-type.js";
export { s3InputFormatConfigSchema, type S3InputFormatConfig } from "./models/s3-input-format-config.js";
export { s3OutputFormatConfigSchema, type S3OutputFormatConfig } from "./models/s3-output-format-config.js";
export { s3SourcePropertiesSchema, type S3SourceProperties } from "./models/s3-source-properties.js";
export { SapoData, sapoDataSchema } from "./models/sapo-data.js";
export {
  sapoDataConnectorProfileCredentialsSchema,
  type SapoDataConnectorProfileCredentials,
} from "./models/sapo-data-connector-profile-credentials.js";
export {
  sapoDataConnectorProfilePropertiesSchema,
  type SapoDataConnectorProfileProperties,
} from "./models/sapo-data-connector-profile-properties.js";
export {
  sapoDataDestinationPropertiesSchema,
  type SapoDataDestinationProperties,
} from "./models/sapo-data-destination-properties.js";
export {
  sapoDataPaginationConfigSchema,
  type SapoDataPaginationConfig,
} from "./models/sapo-data-pagination-config.js";
export {
  sapoDataParallelismConfigSchema,
  type SapoDataParallelismConfig,
} from "./models/sapo-data-parallelism-config.js";
export {
  sapoDataSourcePropertiesSchema,
  type SapoDataSourceProperties,
} from "./models/sapo-data-source-properties.js";
export { Salesforce, salesforceSchema } from "./models/salesforce.js";
export {
  salesforceConnectorProfileCredentialsSchema,
  type SalesforceConnectorProfileCredentials,
} from "./models/salesforce-connector-profile-credentials.js";
export {
  salesforceConnectorProfilePropertiesSchema,
  type SalesforceConnectorProfileProperties,
} from "./models/salesforce-connector-profile-properties.js";
export {
  salesforceDestinationPropertiesSchema,
  type SalesforceDestinationProperties,
} from "./models/salesforce-destination-properties.js";
export { salesforceMetadataSchema, type SalesforceMetadata } from "./models/salesforce-metadata.js";
export {
  salesforceSourcePropertiesSchema,
  type SalesforceSourceProperties,
} from "./models/salesforce-source-properties.js";
export {
  scheduledTriggerPropertiesSchema,
  type ScheduledTriggerProperties,
} from "./models/scheduled-trigger-properties.js";
export { ServiceNow, serviceNowSchema } from "./models/service-now.js";
export {
  serviceNowConnectorProfileCredentialsSchema,
  type ServiceNowConnectorProfileCredentials,
} from "./models/service-now-connector-profile-credentials.js";
export {
  serviceNowConnectorProfilePropertiesSchema,
  type ServiceNowConnectorProfileProperties,
} from "./models/service-now-connector-profile-properties.js";
export {
  serviceNowSourcePropertiesSchema,
  type ServiceNowSourceProperties,
} from "./models/service-now-source-properties.js";
export {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "./models/service-quota-exceeded-exception.js";
export {
  serviceQuotaExceededExceptionErrorSchema,
  type ServiceQuotaExceededExceptionError,
} from "./models/service-quota-exceeded-exception-error.js";
export { Singular, singularSchema } from "./models/singular.js";
export {
  singularConnectorProfileCredentialsSchema,
  type SingularConnectorProfileCredentials,
} from "./models/singular-connector-profile-credentials.js";
export {
  singularSourcePropertiesSchema,
  type SingularSourceProperties,
} from "./models/singular-source-properties.js";
export { Slack, slackSchema } from "./models/slack.js";
export {
  slackConnectorProfileCredentialsSchema,
  type SlackConnectorProfileCredentials,
} from "./models/slack-connector-profile-credentials.js";
export {
  slackConnectorProfilePropertiesSchema,
  type SlackConnectorProfileProperties,
} from "./models/slack-connector-profile-properties.js";
export { slackMetadataSchema, type SlackMetadata } from "./models/slack-metadata.js";
export { slackSourcePropertiesSchema, type SlackSourceProperties } from "./models/slack-source-properties.js";
export {
  snowflakeConnectorProfileCredentialsSchema,
  type SnowflakeConnectorProfileCredentials,
} from "./models/snowflake-connector-profile-credentials.js";
export {
  snowflakeConnectorProfilePropertiesSchema,
  type SnowflakeConnectorProfileProperties,
} from "./models/snowflake-connector-profile-properties.js";
export {
  snowflakeDestinationPropertiesSchema,
  type SnowflakeDestinationProperties,
} from "./models/snowflake-destination-properties.js";
export { snowflakeMetadataSchema, type SnowflakeMetadata } from "./models/snowflake-metadata.js";
export {
  sourceConnectorPropertiesSchema,
  type SourceConnectorProperties,
} from "./models/source-connector-properties.js";
export { SourceConnectorType, sourceConnectorTypeSchema } from "./models/source-connector-type.js";
export { sourceFieldPropertiesSchema, type SourceFieldProperties } from "./models/source-field-properties.js";
export { sourceFlowConfigSchema, type SourceFlowConfig } from "./models/source-flow-config.js";
export { startFlowRequestSchema, type StartFlowRequest } from "./models/start-flow-request.js";
export { startFlowResponseSchema, type StartFlowResponse } from "./models/start-flow-response.js";
export { Status, statusSchema } from "./models/status.js";
export {
  StatusAmazonAppflowFlowsApi,
  statusAmazonAppflowFlowsApiSchema,
} from "./models/status-amazon-appflow-flows-api.js";
export { stopFlowRequestSchema, type StopFlowRequest } from "./models/stop-flow-request.js";
export { stopFlowResponseSchema, type StopFlowResponse } from "./models/stop-flow-response.js";
export {
  successResponseHandlingConfigSchema,
  type SuccessResponseHandlingConfig,
} from "./models/success-response-handling-config.js";
export {
  SupportedDataTransferType,
  supportedDataTransferTypeSchema,
} from "./models/supported-data-transfer-type.js";
export {
  SupportedDestinationConnector,
  supportedDestinationConnectorSchema,
} from "./models/supported-destination-connector.js";
export {
  supportedFieldTypeDetailsSchema,
  type SupportedFieldTypeDetails,
} from "./models/supported-field-type-details.js";
export { SupportedOperator, supportedOperatorSchema } from "./models/supported-operator.js";
export {
  SupportedSchedulingFrequency,
  supportedSchedulingFrequencySchema,
} from "./models/supported-scheduling-frequency.js";
export { SupportedTriggerType, supportedTriggerTypeSchema } from "./models/supported-trigger-type.js";
export {
  SupportedWriteOperation,
  supportedWriteOperationSchema,
} from "./models/supported-write-operation.js";
export { tagsRequestSchema, type TagsRequest } from "./models/tags-request.js";
export { taskSchema, type Task } from "./models/task.js";
export { TaskType, taskTypeSchema } from "./models/task-type.js";
export { throttlingExceptionSchema, type ThrottlingException } from "./models/throttling-exception.js";
export {
  throttlingExceptionErrorSchema,
  type ThrottlingExceptionError,
} from "./models/throttling-exception-error.js";
export { Trendmicro, trendmicroSchema } from "./models/trendmicro.js";
export {
  trendmicroConnectorProfileCredentialsSchema,
  type TrendmicroConnectorProfileCredentials,
} from "./models/trendmicro-connector-profile-credentials.js";
export {
  trendmicroSourcePropertiesSchema,
  type TrendmicroSourceProperties,
} from "./models/trendmicro-source-properties.js";
export { triggerConfigSchema, type TriggerConfig } from "./models/trigger-config.js";
export { triggerPropertiesSchema, type TriggerProperties } from "./models/trigger-properties.js";
export { TriggerType, triggerTypeSchema } from "./models/trigger-type.js";
export { Type, typeSchema } from "./models/type.js";
export { TypeDataTransferApi, typeDataTransferApiSchema } from "./models/type-data-transfer-api.js";
export {
  unregisterConnectorRequestSchema,
  type UnregisterConnectorRequest,
} from "./models/unregister-connector-request.js";
export {
  unsupportedOperationExceptionSchema,
  type UnsupportedOperationException,
} from "./models/unsupported-operation-exception.js";
export {
  unsupportedOperationExceptionErrorSchema,
  type UnsupportedOperationExceptionError,
} from "./models/unsupported-operation-exception-error.js";
export {
  updateConnectorProfileRequestSchema,
  type UpdateConnectorProfileRequest,
} from "./models/update-connector-profile-request.js";
export {
  updateConnectorRegistrationRequestSchema,
  type UpdateConnectorRegistrationRequest,
} from "./models/update-connector-registration-request.js";
export { updateFlowRequestSchema, type UpdateFlowRequest } from "./models/update-flow-request.js";
export {
  updateConnectorProfileResponseSchema,
  type UpdateConnectorProfileResponse,
} from "./models/update-connector-profile-response.js";
export {
  updateConnectorRegistrationResponseSchema,
  type UpdateConnectorRegistrationResponse,
} from "./models/update-connector-registration-response.js";
export { updateFlowResponseSchema, type UpdateFlowResponse } from "./models/update-flow-response.js";
export {
  upsolverDestinationPropertiesSchema,
  type UpsolverDestinationProperties,
} from "./models/upsolver-destination-properties.js";
export {
  upsolverS3OutputFormatConfigSchema,
  type UpsolverS3OutputFormatConfig,
} from "./models/upsolver-s3-output-format-config.js";
export { validationExceptionSchema, type ValidationException } from "./models/validation-exception.js";
export {
  validationExceptionErrorSchema,
  type ValidationExceptionError,
} from "./models/validation-exception-error.js";
export { Veeva, veevaSchema } from "./models/veeva.js";
export {
  veevaConnectorProfileCredentialsSchema,
  type VeevaConnectorProfileCredentials,
} from "./models/veeva-connector-profile-credentials.js";
export {
  veevaConnectorProfilePropertiesSchema,
  type VeevaConnectorProfileProperties,
} from "./models/veeva-connector-profile-properties.js";
export { veevaSourcePropertiesSchema, type VeevaSourceProperties } from "./models/veeva-source-properties.js";
export { WriteOperationType, writeOperationTypeSchema } from "./models/write-operation-type.js";
export {
  WriteOperationTypeSalesforceDestinationProperties,
  writeOperationTypeSalesforceDestinationPropertiesSchema,
} from "./models/write-operation-type-salesforce-destination-properties.js";
export {
  WriteOperationTypeVariantDwroqw,
  writeOperationTypeVariantDwroqwSchema,
} from "./models/write-operation-type-variant-dwroqw.js";
export { Zendesk, zendeskSchema } from "./models/zendesk.js";
export {
  zendeskConnectorProfileCredentialsSchema,
  type ZendeskConnectorProfileCredentials,
} from "./models/zendesk-connector-profile-credentials.js";
export {
  zendeskConnectorProfilePropertiesSchema,
  type ZendeskConnectorProfileProperties,
} from "./models/zendesk-connector-profile-properties.js";
export {
  zendeskDestinationPropertiesSchema,
  type ZendeskDestinationProperties,
} from "./models/zendesk-destination-properties.js";
export { zendeskMetadataSchema, type ZendeskMetadata } from "./models/zendesk-metadata.js";
export {
  zendeskSourcePropertiesSchema,
  type ZendeskSourceProperties,
} from "./models/zendesk-source-properties.js";

export {
  CoreError as AmazonAppflowError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
