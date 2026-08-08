"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import {
  ArrowLeft, ArrowRight, ChevronLeft,
  FileText, ClipboardList, Star, Users, ShoppingCart,
  MessageSquare, HelpCircle, BarChart3, Briefcase,
  Zap, Check, Sparkles, Type, AlignLeft, List,
  CheckSquare, CircleDot, Calendar, UploadCloud, ToggleLeft,
  Hash, Phone, Mail, Globe, Loader2
} from "lucide-react";
import { cn } from "@/lib/utils";

// ── STEP 1: TEMPLATE CATEGORIES ──────────────────────────────────────────────

const TEMPLATES = [
  {
    id: "ai",
    icon: Sparkles,
    label: "Generate with AI",
    desc: "Describe your form and let AI build it instantly",
    color: "#8a2be2",
    bg: "from-[#4361ee]/20 to-[#7209b7]/20",
    border: "border-purple-300 hover:border-purple-500",
    popular: true,
    fields: [],
  },
  {
    id: "blank",
    icon: FileText,
    label: "Blank Form",
    desc: "Start from scratch with a clean canvas",
    color: "#4361ee",
    bg: "from-[#4361ee]/10 to-[#4361ee]/5",
    border: "border-[#4361ee]/20 hover:border-[#4361ee]/60",
    popular: false,
    fields: [],
  },
  {
    id: "contact",
    icon: MessageSquare,
    label: "Contact Form",
    desc: "Name, email, message — the classic",
    color: "#7209b7",
    bg: "from-[#7209b7]/10 to-[#7209b7]/5",
    border: "border-[#7209b7]/20 hover:border-[#7209b7]/60",
    popular: true,
    fields: ["Name", "Email", "Phone", "Message"],
  },
  {
    id: "survey",
    icon: ClipboardList,
    label: "Survey",
    desc: "Multi-question survey with ratings",
    color: "#f72585",
    bg: "from-[#f72585]/10 to-[#f72585]/5",
    border: "border-[#f72585]/20 hover:border-[#f72585]/60",
    popular: false,
    fields: ["Overall Rating", "Feedback", "Would Recommend?"],
  },
  {
    id: "feedback",
    icon: Star,
    label: "Feedback Form",
    desc: "Collect product / service ratings",
    color: "#f4a261",
    bg: "from-[#f4a261]/10 to-[#f4a261]/5",
    border: "border-[#f4a261]/20 hover:border-[#f4a261]/60",
    popular: false,
    fields: ["Rating", "What did you love?", "What can we improve?"],
  },
  {
    id: "registration",
    icon: Users,
    label: "Registration",
    desc: "Event / membership sign-up form",
    color: "#06d6a0",
    bg: "from-[#06d6a0]/10 to-[#06d6a0]/5",
    border: "border-[#06d6a0]/20 hover:border-[#06d6a0]/60",
    popular: false,
    fields: ["Full Name", "Email", "Phone", "Organization"],
  },
  {
    id: "order",
    icon: ShoppingCart,
    label: "Order Form",
    desc: "Product selection and checkout form",
    color: "#4cc9f0",
    bg: "from-[#4cc9f0]/10 to-[#4cc9f0]/5",
    border: "border-[#4cc9f0]/20 hover:border-[#4cc9f0]/60",
    popular: false,
    fields: ["Product", "Quantity", "Delivery Address", "Notes"],
  },
  {
    id: "job",
    icon: Briefcase,
    label: "Job Application",
    desc: "Resume + details collection form",
    color: "#3a0ca3",
    bg: "from-[#3a0ca3]/10 to-[#3a0ca3]/5",
    border: "border-[#3a0ca3]/20 hover:border-[#3a0ca3]/60",
    popular: false,
    fields: ["Full Name", "Email", "Resume Upload", "Cover Letter"],
  },
  {
    id: "quiz",
    icon: HelpCircle,
    label: "Quiz / Test",
    desc: "Multiple choice questions with scoring",
    color: "#e63946",
    bg: "from-[#e63946]/10 to-[#e63946]/5",
    border: "border-[#e63946]/20 hover:border-[#e63946]/60",
    popular: false,
    fields: ["Question 1", "Question 2", "Question 3"],
  },
];

// ── STEP 2: FIELD TYPE PICKER ─────────────────────────────────────────────────

const FIELD_TYPES = [
  { id: "text", icon: Type, label: "Text Input", color: "#4361ee" },
  { id: "textarea", icon: AlignLeft, label: "Textarea", color: "#7209b7" },
  { id: "number", icon: Hash, label: "Number", color: "#f72585" },
  { id: "email", icon: Mail, label: "Email", color: "#06d6a0" },
  { id: "phone", icon: Phone, label: "Phone", color: "#4cc9f0" },
  { id: "select", icon: List, label: "Dropdown", color: "#f4a261" },
  { id: "checkbox", icon: CheckSquare, label: "Checkbox", color: "#3a0ca3" },
  { id: "radio", icon: CircleDot, label: "Radio", color: "#e63946" },
  { id: "date", icon: Calendar, label: "Date Picker", color: "#4361ee" },
  { id: "file", icon: UploadCloud, label: "File Upload", color: "#7209b7" },
  { id: "toggle", icon: ToggleLeft, label: "Toggle", color: "#06d6a0" },
  { id: "url", icon: Globe, label: "Website URL", color: "#f72585" },
];

// ── FORM DETAILS STEP ─────────────────────────────────────────────────────────

interface FormDetails {
  title: string;
  description: string;
  selectedFields: string[];
}

const TOTAL_STEPS = 3;

function StepIndicator({ current }: { current: number }) {
  const steps = ["Choose Template", "Customize Fields", "Form Details"];
  return (
    <div className="flex items-center gap-3">
      {steps.map((label, i) => {
        const step = i + 1;
        const done = step < current;
        const active = step === current;
        return (
          <React.Fragment key={step}>
            <div className="flex items-center gap-2">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition-all duration-300",
                  done
                    ? "bg-[#4361ee] text-white"
                    : active
                    ? "bg-[#4361ee] text-white shadow-lg shadow-[#4361ee]/30"
                    : "bg-slate-100 text-slate-400"
                )}
              >
                {done ? <Check className="w-4 h-4" /> : step}
              </div>
              <span
                className={cn(
                  "text-xs font-semibold hidden md:block",
                  active ? "text-slate-900" : "text-slate-400"
                )}
              >
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={cn(
                  "flex-1 h-[2px] rounded-full transition-all duration-500",
                  done ? "bg-[#4361ee]" : "bg-slate-200"
                )}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export default function NewFormPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState<string>("blank");
  const [selectedFields, setSelectedFields] = useState<string[]>([]);
  const [formDetails, setFormDetails] = useState<FormDetails>({
    title: "",
    description: "",
    selectedFields: [],
  });
  const [isCreating, setIsCreating] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");

  // When template is chosen, pre-fill fields
  const handleSelectTemplate = (templateId: string) => {
    setSelectedTemplate(templateId);
    const tpl = TEMPLATES.find((t) => t.id === templateId);
    if (tpl && tpl.fields.length > 0) {
      // Auto-select matching field types for the template
      const mapping: Record<string, string[]> = {
        contact: ["text", "email", "phone", "textarea"],
        survey: ["radio", "textarea", "checkbox"],
        feedback: ["radio", "textarea"],
        registration: ["text", "email", "phone", "text"],
        order: ["select", "number", "textarea"],
        job: ["text", "email", "file", "textarea"],
        quiz: ["radio", "checkbox"],
        blank: [],
      };
      setSelectedFields(mapping[templateId] || []);
    } else {
      setSelectedFields([]);
    }
  };

  const toggleField = (fieldId: string) => {
    setSelectedFields((prev) =>
      prev.includes(fieldId) ? prev.filter((f) => f !== fieldId) : [...prev, fieldId]
    );
  };

  const [createError, setCreateError] = useState<string | null>(null);

  const getTemplateFields = (templateId: string, fallbackTypes: string[]) => {
    // Return semantic predefined layouts for our main templates
    switch (templateId) {
      case "contact":
        return [
          { type: "text", label: "Full Name", required: true, placeholder: "Jane Doe" },
          { type: "email", label: "Email Address", required: true, placeholder: "jane@example.com" },
          { type: "phone", label: "Phone Number", required: false, placeholder: "+1 (555) 000-0000" },
          { type: "textarea", label: "Message", required: true, placeholder: "How can we help you?" },
        ];
      case "job":
        return [
          { type: "heading", label: "Personal Information", required: false },
          { type: "text", label: "Full Name", required: true, placeholder: "John Doe" },
          { type: "email", label: "Email Address", required: true, placeholder: "john@example.com" },
          { type: "phone", label: "Phone Number", required: true },
          { type: "text", label: "LinkedIn Profile URL", required: false },
          { type: "divider", label: "", required: false },
          { type: "heading", label: "Application Details", required: false },
          { type: "text", label: "Position Applying For", required: true, placeholder: "e.g. Frontend Developer" },
          { type: "file", label: "Upload Resume / CV", required: true },
          { type: "textarea", label: "Cover Letter", required: false, placeholder: "Tell us why you're a great fit..." },
        ];
      case "survey":
        return [
          { type: "rating", label: "How would you rate your experience?", required: true },
          { type: "radio", label: "Would you recommend us to a friend?", required: true, options: ["Definitely", "Maybe", "Not really"] },
          { type: "textarea", label: "What could we improve?", required: false },
        ];
      case "feedback":
        return [
          { type: "rating", label: "Overall Satisfaction", required: true },
          { type: "textarea", label: "What did you love?", required: false },
          { type: "textarea", label: "What can we improve?", required: false },
        ];
      case "registration":
        return [
          { type: "text", label: "Full Name", required: true },
          { type: "email", label: "Email Address", required: true },
          { type: "text", label: "Organization / Company", required: false },
          { type: "radio", label: "Ticket Type", required: true, options: ["General Admission", "VIP"] },
        ];
      case "order":
        return [
          { type: "text", label: "Full Name", required: true },
          { type: "email", label: "Email Address", required: true },
          { type: "select", label: "Select Product", required: true, options: ["Basic Plan", "Pro Plan", "Enterprise Plan"] },
          { type: "number", label: "Quantity", required: true, placeholder: "1" },
          { type: "textarea", label: "Delivery Address", required: true },
        ];
      case "quiz":
        return [
          { type: "radio", label: "Question 1", required: true, options: ["Option A", "Option B", "Option C"] },
          { type: "radio", label: "Question 2", required: true, options: ["Option A", "Option B", "Option C"] },
          { type: "radio", label: "Question 3", required: true, options: ["Option A", "Option B", "Option C"] },
        ];
      default:
        // For blank or unknown templates, just map the selected field types generically
        return fallbackTypes.map((type) => {
          const base = { type, required: false };
          switch(type) {
            case 'text': return { ...base, label: 'Short Text' };
            case 'textarea': return { ...base, label: 'Long Text' };
            case 'email': return { ...base, label: 'Email Address' };
            case 'phone': return { ...base, label: 'Phone Number' };
            case 'select': return { ...base, label: 'Dropdown', options: ['Option 1', 'Option 2'] };
            case 'checkbox': return { ...base, label: 'Checkbox List', options: ['Option 1'] };
            case 'radio': return { ...base, label: 'Multiple Choice', options: ['Option 1', 'Option 2'] };
            case 'number': return { ...base, label: 'Number' };
            case 'date': return { ...base, label: 'Date Picker' };
            case 'file': return { ...base, label: 'File Upload' };
            case 'toggle': return { ...base, label: 'Toggle Switch' };
            case 'url': return { ...base, label: 'Website URL' };
            default: return { ...base, label: 'New Field' };
          }
        });
    }
  };

  const handleCreate = async () => {
    const title = formDetails.title.trim();
    if (!title) return;
    setCreateError(null);
    setIsCreating(true);
    console.log("[Wizard] Submitting form creation:", { title, description: formDetails.description });
    try {
      const response = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description: formDetails.description || "Please fill out this form.",
          fields: getTemplateFields(selectedTemplate, selectedFields),
        }),
      });
      console.log("[Wizard] API response status:", response.status);
      const result = await response.json();
      console.log("[Wizard] API result:", result);
      if (result.success && result.data?.formId) {
        console.log("[Wizard] Navigating to:", `/dashboard/forms/${result.data.formId}/edit`);
        router.push(`/dashboard/forms/${result.data.formId}/edit`);
      } else {
        setCreateError(result.error || "Failed to create form. Please try again.");
      }
    } catch (error) {
      console.error("[Wizard] Error creating form:", error);
      setCreateError("Network error — please check your connection and try again.");
    } finally {
      setIsCreating(false);
    }
  };

  const handleAICreate = async () => {
    if (!aiPrompt.trim()) return;
    setCreateError(null);
    setIsCreating(true);
    try {
      // 1. Generate schema
      const aiRes = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: aiPrompt }),
      });
      const aiResult = await aiRes.json();
      if (!aiRes.ok || !aiResult.success) throw new Error(aiResult.error || "AI Generation failed");
      
      const generatedForm = aiResult.data;

      // 2. Create form in DB
      const dbRes = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: generatedForm.title,
          description: generatedForm.description || "Generated by AI",
          fields: generatedForm.fields,
        }),
      });
      const dbResult = await dbRes.json();
      if (dbResult.success && dbResult.data?.formId) {
        router.push(`/dashboard/forms/${dbResult.data.formId}/edit`);
      } else {
        throw new Error(dbResult.error || "Failed to save generated form");
      }
    } catch (err: any) {
      console.error("[Wizard] Error generating form:", err);
      setCreateError(err.message || "Failed to create AI form");
    } finally {
      setIsCreating(false);
    }
  };


  const canAdvance =
    step === 1
      ? !!selectedTemplate
      : step === 2
      ? (selectedTemplate === "ai" ? aiPrompt.trim().length > 0 : true)
      : formDetails.title.trim().length > 0;

  const selectedTpl = TEMPLATES.find((t) => t.id === selectedTemplate);

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-8">
        {/* ── Page header with back button ── */}
        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ x: -3 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => (step > 1 ? setStep((s) => s - 1) : router.back())}
            className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors group"
          >
            <div className="w-8 h-8 rounded-full border border-slate-200 bg-white shadow-sm flex items-center justify-center group-hover:border-[#4361ee]/40 group-hover:shadow-md transition-all">
              <ChevronLeft className="w-4 h-4" />
            </div>
            {step > 1 ? "Back" : "Dashboard"}
          </motion.button>

          <div className="flex-1 ml-2">
            <StepIndicator current={step} />
          </div>
        </div>

        {/* ── Step content ── */}
        <AnimatePresence mode="wait">
          {/* STEP 1 — Choose Template */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-8">
                <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">
                  Choose a template
                </h1>
                <p className="text-slate-500 font-medium">
                  Pick a starting point or start from a blank canvas. You can fully customize everything next.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {TEMPLATES.map((tpl) => {
                  const Icon = tpl.icon;
                  const isSelected = selectedTemplate === tpl.id;
                  return (
                    <motion.button
                      key={tpl.id}
                      whileHover={{ y: -4, scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => handleSelectTemplate(tpl.id)}
                      className={cn(
                        "relative text-left p-5 rounded-2xl border-2 transition-all duration-200 bg-white shadow-sm hover:shadow-lg group",
                        isSelected
                          ? `bg-gradient-to-br ${tpl.bg} border-2 shadow-lg`
                          : `border-slate-200 ${tpl.border}`
                      )}
                      style={{
                        borderColor: isSelected ? tpl.color : undefined,
                        boxShadow: isSelected ? `0 0 0 3px ${tpl.color}20` : undefined,
                      }}
                    >
                      {/* Popular badge */}
                      {tpl.popular && (
                        <div className="absolute -top-2 -right-2 bg-[#f72585] text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full shadow-sm">
                          Popular
                        </div>
                      )}
                      {/* Selected checkmark */}
                      {isSelected && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute top-3 right-3 w-5 h-5 rounded-full bg-[#4361ee] flex items-center justify-center shadow-sm"
                        >
                          <Check className="w-3 h-3 text-white" />
                        </motion.div>
                      )}
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-all"
                        style={{ backgroundColor: `${tpl.color}15`, border: `1px solid ${tpl.color}25` }}
                      >
                        <Icon className="w-5 h-5" style={{ color: tpl.color }} />
                      </div>
                      <div className="font-bold text-sm text-slate-900 mb-1">{tpl.label}</div>
                      <div className="text-xs text-slate-500 leading-relaxed">{tpl.desc}</div>

                      {/* Fields preview */}
                      {tpl.fields.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1">
                          {tpl.fields.slice(0, 3).map((f) => (
                            <span
                              key={f}
                              className="text-[9px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded-md"
                              style={{ backgroundColor: `${tpl.color}12`, color: tpl.color }}
                            >
                              {f}
                            </span>
                          ))}
                          {tpl.fields.length > 3 && (
                            <span className="text-[9px] font-bold text-slate-400 px-1.5 py-0.5">
                              +{tpl.fields.length - 3} more
                            </span>
                          )}
                        </div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 2 — Choose Field Types OR AI Prompt */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {selectedTemplate === "ai" ? (
                <div className="max-w-2xl mx-auto mt-4 mb-20 space-y-6">
                  <div className="text-center space-y-3">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#4361ee]/20 to-[#7209b7]/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border-2 border-purple-100">
                      <Sparkles className="w-8 h-8 text-[#7209b7]" />
                    </div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                      What are you building?
                    </h1>
                    <p className="text-slate-500 font-medium">
                      Describe the purpose of your form and our AI will instantly generate the perfect schema.
                    </p>
                  </div>
                  
                  <textarea
                    autoFocus
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    placeholder="e.g. A customer satisfaction survey for my local coffee shop..."
                    className="w-full h-40 p-5 border-2 border-slate-200 bg-white rounded-2xl text-slate-900 font-medium text-base resize-none focus:outline-none focus:border-[#7209b7] focus:ring-4 focus:ring-[#7209b7]/10 transition-all placeholder:text-slate-300"
                  />
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <div className="flex items-center gap-3 mb-2">
                      <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                        Pick your fields
                      </h1>
                      {selectedTpl && (
                        <span
                          className="text-sm font-bold px-3 py-1 rounded-full"
                          style={{ backgroundColor: `${selectedTpl.color}15`, color: selectedTpl.color }}
                        >
                          {selectedTpl.label}
                        </span>
                      )}
                    </div>
                    <p className="text-slate-500 font-medium">
                      Select the field types you want in your form. You can add, remove, and reorder everything in the builder.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-6">
                    {FIELD_TYPES.map((field) => {
                      const Icon = field.icon;
                      const isSelected = selectedFields.includes(field.id);
                      return (
                        <motion.button
                          key={field.id}
                          whileHover={{ y: -3 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => toggleField(field.id)}
                          className={cn(
                            "relative flex flex-col items-center gap-2.5 p-4 rounded-2xl border-2 transition-all duration-200 bg-white shadow-sm hover:shadow-md",
                            isSelected ? "shadow-md" : "border-slate-200 hover:border-slate-300"
                          )}
                          style={{
                            borderColor: isSelected ? field.color : undefined,
                            backgroundColor: isSelected ? `${field.color}08` : undefined,
                            boxShadow: isSelected ? `0 0 0 3px ${field.color}15` : undefined,
                          }}
                        >
                          {isSelected && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="absolute top-2 right-2 w-4 h-4 rounded-full flex items-center justify-center"
                              style={{ backgroundColor: field.color }}
                            >
                              <Check className="w-2.5 h-2.5 text-white" />
                            </motion.div>
                          )}
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center"
                            style={{ backgroundColor: `${field.color}15` }}
                          >
                            <Icon className="w-5 h-5" style={{ color: field.color }} />
                          </div>
                          <span className="text-xs font-bold text-slate-700 text-center leading-tight">
                            {field.label}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Selection summary */}
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-200">
                    <div className="w-8 h-8 rounded-full bg-[#4361ee]/10 flex items-center justify-center shrink-0">
                      <BarChart3 className="w-4 h-4 text-[#4361ee]" />
                    </div>
                    <div className="flex-1">
                      {selectedFields.length === 0 ? (
                        <span className="text-sm text-slate-500">
                          No fields selected — you'll start with a blank canvas in the builder.
                        </span>
                      ) : (
                        <span className="text-sm font-semibold text-slate-700">
                          <span className="text-[#4361ee] font-black">{selectedFields.length}</span> field type{selectedFields.length !== 1 ? "s" : ""} selected →{" "}
                          {selectedFields.map((id) => FIELD_TYPES.find((f) => f.id === id)?.label).join(", ")}
                        </span>
                      )}
                    </div>
                    {selectedFields.length > 0 && (
                      <button
                        onClick={() => setSelectedFields([])}
                        className="text-xs font-bold text-slate-400 hover:text-red-500 transition-colors"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </>
              )}
            </motion.div>
          )}

          {/* STEP 3 — Form Details */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-8">
                <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">
                  Name your form
                </h1>
                <p className="text-slate-500 font-medium">
                  Give your form a title and description. These will be shown to respondents at the top of the form.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Left: form inputs */}
                <div className="space-y-6">
                  {/* Title */}
                  <div className="space-y-2">
                    <label className="text-sm font-black text-slate-700 uppercase tracking-wider flex items-center gap-2">
                      <Type className="w-4 h-4 text-[#4361ee]" />
                      Form Title
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      autoFocus
                      type="text"
                      value={formDetails.title}
                      onChange={(e) =>
                        setFormDetails((d) => ({ ...d, title: e.target.value }))
                      }
                      placeholder="e.g. Customer Feedback Survey"
                      className="w-full h-12 px-4 rounded-xl border-2 border-slate-200 bg-white text-slate-900 font-semibold text-base placeholder:text-slate-300 focus:outline-none focus:border-[#4361ee] focus:ring-4 focus:ring-[#4361ee]/10 transition-all"
                      maxLength={80}
                    />
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>Required — shown at top of your form</span>
                      <span>{formDetails.title.length}/80</span>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <label className="text-sm font-black text-slate-700 uppercase tracking-wider flex items-center gap-2">
                      <AlignLeft className="w-4 h-4 text-[#7209b7]" />
                      Description
                      <span className="text-slate-400 font-normal normal-case text-xs">(optional)</span>
                    </label>
                    <textarea
                      value={formDetails.description}
                      onChange={(e) =>
                        setFormDetails((d) => ({ ...d, description: e.target.value }))
                      }
                      placeholder="Briefly explain the purpose of this form…"
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 bg-white text-slate-900 font-medium text-sm placeholder:text-slate-300 focus:outline-none focus:border-[#7209b7] focus:ring-4 focus:ring-[#7209b7]/10 transition-all resize-none"
                      maxLength={300}
                    />
                    <div className="text-right text-xs text-slate-400">
                      {formDetails.description.length}/300
                    </div>
                  </div>
                </div>

                {/* Right: live preview card */}
                <div className="space-y-4">
                  <div className="text-sm font-black text-slate-500 uppercase tracking-wider">Live Preview</div>
                  <motion.div
                    key={formDetails.title + formDetails.description}
                    initial={{ opacity: 0.7 }}
                    animate={{ opacity: 1 }}
                    className="bg-white rounded-2xl border-2 border-slate-200 shadow-lg overflow-hidden"
                  >
                    {/* Browser chrome */}
                    <div className="flex items-center gap-1.5 px-4 py-3 bg-slate-50 border-b border-slate-200">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                      <div className="flex-1 mx-3 h-5 bg-white border border-slate-200 rounded-md flex items-center px-2">
                        <span className="text-[9px] text-slate-400 font-mono">formflow.app/f/…</span>
                      </div>
                    </div>
                    {/* Form preview body */}
                    <div className="p-6 space-y-4">
                      <div>
                        <h2 className="text-lg font-black text-slate-900 leading-tight">
                          {formDetails.title || (
                            <span className="text-slate-300 italic font-normal">Your form title…</span>
                          )}
                        </h2>
                        <p className="text-sm text-slate-500 mt-1 leading-relaxed">
                          {formDetails.description || (
                            <span className="text-slate-200 italic">Description appears here…</span>
                          )}
                        </p>
                      </div>

                      {/* Placeholder fields */}
                      {selectedFields.slice(0, 3).map((fId, i) => {
                        const fType = FIELD_TYPES.find((f) => f.id === fId);
                        if (!fType) return null;
                        const FIcon = fType.icon;
                        return (
                          <div key={i} className="space-y-1">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600">
                              <FIcon className="w-3 h-3" style={{ color: fType.color }} />
                              {fType.label}
                            </div>
                            <div className="h-8 rounded-lg border border-slate-200 bg-slate-50" />
                          </div>
                        );
                      })}
                      {selectedFields.length > 3 && (
                        <div className="text-xs text-slate-400 text-center font-medium">
                          + {selectedFields.length - 3} more field{selectedFields.length - 3 !== 1 ? "s" : ""} in the builder
                        </div>
                      )}
                      {selectedFields.length === 0 && (
                        <div className="h-16 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center text-xs text-slate-300 font-medium">
                          Fields will appear here
                        </div>
                      )}

                      <div className="pt-2">
                        <div className="w-24 h-9 bg-gradient-to-r from-[#4361ee] to-[#7209b7] rounded-lg opacity-80" />
                      </div>
                    </div>
                  </motion.div>

                  {/* Summary chips */}
                  <div className="flex flex-wrap gap-2">
                    {selectedTpl && (
                      <div
                        className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full"
                        style={{ backgroundColor: `${selectedTpl.color}12`, color: selectedTpl.color }}
                      >
                        <selectedTpl.icon className="w-3 h-3" />
                        {selectedTpl.label}
                      </div>
                    )}
                    {selectedFields.length > 0 && (
                      <div className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-slate-100 text-slate-600">
                        <BarChart3 className="w-3 h-3" />
                        {selectedFields.length} field type{selectedFields.length !== 1 ? "s" : ""}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Bottom action bar ── */}
        <div className="space-y-3 pt-4 border-t border-slate-200">
          {/* Inline error */}
          {createError && (
            <div className="flex items-center gap-2 text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
              <span className="shrink-0">⚠️</span>
              {createError}
            </div>
          )}
          <div className="flex items-center justify-between">
            <div className="text-xs text-slate-400 font-medium">
              Step {step} of {TOTAL_STEPS}
            </div>

          <div className="flex items-center gap-3">
            {step < TOTAL_STEPS && !(step === 2 && selectedTemplate === "ai") ? (
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setStep((s) => s + 1)}
                disabled={!canAdvance}
                className={cn(
                  "flex items-center gap-2 px-7 py-3 rounded-xl font-bold text-sm transition-all shadow-sm",
                  canAdvance
                    ? "bg-[#4361ee] text-white hover:bg-[#3f37c9] shadow-[#4361ee]/25 shadow-lg"
                    : "bg-slate-100 text-slate-400 cursor-not-allowed"
                )}
              >
                Continue
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={selectedTemplate === "ai" && step === 2 ? handleAICreate : handleCreate}
                disabled={isCreating || (selectedTemplate !== "ai" && !formDetails.title.trim())}
                className={cn(
                  "flex items-center gap-2 px-7 py-3 rounded-xl font-bold text-sm transition-all",
                  (selectedTemplate === "ai" || formDetails.title.trim()) && !isCreating
                    ? "bg-gradient-to-r from-[#4361ee] to-[#7209b7] text-white shadow-lg shadow-[#4361ee]/25 hover:opacity-90"
                    : "bg-slate-100 text-slate-400 cursor-not-allowed"
                )}
              >
                {isCreating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Creating…
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    {selectedTemplate === "ai" && step === 2 ? "Generate Form" : "Open Builder"}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            )}
          </div>
        </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
