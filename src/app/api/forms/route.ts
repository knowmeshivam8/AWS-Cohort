import { NextRequest, NextResponse } from "next/server";
import { PutItemCommand, QueryCommand, ScanCommand } from "@aws-sdk/client-dynamodb";
import { marshall, unmarshall } from "@aws-sdk/util-dynamodb";
import { dynamoDbClient, FORMS_TABLE } from "@/lib/dynamodb";
import { v4 as uuidv4 } from "uuid";

// Note: In a real app, you would fetch the user ID from the session via Amplify.
// For now, we simulate a logged-in user.
const SIMULATED_USER_ID = "user-123";

// GET /api/forms -> Get all forms for the current user
export async function GET(request: NextRequest) {
  try {
    // If we had the GSI set up perfectly, we would query the GSI:
    /*
    const command = new QueryCommand({
      TableName: FORMS_TABLE,
      IndexName: "userId-index",
      KeyConditionExpression: "userId = :userId",
      ExpressionAttributeValues: marshall({
        ":userId": SIMULATED_USER_ID,
      }),
    });
    */
    
    // For local simulation or if GSI is not available yet, we can use Scan (not recommended for prod)
    const command = new ScanCommand({
      TableName: FORMS_TABLE,
    });

    const response = await dynamoDbClient.send(command);
    const forms = (response.Items || []).map((item) => unmarshall(item));

    // Filter by user locally if we used scan
    const userForms = forms.filter(f => f.userId === SIMULATED_USER_ID);

    return NextResponse.json({ success: true, data: userForms });
  } catch (error: any) {
    console.error("GET Forms Error:", error);
    // Return empty array for local dev if table doesn't exist or credentials missing
    if (
      error.name === "ResourceNotFoundException" ||
      error.name === "CredentialsProviderError" ||
      error.name === "UnrecognizedClientException" ||
      error.message?.includes("Region is missing")
    ) {
       return NextResponse.json({ success: true, data: [] });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST /api/forms -> Create a new form
export async function POST(request: NextRequest) {
  let body: any = {};
  try {
    body = await request.json();
    const formId = uuidv4();
    
    const newForm = {
      formId,
      userId: SIMULATED_USER_ID,
      title: body.title || "Untitled Form",
      description: body.description || "",
      fields: body.fields || [],
      createdAt: new Date().toISOString(),
    };

    const command = new PutItemCommand({
      TableName: FORMS_TABLE,
      Item: marshall(newForm, { removeUndefinedValues: true }),
    });

    await dynamoDbClient.send(command);

    return NextResponse.json({ success: true, data: newForm }, { status: 201 });
  } catch (error: any) {
    console.error("POST Form Error:", error);
    // Mock fallback for local dev when DynamoDB table doesn't exist yet
    if (
      error.name === "ResourceNotFoundException" ||
      error.name === "CredentialsProviderError" ||
      error.name === "UnrecognizedClientException" ||
      error.code === "ECONNREFUSED" ||
      error.code === "NetworkingError" ||
      error.message?.includes("Region is missing")
    ) {
      const mockFormId = uuidv4();
      const mockForm = {
        formId: mockFormId,
        userId: SIMULATED_USER_ID,
        title: body.title || "Untitled Form",
        description: body.description || "",
        fields: body.fields || [],
        createdAt: new Date().toISOString(),
      };
      console.log("[DEV] DynamoDB unavailable — using mock form:", mockFormId);
      return NextResponse.json({ success: true, data: mockForm }, { status: 201 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

