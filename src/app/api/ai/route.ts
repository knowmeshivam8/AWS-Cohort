import { NextRequest, NextResponse } from "next/server";
import { OpenAI } from "openai";
import { z } from "zod";
import { zodResponseFormat } from "openai/helpers/zod";

const FormFieldSchema = z.object({
  type: z.enum([
    "text",
    "textarea",
    "select",
    "radio",
    "checkbox",
    "number",
    "date",
    "file",
    "toggle",
    "rating",
    "heading",
    "divider",
  ]),
  label: z.string(),
  required: z.boolean(),
  placeholder: z.string().optional(),
  options: z.array(z.string()).optional(),
  helpText: z.string().optional(),
});

const FormSchemaResponse = z.object({
  title: z.string(),
  description: z.string(),
  fields: z.array(FormFieldSchema),
});

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();

    if (!prompt) {
      return NextResponse.json(
        { success: false, error: "Prompt is required" },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { success: false, error: "OPENAI_API_KEY is not configured on the server." },
        { status: 500 }
      );
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const completion = await openai.beta.chat.completions.parse({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are an expert form designer. The user will ask you to generate a form based on a description. " +
            "You must generate a form with appropriate fields, a title, and a description. " +
            "For multiple choice questions (select, radio, checkbox), provide a list of options. " +
            "Use 'heading' and 'divider' to logically organize long forms.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: zodResponseFormat(FormSchemaResponse, "form_schema"),
    });

    const generatedForm = completion.choices[0]?.message.parsed;

    if (!generatedForm) {
      throw new Error("Failed to parse response from OpenAI");
    }

    return NextResponse.json({ success: true, data: generatedForm });
  } catch (error: any) {
    console.error("AI Generation Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to generate form" },
      { status: 500 }
    );
  }
}
