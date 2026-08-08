import { NextRequest, NextResponse } from "next/server";

// Mock AI response for demo/testing purposes (no API key needed)
const MOCK_FORMS: Record<string, any> = {
  default: {
    title: "Job Application Form",
    description: "Apply for an open position at our company. Please fill out all required fields.",
    fields: [
      { type: "heading", label: "Personal Information", required: false },
      { type: "text", label: "Full Name", required: true, placeholder: "John Doe" },
      { type: "text", label: "Email Address", required: true, placeholder: "john@example.com" },
      { type: "text", label: "Phone Number", required: true, placeholder: "+1 (555) 000-0000" },
      { type: "text", label: "LinkedIn Profile", required: false, placeholder: "https://linkedin.com/in/yourname" },
      { type: "divider", label: "", required: false },
      { type: "heading", label: "Position Details", required: false },
      { type: "select", label: "Position Applying For", required: true, options: ["Software Engineer", "Product Manager", "UX Designer", "Data Analyst", "Marketing Specialist"] },
      { type: "select", label: "Employment Type", required: true, options: ["Full-time", "Part-time", "Contract", "Internship"] },
      { type: "text", label: "Expected Salary (Annual)", required: false, placeholder: "e.g. $80,000" },
      { type: "date", label: "Available Start Date", required: true },
      { type: "divider", label: "", required: false },
      { type: "heading", label: "Experience & Skills", required: false },
      { type: "number", label: "Years of Experience", required: true, placeholder: "e.g. 5" },
      { type: "checkbox", label: "Technical Skills", required: false, options: ["JavaScript", "Python", "React", "Node.js", "SQL", "AWS", "Docker", "Figma"] },
      { type: "textarea", label: "Tell us about yourself", required: true, placeholder: "Briefly describe your background, key achievements, and why you're a great fit..." },
      { type: "textarea", label: "Why do you want to work with us?", required: true, placeholder: "Tell us what excites you about this role and our company..." },
      { type: "divider", label: "", required: false },
      { type: "heading", label: "Documents", required: false },
      { type: "file", label: "Upload Resume / CV", required: true },
      { type: "file", label: "Upload Cover Letter", required: false },
      { type: "toggle", label: "I agree to the terms and privacy policy", required: true },
    ],
  },
};

function generateMockForm(prompt: string): any {
  const lower = prompt.toLowerCase();

  if (lower.includes("survey") || lower.includes("feedback") || lower.includes("satisfaction")) {
    return {
      title: "Customer Satisfaction Survey",
      description: "We value your feedback! Please take a moment to share your experience with us.",
      fields: [
        { type: "heading", label: "Your Experience", required: false },
        { type: "rating", label: "Overall Satisfaction", required: true },
        { type: "radio", label: "How did you hear about us?", required: true, options: ["Social Media", "Google Search", "Friend/Family", "Advertisement", "Other"] },
        { type: "checkbox", label: "What did you enjoy most?", required: false, options: ["Product Quality", "Customer Service", "Pricing", "Delivery Speed", "Website Experience"] },
        { type: "divider", label: "", required: false },
        { type: "textarea", label: "What could we improve?", required: false, placeholder: "Share any suggestions or concerns..." },
        { type: "text", label: "Email (optional, for follow-up)", required: false, placeholder: "your@email.com" },
        { type: "toggle", label: "I consent to being contacted for feedback follow-up", required: false },
      ],
    };
  }

  if (lower.includes("contact") || lower.includes("inquiry") || lower.includes("enquiry")) {
    return {
      title: "Contact Us",
      description: "Have a question or need help? Fill out the form and we'll get back to you within 24 hours.",
      fields: [
        { type: "text", label: "Your Name", required: true, placeholder: "Jane Smith" },
        { type: "text", label: "Email Address", required: true, placeholder: "jane@example.com" },
        { type: "text", label: "Phone Number", required: false, placeholder: "+1 (555) 000-0000" },
        { type: "select", label: "Subject", required: true, options: ["General Inquiry", "Technical Support", "Billing", "Partnership", "Other"] },
        { type: "textarea", label: "Message", required: true, placeholder: "Describe your question or issue in detail..." },
        { type: "toggle", label: "I agree to the privacy policy", required: true },
      ],
    };
  }

  if (lower.includes("registration") || lower.includes("event") || lower.includes("signup") || lower.includes("sign up")) {
    return {
      title: "Event Registration",
      description: "Register for our upcoming event. Spots are limited — secure yours today!",
      fields: [
        { type: "heading", label: "Attendee Details", required: false },
        { type: "text", label: "Full Name", required: true, placeholder: "Your full name" },
        { type: "text", label: "Email Address", required: true, placeholder: "your@email.com" },
        { type: "text", label: "Organization / Company", required: false, placeholder: "Where do you work?" },
        { type: "select", label: "Ticket Type", required: true, options: ["General Admission", "VIP", "Student", "Speaker / Presenter"] },
        { type: "divider", label: "", required: false },
        { type: "heading", label: "Preferences", required: false },
        { type: "radio", label: "Dietary Requirements", required: false, options: ["None", "Vegetarian", "Vegan", "Gluten-Free", "Other"] },
        { type: "checkbox", label: "Sessions of Interest", required: false, options: ["Keynote", "Workshop A", "Workshop B", "Panel Discussion", "Networking Lunch"] },
        { type: "toggle", label: "I agree to the terms and conditions", required: true },
      ],
    };
  }

  // Default: job application
  return MOCK_FORMS.default;
}

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();

    if (!prompt) {
      return NextResponse.json(
        { success: false, error: "Prompt is required" },
        { status: 400 }
      );
    }

    // Simulate a slight delay for realistic UX
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const generatedForm = generateMockForm(prompt);

    return NextResponse.json({ success: true, data: generatedForm });
  } catch (error: any) {
    console.error("AI Generation Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to generate form" },
      { status: 500 }
    );
  }
}
