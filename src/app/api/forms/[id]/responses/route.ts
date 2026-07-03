import { NextRequest, NextResponse } from "next/server";
import { QueryCommand, ScanCommand } from "@aws-sdk/client-dynamodb";
import { marshall, unmarshall } from "@aws-sdk/util-dynamodb";
import { dynamoDbClient, RESPONSES_TABLE } from "@/lib/dynamodb";

// GET /api/forms/[id]/responses -> Get all responses for a specific form
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const formId = id;

    // Ideally, we would use Query with the GSI (formId-index)
    /*
    const command = new QueryCommand({
      TableName: RESPONSES_TABLE,
      IndexName: "formId-index",
      KeyConditionExpression: "formId = :formId",
      ExpressionAttributeValues: marshall({
        ":formId": formId,
      }),
    });
    */
    
    // For local fallback, we can use Scan
    const command = new ScanCommand({
      TableName: RESPONSES_TABLE,
    });

    const response = await dynamoDbClient.send(command);
    const responses = (response.Items || []).map((item) => unmarshall(item));

    // Filter by formId locally since we used scan
    const formResponses = responses.filter((r) => r.formId === formId);

    return NextResponse.json({ success: true, data: formResponses });
  } catch (error: any) {
    console.error("GET Form Responses Error:", error);
    // Return empty array for local dev if table doesn't exist
    if (error.name === "ResourceNotFoundException") {
       return NextResponse.json({ success: true, data: [] });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
