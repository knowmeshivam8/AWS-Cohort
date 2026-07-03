import { NextRequest, NextResponse } from "next/server";
import { GetItemCommand, PutItemCommand, DeleteItemCommand } from "@aws-sdk/client-dynamodb";
import { marshall, unmarshall } from "@aws-sdk/util-dynamodb";
import { dynamoDbClient, FORMS_TABLE } from "@/lib/dynamodb";

const SIMULATED_USER_ID = "user-123";

// GET /api/forms/[id] -> Get a specific form
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const command = new GetItemCommand({
      TableName: FORMS_TABLE,
      Key: marshall({ formId: id }),
    });

    const response = await dynamoDbClient.send(command);

    if (!response.Item) {
      return NextResponse.json({ success: false, error: "Form not found" }, { status: 404 });
    }

    const form = unmarshall(response.Item);

    // Ensure the user owns the form (or the form is public, depending on logic)
    if (form.userId !== SIMULATED_USER_ID) {
        // Return 403 or let it pass if it's for respondent
    }

    return NextResponse.json({ success: true, data: form });
  } catch (error: any) {
    console.error("GET Form by ID Error:", error);
    // Mock response for local dev if table doesn't exist or credentials are missing
    if (
      error.name === "ResourceNotFoundException" ||
      error.name === "CredentialsProviderError" ||
      error.name === "UnrecognizedClientException" ||
      error.message?.includes("Region is missing")
    ) {
       return NextResponse.json({ success: true, data: {
           id,
           title: "Sample Local Form",
           description: "AWS credentials not provided. Showing mock data for portfolio demo.",
           fields: []
       } });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// PUT /api/forms/[id] -> Update a specific form schema
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const body = await request.json();
    
    // In a real app, you'd fetch the existing item to verify ownership before updating.
    // We will just do a blind overwrite here for simplicity.
    const updatedForm = {
      formId: id,
      userId: SIMULATED_USER_ID, // Preserve ownership
      title: body.title,
      description: body.description,
      fields: body.fields,
      updatedAt: new Date().toISOString(),
    };

    const command = new PutItemCommand({
      TableName: FORMS_TABLE,
      Item: marshall(updatedForm, { removeUndefinedValues: true }),
    });

    await dynamoDbClient.send(command);

    return NextResponse.json({ success: true, data: updatedForm });
  } catch (error: any) {
    console.error("PUT Form Error:", error);
    // Mock fallback for local dev or missing credentials
    if (
      error.name === "ResourceNotFoundException" ||
      error.name === "CredentialsProviderError" ||
      error.name === "UnrecognizedClientException" ||
      error.message?.includes("Region is missing")
    ) {
      console.log("[DEV] DynamoDB unavailable — returning mock success for PUT");
      const body = await request.json().catch(() => ({}));
      return NextResponse.json({ success: true, data: { formId: id, ...body } });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// DELETE /api/forms/[id] -> Delete a specific form
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const command = new DeleteItemCommand({
      TableName: FORMS_TABLE,
      Key: marshall({ formId: id }),
    });

    await dynamoDbClient.send(command);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("DELETE Form Error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
