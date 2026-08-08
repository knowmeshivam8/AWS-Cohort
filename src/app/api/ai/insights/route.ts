import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(request: NextRequest) {
  try {
    const { form, responses } = await request.json();

    if (!form || !responses || !Array.isArray(responses)) {
      return NextResponse.json(
        { success: false, error: "Invalid data provided. Form and responses array are required." },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { success: false, error: "GEMINI_API_KEY is not configured on the server." },
        { status: 500 }
      );
    }

    if (responses.length === 0) {
      return NextResponse.json(
        { success: false, error: "No responses to analyze." },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const formData = {
      title: form.title,
      description: form.description,
      fields: form.fields?.map((f: any) => ({ id: f.id, label: f.label, type: f.type }))
    };
    const responseData = responses.map((r: any) => r.data);

    const systemPrompt = `You are an expert data analyst. Analyze the form responses and return insights as JSON.
Return ONLY valid JSON with no markdown or code blocks, in this exact format:
{
  "summary": "A 1-2 sentence high-level summary of the responses",
  "keyTakeaways": ["takeaway 1", "takeaway 2", "takeaway 3"],
  "sentiment": "Positive|Neutral|Negative|Mixed"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-lite",
      contents: `${systemPrompt}\n\nForm: ${JSON.stringify(formData)}\n\nResponses: ${JSON.stringify(responseData)}`,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text ?? "";
    const jsonText = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    const insights = JSON.parse(jsonText);

    return NextResponse.json({ success: true, data: insights });
  } catch (error: any) {
    console.error("AI Insights Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to generate insights" },
      { status: 500 }
    );
  }
}
