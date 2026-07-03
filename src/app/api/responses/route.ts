import { NextRequest, NextResponse } from "next/server";
import { PutItemCommand } from "@aws-sdk/client-dynamodb";
import { marshall } from "@aws-sdk/util-dynamodb";
import { dynamoDbClient, RESPONSES_TABLE } from "@/lib/dynamodb";
import { v4 as uuidv4 } from "uuid";

// POST /api/responses -> Submit a new response to a form
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { formId, data } = body;

    if (!formId || !data) {
      return NextResponse.json({ success: false, error: "Missing formId or data" }, { status: 400 });
    }

    const responseId = uuidv4();
    
    const newResponse = {
      responseId,
      formId,
      data,
      submittedAt: new Date().toISOString(),
    };

    const command = new PutItemCommand({
      TableName: RESPONSES_TABLE,
      Item: marshall(newResponse, { removeUndefinedValues: true }),
    });

    await dynamoDbClient.send(command);

    return NextResponse.json({ success: true, data: { responseId } }, { status: 201 });
  } catch (error: any) {
    console.error("POST Response Error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
