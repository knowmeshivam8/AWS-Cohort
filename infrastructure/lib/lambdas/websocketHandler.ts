import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand, DeleteCommand } from "@aws-sdk/lib-dynamodb";
import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

export const handler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  const { connectionId, routeKey } = event.requestContext;
  const tableName = process.env.TABLE_NAME;

  if (!connectionId || !tableName) {
    return { statusCode: 400, body: "Missing connectionId or TABLE_NAME" };
  }

  try {
    if (routeKey === "$connect") {
      // Store connectionId
      await docClient.send(
        new PutCommand({
          TableName: tableName,
          Item: {
            connectionId: connectionId,
            ttl: Math.floor(Date.now() / 1000) + 24 * 60 * 60, // 24-hour TTL
          },
        })
      );
      console.log(`Connected: ${connectionId}`);
    } else if (routeKey === "$disconnect") {
      // Remove connectionId
      await docClient.send(
        new DeleteCommand({
          TableName: tableName,
          Key: { connectionId },
        })
      );
      console.log(`Disconnected: ${connectionId}`);
    } else {
      // We don't really expect anything else right now, maybe a default ping
      console.log(`Received routeKey: ${routeKey} from ${connectionId}`);
    }

    return { statusCode: 200, body: "OK" };
  } catch (error) {
    console.error("WebSocket Handler Error:", error);
    return { statusCode: 500, body: "Internal Server Error" };
  }
};
