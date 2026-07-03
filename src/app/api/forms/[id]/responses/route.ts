import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    console.log(`[DEV] Portfolio Mode — mocked fetching responses for form ${id}`);
    return NextResponse.json({ success: true, data: [] });
  } catch (error: any) {
    console.error("GET Responses by Form ID Error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
