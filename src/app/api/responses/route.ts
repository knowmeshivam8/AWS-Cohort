import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { formId, answers } = body;

    if (!formId || !answers) {
      return NextResponse.json({ success: false, error: "Missing formId or answers" }, { status: 400 });
    }

    const responseId = uuidv4();
    const mockResponse = {
      responseId,
      formId,
      answers,
      submittedAt: new Date().toISOString(),
    };

    console.log(`[DEV] Portfolio Mode — mocked response submission for form ${formId}`);

    return NextResponse.json({ success: true, data: mockResponse }, { status: 201 });
  } catch (error: any) {
    console.error("POST Response Error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
