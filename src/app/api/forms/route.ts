import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

// ── Global singleton in-memory store (shared across all route files) ──────────
declare global {
  var __formsStore: Map<string, any> | undefined;
}

function getStore(): Map<string, any> {
  if (!global.__formsStore) {
    global.__formsStore = new Map();
    // Seed with demo forms on first initialization
    SEED_FORMS.forEach((form) => global.__formsStore!.set(form.formId, form));
  }
  return global.__formsStore;
}
const SEED_FORMS = [
  {
    formId: "form-demo-1",
    userId: "user-123",
    title: "Job Application Form",
    description: "Apply for an open position at our company. Please fill out all required fields.",
    fields: [
      { id: "f1", type: "heading", label: "Personal Information", required: false },
      { id: "f2", type: "text", label: "Full Name", required: true, placeholder: "John Doe" },
      { id: "f3", type: "text", label: "Email Address", required: true, placeholder: "john@example.com" },
      { id: "f4", type: "text", label: "Phone Number", required: true, placeholder: "+1 (555) 000-0000" },
      { id: "f5", type: "divider", label: "", required: false },
      { id: "f6", type: "heading", label: "Position Details", required: false },
      { id: "f7", type: "select", label: "Position Applying For", required: true, options: ["Software Engineer", "Product Manager", "UX Designer", "Data Analyst"] },
      { id: "f8", type: "select", label: "Employment Type", required: true, options: ["Full-time", "Part-time", "Contract", "Internship"] },
      { id: "f9", type: "date", label: "Available Start Date", required: true },
      { id: "f10", type: "divider", label: "", required: false },
      { id: "f11", type: "heading", label: "Experience", required: false },
      { id: "f12", type: "number", label: "Years of Experience", required: true, placeholder: "e.g. 5" },
      { id: "f13", type: "textarea", label: "Tell us about yourself", required: true, placeholder: "Briefly describe your background..." },
      { id: "f14", type: "file", label: "Upload Resume / CV", required: true },
      { id: "f15", type: "toggle", label: "I agree to the terms and privacy policy", required: true },
    ],
    status: "active",
    responseCount: 12,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    formId: "form-demo-2",
    userId: "user-123",
    title: "Customer Satisfaction Survey",
    description: "We value your feedback! Please take a moment to share your experience with us.",
    fields: [
      { id: "g1", type: "heading", label: "Your Experience", required: false },
      { id: "g2", type: "rating", label: "Overall Satisfaction", required: true },
      { id: "g3", type: "radio", label: "How did you hear about us?", required: true, options: ["Social Media", "Google Search", "Friend/Family", "Advertisement", "Other"] },
      { id: "g4", type: "checkbox", label: "What did you enjoy most?", required: false, options: ["Product Quality", "Customer Service", "Pricing", "Delivery Speed"] },
      { id: "g5", type: "divider", label: "", required: false },
      { id: "g6", type: "textarea", label: "What could we improve?", required: false, placeholder: "Share any suggestions..." },
      { id: "g7", type: "text", label: "Email (for follow-up)", required: false, placeholder: "your@email.com" },
    ],
    status: "active",
    responseCount: 34,
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    formId: "form-demo-3",
    userId: "user-123",
    title: "Event Registration",
    description: "Register for our upcoming tech conference. Spots are limited!",
    fields: [
      { id: "h1", type: "text", label: "Full Name", required: true, placeholder: "Your full name" },
      { id: "h2", type: "text", label: "Email Address", required: true, placeholder: "your@email.com" },
      { id: "h3", type: "text", label: "Organization / Company", required: false, placeholder: "Where do you work?" },
      { id: "h4", type: "select", label: "Ticket Type", required: true, options: ["General Admission", "VIP", "Student", "Speaker"] },
      { id: "h5", type: "radio", label: "Dietary Requirements", required: false, options: ["None", "Vegetarian", "Vegan", "Gluten-Free"] },
      { id: "h6", type: "checkbox", label: "Sessions of Interest", required: false, options: ["Keynote", "Workshop A", "Workshop B", "Panel Discussion", "Networking"] },
      { id: "h7", type: "toggle", label: "I agree to the terms and conditions", required: true },
    ],
    status: "active",
    responseCount: 5,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// Seed on first load
SEED_FORMS.forEach((form) => {
  // will be initialized via getStore() lazily
  void form;
});

// ── GET /api/forms ─────────────────────────────────────────────────────────────
export async function GET(request: NextRequest) {
  try {
    const store = getStore();
    const forms = Array.from(store.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    return NextResponse.json({ success: true, data: forms });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// ── POST /api/forms ────────────────────────────────────────────────────────────
export async function POST(request: NextRequest) {
  try {
    const store = getStore();
    const body = await request.json();
    const formId = uuidv4();
    const newForm = {
      formId,
      userId: "user-123",
      title: body.title || "Untitled Form",
      description: body.description || "",
      fields: (body.fields || []).map((f: any, i: number) => ({
        ...f,
        id: f.id || `field-${formId}-${i}`,
      })),
      status: "active",
      responseCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    store.set(formId, newForm);
    console.log(`[Forms] Created form: ${formId} — "${newForm.title}"`);
    return NextResponse.json({ success: true, data: newForm }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
