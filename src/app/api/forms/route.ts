import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

// Note: In a real app, you would fetch the user ID from the session.
const SIMULATED_USER_ID = "user-123";

// GET /api/forms -> Get all forms for the current user
export async function GET(request: NextRequest) {
  try {
    // Portfolio Mode: Return empty array or mock forms
    return NextResponse.json({ success: true, data: [] });
  } catch (error: any) {
    console.error("GET Forms Error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST /api/forms -> Create a new form
export async function POST(request: NextRequest) {
  let body: any = {};
  try {
    body = await request.json();
    const mockFormId = uuidv4();
    const mockForm = {
      formId: mockFormId,
      userId: SIMULATED_USER_ID,
      title: body.title || "Untitled Form",
      description: body.description || "",
      fields: body.fields || [],
      createdAt: new Date().toISOString(),
    };
    
    console.log("[DEV] Portfolio Mode — returning mock form:", mockFormId);
    return NextResponse.json({ success: true, data: mockForm }, { status: 201 });
  } catch (error: any) {
    console.error("POST Form Error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

