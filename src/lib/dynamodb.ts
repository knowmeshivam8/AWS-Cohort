import { DynamoDBClient } from "@aws-sdk/client-dynamodb";

const globalForDynamo = global as unknown as {
  dynamoDbClient: DynamoDBClient;
};

// Reuse the DynamoDB client in development to prevent too many connections during HMR
export const dynamoDbClient =
  globalForDynamo.dynamoDbClient ||
  new DynamoDBClient({
    region: process.env.AWS_REGION || "us-east-1",
    // In production, these should be provided via IAM roles if running on AWS
    // For local dev, specify them in .env.local
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID || "dummy",
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "dummy",
    },
  });

if (process.env.NODE_ENV !== "production") {
  globalForDynamo.dynamoDbClient = dynamoDbClient;
}

export const FORMS_TABLE = process.env.FORMS_TABLE_NAME || "FormsTable";
export const RESPONSES_TABLE = process.env.RESPONSES_TABLE_NAME || "ResponsesTable";
export const USERS_TABLE = process.env.USERS_TABLE_NAME || "UsersTable";
