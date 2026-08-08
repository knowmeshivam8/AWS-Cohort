import { NextRequest, NextResponse } from "next/server";

// Import the shared in-memory store from the parent route
// Since Next.js runs each route handler in its own module scope,
// we use a global singleton to share state across routes.
declare global {
  var __formsStore: Map<string, any> | undefined;
}

function getStore(): Map<string, any> {
  if (!global.__formsStore) {
    global.__formsStore = new Map();
  }
  return global.__formsStore;
}

// GET /api/forms/[id] -> Get a specific form
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const store = getStore();
    const form = store.get(id);
    if (!form) {
      return NextResponse.json({ success: false, error: "Form not found" }, { status: 404 });
    }
    // Also attach mock responses for demo purposes
    const mockResponses = (form as any).mockResponses || [];
    return NextResponse.json({ success: true, data: { ...form, formId: id }, responses: mockResponses });
  } catch (error: any) {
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
    const store = getStore();
    const existing = store.get(id) || {};
    const body = await request.json().catch(() => ({}));
    const updated = {
      ...existing,
      ...body,
      formId: id,
      updatedAt: new Date().toISOString(),
    };
    store.set(id, updated);
    console.log(`[Forms] Updated form: ${id}`);
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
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
    const store = getStore();
    store.delete(id);
    console.log(`[Forms] Deleted form: ${id}`);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
