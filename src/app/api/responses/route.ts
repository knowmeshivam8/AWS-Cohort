import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";

// In production, these should be securely passed via env vars if not running on AWS infra directly
const client = new DynamoDBClient({
  region: process.env.AWS_REGION || "us-east-1",
});
const docClient = DynamoDBDocumentClient.from(client);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { formId, answers } = body;

    if (!formId || !answers) {
      return NextResponse.json({ success: false, error: "Missing formId or answers" }, { status: 400 });
    }

    const responseId = uuidv4();
    const submittedAt = new Date().toISOString();
    const tableName = process.env.RESPONSES_TABLE_NAME;

    const newResponse = {
      responseId,
      formId,
      answers,
      submittedAt,
    };

    if (tableName) {
      // Actually write to AWS DynamoDB to trigger the Stream -> WebSocket Lambda!
      await docClient.send(
        new PutCommand({
          TableName: tableName,
          Item: newResponse,
        })
      );
      console.log(`[PROD] Saved response to DynamoDB for form ${formId}`);
    } else {
      // Fallback if environment variable isn't set yet (e.g., local dev before cdk deploy)
      console.log(`[DEV] RESPONSES_TABLE_NAME not set. Mocked submission for form ${formId}`);
    }

    return NextResponse.json({ success: true, data: newResponse }, { status: 201 });
  } catch (error: any) {
    console.error("POST Response Error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
