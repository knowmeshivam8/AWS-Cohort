"use client";

import React, { useEffect } from "react";
import { FormBuilder } from "@/components/builder/FormBuilder";
import { Button } from "@/components/ui/button";
import { useFormStore } from "@/store/useFormStore";
import { Layers, ChevronLeft, Sparkles, Loader2 } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalFooter,
} from "@/components/ui/modal";
import { Textarea } from "@/components/ui/textarea";

export default function EditFormPage() {
  const { id } = useParams();
  const router = useRouter();
  const { isPreviewMode, togglePreviewMode, form, hydrateFromAI, setForm } = useFormStore();

  const [isSaving, setIsSaving] = React.useState(false);
  const [isAIModalOpen, setIsAIModalOpen] = React.useState(false);
  const [aiPrompt, setAiPrompt] = React.useState("");
  const [isGenerating, setIsGenerating] = React.useState(false);

  useEffect(() => {
    async function loadForm() {
      try {
        const res = await fetch(`/api/forms/${id}`);
        const result = await res.json();
        if (result.success && result.data) {
          setForm({
            id: result.data.formId,
            title: result.data.title,
            description: result.data.description,
            fields: result.data.fields || [],
          });
        }
      } catch (err) {
        console.error("Failed to fetch form:", err);
      }
    }
    if (id) {
      loadForm();
    }
  }, [id, setForm]);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch(`/api/forms/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      
      const result = await response.json();
      if (!result.success) {
        console.error("Save failed:", result.error);
        alert("Failed to save draft.");
      } else {
        console.log("Form saved successfully!", result.data);
      }
    } catch (error) {
      console.error("Error saving form:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleGenerateAI = async () => {
    if (!aiPrompt.trim()) return;
    setIsGenerating(true);
    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: aiPrompt }),
      });
      const result = await response.json();
      if (result.success && result.data) {
        useFormStore.getState().setFormTitle(result.data.title);
        useFormStore.getState().setFormDescription(result.data.description);
        hydrateFromAI(result.data.fields);
        setIsAIModalOpen(false);
        setAiPrompt("");
      } else {
        alert(result.error || "Failed to generate form");
      }
    } catch (error) {
      console.error("AI Error:", error);
      alert("Failed to connect to AI");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 overflow-hidden font-sans text-slate-900 selection:bg-[#4361ee]/20 selection:text-[#4361ee]">
      {/* FormCraft Top Bar - Exact Mockup Style */}
      <div className="flex items-center justify-between px-6 h-14 bg-white border-b border-slate-200 shadow-sm z-20 shrink-0">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          {/* Back button */}
          <button
            onClick={() => router.push("/dashboard")}
            className="flex items-center gap-1.5 text-slate-500 hover:text-slate-900 transition-colors group mr-1"
            title="Back to Dashboard"
          >
            <div className="w-7 h-7 rounded-lg border border-slate-200 bg-white shadow-sm flex items-center justify-center group-hover:border-slate-300 group-hover:shadow-md transition-all">
              <ChevronLeft className="w-4 h-4" />
            </div>
          </button>
          <div className="bg-[#4361ee] p-1.5 rounded-lg shadow-sm">
            <Layers className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-[17px] tracking-tight text-slate-900">FormCraft</span>
        </div>
        
        {/* Center / Status */}
        <div className="hidden md:flex items-center text-xs font-medium text-slate-500">
          Draft saved: 2:14 PM
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={togglePreviewMode}
            className={cn(
              "h-8 px-4 text-xs font-semibold rounded-md transition-colors",
              isPreviewMode 
                ? "bg-slate-100 text-slate-900" 
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            )}
          >
            {isPreviewMode ? "Edit" : "Preview"}
          </Button>

          <Button
            size="sm"
            onClick={() => setIsAIModalOpen(true)}
            className="h-8 px-4 text-xs font-bold rounded-md bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white shadow-sm flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Generate with AI
          </Button>
          
          <Button 
            size="sm"
            onClick={handleSave} 
            disabled={isSaving}
            className="h-8 px-5 text-xs font-bold rounded-md bg-[#2563eb] hover:bg-[#1d4ed8] text-white shadow-sm"
          >
            {isSaving ? "Publishing..." : "Publish"}
          </Button>

          {/* User Avatar */}
          <div className="w-8 h-8 rounded-full bg-slate-600 text-white flex items-center justify-center text-[11px] font-bold shadow-inner ml-2">
            JD
          </div>
        </div>
      </div>

      {/* Builder Area */}
      <div className="flex-1 overflow-hidden relative bg-slate-50">
        <FormBuilder />
      </div>

      <Modal open={isAIModalOpen} onOpenChange={setIsAIModalOpen}>
        <ModalContent>
          <ModalHeader>
            <ModalTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              AI Prompt-to-Form
            </ModalTitle>
            <ModalDescription>
              Describe the form you want to create and let AI do the heavy lifting. It will instantly generate all fields for you.
            </ModalDescription>
          </ModalHeader>
          <div className="py-4">
            <Textarea
              placeholder="E.g. A job application form for a frontend developer role, asking for their github, resume, and experience."
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              rows={4}
              className="resize-none focus-visible:ring-purple-500"
            />
          </div>
          <ModalFooter>
            <Button
              variant="outline"
              onClick={() => setIsAIModalOpen(false)}
              disabled={isGenerating}
            >
              Cancel
            </Button>
            <Button
              onClick={handleGenerateAI}
              disabled={!aiPrompt.trim() || isGenerating}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                "Generate Form"
              )}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </div>
  );
}
