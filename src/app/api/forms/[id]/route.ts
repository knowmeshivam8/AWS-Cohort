import { NextRequest, NextResponse } from "next/server";

const SIMULATED_USER_ID = "user-123";

// GET /api/forms/[id] -> Get a specific form
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    return NextResponse.json({ success: true, data: {
        id,
        title: "Sample Local Form",
        description: "Portfolio mode: Mock data.",
        fields: []
    } });
  } catch (error: any) {
    console.error("GET Form by ID Error:", error);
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
    const body = await request.json().catch(() => ({}));
    console.log("[DEV] Portfolio Mode — returning mock success for PUT");
    return NextResponse.json({ success: true, data: { formId: id, ...body } });
  } catch (error: any) {
    console.error("PUT Form Error:", error);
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
    console.log(`[DEV] Portfolio Mode — returning mock success for DELETE form ${id}`);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("DELETE Form Error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
