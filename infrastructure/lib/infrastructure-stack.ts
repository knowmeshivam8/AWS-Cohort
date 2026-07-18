import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as cognito from 'aws-cdk-lib/aws-cognito';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as lambdaNodejs from 'aws-cdk-lib/aws-lambda-nodejs';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigwv2 from 'aws-cdk-lib/aws-apigatewayv2';
import * as iam from 'aws-cdk-lib/aws-iam';
import * as lambdaEventSources from 'aws-cdk-lib/aws-lambda-event-sources';
import * as path from 'path';

export class InfrastructureStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // ==========================================
    // DynamoDB Database Setup
    // ==========================================
    
    const usersTable = new dynamodb.Table(this, 'UsersTable', {
      partitionKey: { name: 'userId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.RETAIN,
    });

    const formsTable = new dynamodb.Table(this, 'FormsTable', {
      partitionKey: { name: 'formId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.RETAIN,
    });
    
    formsTable.addGlobalSecondaryIndex({
      indexName: 'userId-index',
      partitionKey: { name: 'userId', type: dynamodb.AttributeType.STRING },
      projectionType: dynamodb.ProjectionType.ALL,
    });

    // Responses Table with STREAM enabled for real-time analytics
    const responsesTable = new dynamodb.Table(this, 'ResponsesTable', {
      partitionKey: { name: 'responseId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.RETAIN,
      stream: dynamodb.StreamViewType.NEW_IMAGE, // Required for Live Broadcast Lambda
    });

    responsesTable.addGlobalSecondaryIndex({
      indexName: 'formId-index',
      partitionKey: { name: 'formId', type: dynamodb.AttributeType.STRING },
      projectionType: dynamodb.ProjectionType.ALL,
    });

    // WebSocket Connections Table
    const webSocketConnectionsTable = new dynamodb.Table(this, 'WebSocketConnectionsTable', {
      partitionKey: { name: 'connectionId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      timeToLiveAttribute: 'ttl',
    });

    // ==========================================
    // AWS Cognito Setup (Authentication)
    // ==========================================
    
    const userPool = new cognito.UserPool(this, 'FormFlowUserPool', {
      userPoolName: 'FormFlow-UserPool',
      signInAliases: { email: true },
      autoVerify: { email: true },
      standardAttributes: {
        email: { required: true, mutable: true },
        fullname: { required: true, mutable: true },
      },
      passwordPolicy: {
        minLength: 8,
        requireLowercase: true,
        requireUppercase: true,
        requireDigits: true,
        requireSymbols: false,
      },
      removalPolicy: cdk.RemovalPolicy.RETAIN,
    });

    const userPoolClient = new cognito.UserPoolClient(this, 'FormFlowUserPoolClient', {
      userPool,
      userPoolClientName: 'FormFlow-WebClient',
      generateSecret: false,
      authFlows: { userSrp: true },
    });

    // ==========================================
    // AWS S3 Setup (Storage)
    // ==========================================
    
    const uploadsBucket = new s3.Bucket(this, 'FormFlowUploadsBucket', {
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
      removalPolicy: cdk.RemovalPolicy.RETAIN,
      cors: [
        {
          allowedMethods: [
            s3.HttpMethods.GET,
            s3.HttpMethods.POST,
            s3.HttpMethods.PUT,
            s3.HttpMethods.DELETE,
            s3.HttpMethods.HEAD,
          ],
          allowedOrigins: ['*'], // In production, restrict to domain
          allowedHeaders: ['*'],
          exposedHeaders: ['ETag'],
          maxAge: 3000,
        },
      ],
    });

    // ==========================================
    // Serverless Real-Time WebSockets (Module 8)
    // ==========================================

    // 1. Connection Handler Lambda
    const webSocketHandler = new lambdaNodejs.NodejsFunction(this, 'WebSocketHandler', {
      runtime: lambda.Runtime.NODEJS_18_X,
      entry: path.join(__dirname, 'lambdas', 'websocketHandler.ts'),
      handler: 'handler',
      environment: {
        TABLE_NAME: webSocketConnectionsTable.tableName,
      },
    });

    webSocketConnectionsTable.grantReadWriteData(webSocketHandler);

    // 2. API Gateway WebSocket API (Using L1 constructs for stability)
    const webSocketApi = new apigwv2.CfnApi(this, 'RealTimeAnalyticsApi', {
      name: 'FormFlow-RealTimeAnalytics',
      protocolType: 'WEBSOCKET',
      routeSelectionExpression: '$request.body.action',
    });

    const integrationUri = `arn:aws:apigateway:${this.region}:lambda:path/2015-03-31/functions/${webSocketHandler.functionArn}/invocations`;
    
    const connectDisconnectIntegration = new apigwv2.CfnIntegration(this, 'ConnectDisconnectIntegration', {
      apiId: webSocketApi.ref,
      integrationType: 'AWS_PROXY',
      integrationUri,
    });

    const connectRoute = new apigwv2.CfnRoute(this, 'ConnectRoute', {
      apiId: webSocketApi.ref,
      routeKey: '$connect',
      authorizationType: 'NONE',
      target: `integrations/${connectDisconnectIntegration.ref}`,
    });

    const disconnectRoute = new apigwv2.CfnRoute(this, 'DisconnectRoute', {
      apiId: webSocketApi.ref,
      routeKey: '$disconnect',
      authorizationType: 'NONE',
      target: `integrations/${connectDisconnectIntegration.ref}`,
    });

    const defaultRoute = new apigwv2.CfnRoute(this, 'DefaultRoute', {
      apiId: webSocketApi.ref,
      routeKey: '$default',
      authorizationType: 'NONE',
      target: `integrations/${connectDisconnectIntegration.ref}`,
    });

    const deployment = new apigwv2.CfnDeployment(this, 'WebSocketDeployment', {
      apiId: webSocketApi.ref,
    });
    deployment.addDependency(connectRoute);
    deployment.addDependency(disconnectRoute);
    deployment.addDependency(defaultRoute);

    const stage = new apigwv2.CfnStage(this, 'WebSocketStage', {
      apiId: webSocketApi.ref,
      stageName: 'prod',
      deploymentId: deployment.ref,
      autoDeploy: true,
    });

    // Grant API Gateway permission to invoke the Lambda
    new lambda.CfnPermission(this, 'ApiGwInvokeLambda', {
      action: 'lambda:InvokeFunction',
      functionName: webSocketHandler.functionName,
      principal: 'apigateway.amazonaws.com',
      sourceArn: `arn:aws:execute-api:${this.region}:${this.account}:${webSocketApi.ref}/*`,
    });

    // 3. Stream Processor Lambda (Broadcasts updates)
    const apiGwEndpoint = `https://${webSocketApi.ref}.execute-api.${this.region}.amazonaws.com/${stage.stageName}`;
    
    const streamProcessor = new lambdaNodejs.NodejsFunction(this, 'StreamProcessor', {
      runtime: lambda.Runtime.NODEJS_18_X,
      entry: path.join(__dirname, 'lambdas', 'streamProcessor.ts'),
      handler: 'handler',
      environment: {
        CONNECTIONS_TABLE_NAME: webSocketConnectionsTable.tableName,
        API_GATEWAY_ENDPOINT: apiGwEndpoint,
      },
    });

    webSocketConnectionsTable.grantReadData(streamProcessor);

    // Grant the stream processor permission to post to API Gateway connections
    streamProcessor.addToRolePolicy(new iam.PolicyStatement({
      actions: ['execute-api:ManageConnections'],
      resources: [`arn:aws:execute-api:${this.region}:${this.account}:${webSocketApi.ref}/${stage.stageName}/*`],
    }));

    // Trigger Stream Processor on DynamoDB new inserts
    streamProcessor.addEventSource(new lambdaEventSources.DynamoEventSource(responsesTable, {
      startingPosition: lambda.StartingPosition.TRIM_HORIZON,
      batchSize: 5,
      retryAttempts: 3,
    }));


    // ==========================================
    // Outputs
    // ==========================================
    
    new cdk.CfnOutput(this, 'UserPoolId', { value: userPool.userPoolId });
    new cdk.CfnOutput(this, 'UserPoolClientId', { value: userPoolClient.userPoolClientId });
    new cdk.CfnOutput(this, 'UploadsBucketName', { value: uploadsBucket.bucketName });
    new cdk.CfnOutput(this, 'FormsTableName', { value: formsTable.tableName });
    new cdk.CfnOutput(this, 'ResponsesTableName', { value: responsesTable.tableName });
    new cdk.CfnOutput(this, 'WebSocketUrl', {
      value: `wss://${webSocketApi.ref}.execute-api.${this.region}.amazonaws.com/${stage.stageName}`,
      description: 'Add this to NEXT_PUBLIC_WS_URL in .env.local',
    });
    new cdk.CfnOutput(this, 'NextJsIamRequirement', {
      value: 'ses:SendEmail',
      description: 'The Next.js environment requires IAM permission to send SES emails.',
    });
  }
}
