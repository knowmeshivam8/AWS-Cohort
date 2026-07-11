"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FormSchema } from "@/store/useFormStore";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function PublicFormPage() {
  const params = useParams();
  const router = useRouter();
  const formId = params.id as string;
  
  const [form, setForm] = useState<FormSchema | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchForm() {
      try {
        const res = await fetch(`/api/forms/${formId}`);
        const json = await res.json();
        
        if (json.success) {
          // If the mock form has no fields, supply some dummy fields for testing
          if (!json.data.fields || json.data.fields.length === 0) {
            json.data.fields = [
              { id: "f1", type: "text", label: "Full Name", required: true, placeholder: "John Doe" },
              { id: "f2", type: "text", label: "Email Address", required: true, placeholder: "john@example.com" },
              { id: "f3", type: "textarea", label: "Feedback", required: false, placeholder: "Let us know your thoughts" }
            ];
          }
          setForm(json.data);
        } else {
          setError(json.error || "Failed to load form.");
        }
      } catch (err: any) {
        setError(err.message || "An error occurred.");
      } finally {
        setLoading(false);
      }
    }
    fetchForm();
  }, [formId]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const answers: Record<string, any> = {};

    form?.fields.forEach(field => {
      if (field.type === "checkbox") {
        answers[field.id] = formData.getAll(field.id);
      } else {
        answers[field.id] = formData.get(field.id);
      }
    });

    try {
      const res = await fetch("/api/responses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formId, answers }),
      });
      
      const json = await res.json();
      if (json.success) {
        router.push(`/f/${formId}/success`);
      } else {
        setError(json.error || "Failed to submit form.");
      }
    } catch (err: any) {
      setError(err.message || "An error occurred during submission.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (error || !form) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-slate-50 p-6 text-center">
        <h2 className="text-2xl font-bold text-slate-800">Oops!</h2>
        <p className="mt-2 text-slate-600">{error || "Form not found."}</p>
        <Button className="mt-6" onClick={() => router.push("/")}>
          Return Home
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-2xl"
      >
        <Card className="p-8 shadow-xl shadow-slate-200/50 rounded-2xl border border-slate-200">
          <div className="mb-8 border-b border-slate-100 pb-6">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">{form.title}</h1>
            {form.description && (
              <p className="mt-2 text-slate-500 font-medium">{form.description}</p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {form.fields.map((field) => (
              <div key={field.id} className="space-y-3">
                <label className="text-sm font-bold text-slate-700 flex items-center">
                  {field.label}
                  {field.required && <span className="ml-1 text-red-500">*</span>}
                </label>
                
                {field.type === "text" && (
                  <input
                    type="text"
                    name={field.id}
                    required={field.required}
                    placeholder={field.placeholder}
                    className="flex h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#4361ee]/50 focus:border-[#4361ee] transition-all shadow-sm"
                  />
                )}
                
                {field.type === "textarea" && (
                  <textarea
                    name={field.id}
                    required={field.required}
                    placeholder={field.placeholder}
                    rows={4}
                    className="flex w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#4361ee]/50 focus:border-[#4361ee] transition-all shadow-sm"
                  />
                )}
                
                {field.type === "select" && (
                  <select
                    name={field.id}
                    required={field.required}
                    className="flex h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4361ee]/50 focus:border-[#4361ee] transition-all shadow-sm"
                  >
                    <option value="">Select an option...</option>
                    {field.options?.map((opt, i) => (
                      <option key={i} value={opt}>{opt}</option>
                    ))}
                  </select>
                )}

                {field.type === "radio" && (
                  <div className="space-y-3 mt-3">
                    {field.options?.map((opt, i) => (
                      <label key={i} className="flex items-center gap-3 text-sm font-medium text-slate-700 cursor-pointer p-2 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-colors">
                        <input
                          type="radio"
                          name={field.id}
                          value={opt}
                          required={field.required}
                          className="h-4 w-4 text-[#4361ee] border-slate-300 focus:ring-[#4361ee]"
                        />
                        {opt}
                      </label>
                    ))}
                  </div>
                )}

                {field.type === "checkbox" && (
                  <div className="space-y-3 mt-3">
                    {field.options ? (
                      field.options.map((opt, i) => (
                        <label key={i} className="flex items-center gap-3 text-sm font-medium text-slate-700 cursor-pointer p-2 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-colors">
                          <input
                            type="checkbox"
                            name={field.id}
                            value={opt}
                            className="h-4 w-4 rounded-sm border-slate-300 text-[#4361ee] focus:ring-[#4361ee]"
                          />
                          {opt}
                        </label>
                      ))
                    ) : (
                      <label className="flex items-center gap-3 text-sm font-medium text-slate-700 cursor-pointer p-2 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-colors">
                        <input
                          type="checkbox"
                          name={field.id}
                          required={field.required}
                          className="h-4 w-4 rounded-sm border-slate-300 text-[#4361ee] focus:ring-[#4361ee]"
                        />
                        {field.label}
                      </label>
                    )}
                  </div>
                )}
                
                {field.helpText && (
                  <p className="text-xs text-slate-500 mt-2">{field.helpText}</p>
                )}
              </div>
            ))}
            
            <div className="pt-6 border-t border-slate-100">
              <Button type="submit" disabled={submitting} className="w-full h-12 text-md font-bold bg-[#4361ee] hover:bg-[#3a54d6]">
                {submitting ? (
                  <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Submitting...</>
                ) : (
                  "Submit form"
                )}
              </Button>
            </div>
          </form>
        </Card>
        <div className="mt-8 text-center">
          <p className="text-sm text-slate-400 font-medium">Powered by <span className="font-bold text-slate-500">FormFlow</span></p>
        </div>
      </motion.div>
    </div>
  );
}
