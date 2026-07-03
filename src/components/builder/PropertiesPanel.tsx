"use client";

import React, { useState } from "react";
import { useFormStore } from "@/store/useFormStore";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Trash2, Plus, GripVertical, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function PropertiesPanel() {
  const { form, activeFieldId, updateField, setFormTitle, setFormDescription } = useFormStore();
  const activeField = form.fields.find((f) => f.id === activeFieldId);

  const [activeTab, setActiveTab] = useState<"FIELD" | "LOGIC" | "VALIDATION">("FIELD");

  const isLayoutElement = activeField?.type === 'heading' || activeField?.type === 'divider';

  return (
    <div className="w-[300px] flex-shrink-0 flex flex-col h-full bg-slate-50 border-l border-slate-200 shadow-[-4px_0_24px_rgba(0,0,0,0.02)] z-10 relative">
      
      {/* Header Area */}
      <div className="px-5 pt-6 pb-4 space-y-4 bg-white border-b border-slate-200">
        <h3 className="font-bold text-[11px] tracking-widest text-slate-500">PROPERTIES</h3>

        {/* Tabs */}
        <div className="flex items-center mt-2">
          {["FIELD", "LOGIC", "VALIDATION"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as "FIELD" | "LOGIC" | "VALIDATION")}
              className={cn(
                "flex-1 pb-2 text-[11px] font-bold tracking-wider transition-colors relative",
                activeTab === tab ? "text-[#4361ee]" : "text-slate-500 hover:text-slate-700"
              )}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#4361ee]"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 overflow-y-auto space-y-6 bg-white">
        {!activeField ? (
          // Form-level settings when no field is selected
          <div className="space-y-6">
            <div className="space-y-2">
              <Label className="text-[11px] font-bold text-slate-600 tracking-wide uppercase">Form Title</Label>
              <Input
                value={form.title}
                onChange={(e) => setFormTitle(e.target.value)}
                className="bg-white border-slate-200 text-slate-900 focus-visible:ring-1 focus-visible:ring-[#4361ee] focus-visible:border-[#4361ee] h-9 shadow-sm text-sm"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[11px] font-bold text-slate-600 tracking-wide uppercase">Form Description</Label>
              <textarea
                value={form.description}
                onChange={(e) => setFormDescription(e.target.value)}
                rows={4}
                className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#4361ee] focus-visible:border-[#4361ee] resize-none text-slate-900"
              />
            </div>
          </div>
        ) : (
          // Field-level settings
          <div className="space-y-6 animate-in fade-in duration-300">
            
            {activeTab === "FIELD" && (
              <>
                {/* Field Type (Read only mockup visual) */}
                <div className="space-y-2">
                  <Label className="text-[11px] font-bold text-slate-600 tracking-wide uppercase">Field Type</Label>
                  <div className="h-9 w-full rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 flex items-center justify-between shadow-sm cursor-not-allowed opacity-80">
                    <span className="capitalize">{activeField.type}</span>
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  </div>
                </div>

                {/* Label - Hide for Divider */}
                {activeField.type !== 'divider' && (
                  <div className="space-y-2">
                    <Label className="text-[11px] font-bold text-slate-600 tracking-wide uppercase">
                      {activeField.type === 'heading' ? 'Heading Text' : 'Field Label'}
                    </Label>
                    <Input
                      value={activeField.label}
                      onChange={(e) => updateField(activeField.id, { label: e.target.value })}
                      className="bg-white border-slate-200 text-slate-900 focus-visible:ring-1 focus-visible:ring-[#4361ee] focus-visible:border-[#4361ee] h-9 shadow-sm text-sm"
                    />
                  </div>
                )}

                {/* Help Text - Hide for Divider */}
                {activeField.type !== 'divider' && (
                  <div className="space-y-2">
                    <Label className="text-[11px] font-bold text-slate-600 tracking-wide uppercase">Help Text</Label>
                    <textarea
                      value={activeField.helpText || ""}
                      onChange={(e) => updateField(activeField.id, { helpText: e.target.value })}
                      placeholder="Optional instructions..."
                      rows={2}
                      className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#4361ee] focus-visible:border-[#4361ee] resize-none text-slate-900"
                    />
                  </div>
                )}

                {/* Options manager (select/radio/checkbox options) */}
                {(activeField.type === "select" || activeField.type === "radio" || activeField.type === "checkbox") && (
                  <div className="space-y-2 pt-2">
                    <div className="flex items-center justify-between mb-1">
                      <Label className="text-[11px] font-bold text-slate-600 tracking-wide uppercase">Options</Label>
                      <button className="text-[11px] font-semibold text-[#4361ee]">List</button>
                    </div>
                    
                    <div className="space-y-2">
                      {activeField.options?.map((opt, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="h-9 flex-1 rounded-md border border-slate-200 bg-white flex items-center shadow-sm overflow-hidden">
                             <div className="h-full px-2 flex items-center border-r border-slate-100 bg-slate-50 text-slate-400 cursor-grab">
                               <GripVertical className="h-3.5 w-3.5" />
                             </div>
                             <Input
                               value={opt}
                               onChange={(e) => {
                                 const newOptions = [...activeField.options!];
                                 newOptions[i] = e.target.value;
                                 updateField(activeField.id, { options: newOptions });
                               }}
                               className="h-full border-transparent focus-visible:ring-0 focus-visible:border-transparent px-2 text-sm"
                             />
                          </div>
                          <button
                            className="h-9 w-9 flex items-center justify-center text-slate-400 hover:text-red-500 rounded-md border border-slate-200 bg-white hover:bg-red-50 shadow-sm transition-colors"
                            onClick={() => {
                              const newOptions = activeField.options!.filter((_, index) => index !== i);
                              updateField(activeField.id, { options: newOptions });
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}

                      <Button
                        variant="ghost"
                        className="w-full h-9 text-xs text-slate-600 hover:text-[#4361ee] font-semibold bg-slate-50 border border-slate-200 shadow-sm border-dashed mt-2"
                        onClick={() => {
                          const newOptions = [...(activeField.options || []), `Option ${(activeField.options?.length || 0) + 1}`];
                          updateField(activeField.id, { options: newOptions });
                        }}
                      >
                        <Plus className="h-3.5 w-3.5 mr-1" /> Add Option
                      </Button>
                    </div>
                  </div>
                )}

                {/* Default Value */}
                {activeField.type !== 'divider' && activeField.type !== 'heading' && activeField.type !== 'file' && (
                  <div className="space-y-2 pt-2">
                    <Label className="text-[11px] font-bold text-slate-600 tracking-wide uppercase">Default Value</Label>
                    {activeField.type === 'select' || activeField.type === 'radio' ? (
                      <select 
                        value={(activeField as any).defaultValue || ""} 
                        onChange={(e) => updateField(activeField.id, { defaultValue: e.target.value })}
                        className="h-9 w-full rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-900 shadow-sm focus:outline-none focus:ring-1 focus:ring-[#4361ee] focus:border-[#4361ee]"
                      >
                        <option value="">None</option>
                        {activeField.options?.map((opt, i) => (
                          <option key={i} value={opt}>{opt}</option>
                        ))}
                      </select>
                    ) : (
                      <Input
                        placeholder={activeField.type === 'number' ? 'e.g. 0' : 'e.g. John Doe'}
                        value={(activeField as any).defaultValue || ""}
                        onChange={(e) => updateField(activeField.id, { defaultValue: e.target.value })}
                        className="bg-white border-slate-200 text-slate-900 focus-visible:ring-1 focus-visible:ring-[#4361ee] focus-visible:border-[#4361ee] h-9 shadow-sm text-sm"
                      />
                    )}
                  </div>
                )}

                {/* Validation Rules Section */}
                {!isLayoutElement && (
                  <div className="space-y-4 pt-4 border-t border-slate-200 mt-6">
                    {/* Mandatory Toggle exactly like mockup */}
                    <div className="flex items-center justify-between group cursor-pointer" onClick={() => updateField(activeField.id, { required: !activeField.required })}>
                      <Label className="text-[11px] font-bold text-slate-800 tracking-wide uppercase cursor-pointer">Required</Label>
                      <div className={cn("w-10 h-6 rounded-full flex items-center p-1 transition-colors", activeField.required ? "bg-[#4361ee]" : "bg-slate-300")}>
                        <div className={cn("bg-white w-4 h-4 rounded-full shadow-sm transform transition-transform", activeField.required ? "translate-x-4" : "translate-x-0")}></div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {activeTab === "LOGIC" && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-[11px] font-bold text-slate-800 tracking-wide uppercase">Conditional Logic</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5">Show or hide this field based on other fields.</p>
                    </div>
                    <div className="w-8 h-5 rounded-full bg-slate-200 flex items-center p-0.5 cursor-not-allowed opacity-70">
                      <div className="bg-white w-4 h-4 rounded-full shadow-sm"></div>
                    </div>
                  </div>
                  
                  <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center">
                    <p className="text-xs text-slate-500 mb-3">Enable logic to add rules.</p>
                    <Button variant="outline" size="sm" className="h-8 text-xs font-semibold" disabled>
                      <Plus className="w-3.5 h-3.5 mr-1" /> Add Rule
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "VALIDATION" && (
              <div className="space-y-6 animate-in fade-in duration-300">
                {(activeField.type === "text" || activeField.type === "textarea") && (
                  <>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label className="text-[11px] font-bold text-slate-600 tracking-wide uppercase">Min Length</Label>
                        <Input type="number" placeholder="0" className="h-9 shadow-sm text-sm" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[11px] font-bold text-slate-600 tracking-wide uppercase">Max Length</Label>
                        <Input type="number" placeholder="255" className="h-9 shadow-sm text-sm" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[11px] font-bold text-slate-600 tracking-wide uppercase">Regex Pattern</Label>
                      <Input placeholder="^[a-zA-Z]+$" className="h-9 shadow-sm text-sm font-mono text-xs" />
                      <p className="text-[10px] text-slate-400">Validate input against a regular expression.</p>
                    </div>
                  </>
                )}

                {(activeField.type === "number") && (
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label className="text-[11px] font-bold text-slate-600 tracking-wide uppercase">Min Value</Label>
                      <Input type="number" placeholder="0" className="h-9 shadow-sm text-sm" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[11px] font-bold text-slate-600 tracking-wide uppercase">Max Value</Label>
                      <Input type="number" placeholder="100" className="h-9 shadow-sm text-sm" />
                    </div>
                  </div>
                )}

                {(activeField.type === "file") && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-[11px] font-bold text-slate-600 tracking-wide uppercase">Allowed Types</Label>
                      <Input placeholder=".pdf, .jpg, .png" className="h-9 shadow-sm text-sm" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[11px] font-bold text-slate-600 tracking-wide uppercase">Max File Size (MB)</Label>
                      <Input type="number" placeholder="5" className="h-9 shadow-sm text-sm" />
                    </div>
                  </div>
                )}

                {activeField.type !== "text" && activeField.type !== "textarea" && activeField.type !== "number" && activeField.type !== "file" && (
                  <div className="text-center p-6 text-slate-500 text-sm border border-dashed border-slate-200 rounded-xl bg-slate-50">
                    No extra validation rules available for this field type.
                  </div>
                )}
              </div>
            )}

          </div>
        )}
      </div>
    </div>
  );
}
