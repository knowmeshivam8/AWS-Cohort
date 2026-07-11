import { DynamoDBStreamEvent, DynamoDBRecord } from "aws-lambda";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand } from "@aws-sdk/lib-dynamodb";
import { ApiGatewayManagementApiClient, PostToConnectionCommand } from "@aws-sdk/client-apigatewaymanagementapi";
import { unmarshall } from "@aws-sdk/util-dynamodb";

const dynamoClient = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(dynamoClient);

export const handler = async (event: DynamoDBStreamEvent): Promise<void> => {
  const tableName = process.env.CONNECTIONS_TABLE_NAME;
  const endpoint = process.env.API_GATEWAY_ENDPOINT; // e.g. "https://xxxxxx.execute-api.us-east-1.amazonaws.com/prod"

  if (!tableName || !endpoint) {
    console.error("Missing CONNECTIONS_TABLE_NAME or API_GATEWAY_ENDPOINT env vars");
    return;
  }

  const apiGwClient = new ApiGatewayManagementApiClient({ endpoint });

  for (const record of event.Records) {
    if (record.eventName === "INSERT" && record.dynamodb?.NewImage) {
      try {
        // Unmarshall the DynamoDB Record into a regular JS object
        const newResponse = unmarshall(record.dynamodb.NewImage as any);
        
        console.log("Processing new response:", newResponse.responseId);

        // Fetch all active connections
        // Note: For large scale, you would use Query (perhaps by formId GSI) or paginate Scan.
        // For this demo, a simple Scan is sufficient to find all connections.
        const connectionsResult = await docClient.send(
          new ScanCommand({
            TableName: tableName,
          })
        );

        const connections = connectionsResult.Items || [];
        
        if (connections.length === 0) {
          console.log("No active WebSocket clients to notify.");
          continue;
        }

        // Format the message for the frontend
        // Assuming the answers contain email, etc. We can just send the whole object or a summarized version.
        // The dashboard expects: id, email, location, time, formName
        
        // Extract basic data (simulated mapping if answers don't perfectly match)
        const answers = newResponse.answers || {};
        const emailField = Object.values(answers).find((val: any) => 
          typeof val === 'string' && val.includes('@')
        ) as string || "anonymous@example.com";
        
        const payload = JSON.stringify({
          type: "NEW_SUBMISSION",
          data: {
            id: newResponse.responseId,
            email: emailField,
            location: "Live via AWS WebSocket",
            time: "Just now",
            formName: newResponse.formId || "Unknown Form",
            answers: answers,
            submittedAt: newResponse.submittedAt,
          }
        });

        // Broadcast to all connections
        const postCalls = connections.map(async ({ connectionId }) => {
          try {
            await apiGwClient.send(
              new PostToConnectionCommand({
                ConnectionId: connectionId,
                Data: Buffer.from(payload),
              })
            );
          } catch (e: any) {
            if (e.statusCode === 410 || e.name === "GoneException") {
              console.log(`Found stale connection, deleting ${connectionId}`);
              // If it's stale, we could delete it here or just let TTL handle it.
            } else {
              throw e;
            }
          }
        });

        await Promise.allSettled(postCalls);
        console.log(`Broadcasted to ${connections.length} clients`);

      } catch (error) {
        console.error("Error processing stream record:", error);
      }
    }
  }
};
