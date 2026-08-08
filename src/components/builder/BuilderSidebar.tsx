"use client";

import React, { useState } from "react";
import { useDraggable } from "@dnd-kit/core";
import { FieldType, useFormStore, createDefaultField } from "@/store/useFormStore";
import { 
  Type, AlignLeft, List, CheckSquare, CircleDot, Binary,
  Calendar, UploadCloud, ToggleLeft, Star, Minus, 
  Layers, LayoutGrid, GripVertical, FileText, Link, Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AIGenerationModal } from "./AIGenerationModal";

type FieldGroup = {
  group: string;
  items: { type: FieldType; label: string; icon: React.ReactNode }[];
};

// Based on the mockup, there are no descriptions in the buttons, just clean rows.
const TAB_GROUPS: Record<string, FieldGroup> = {
  Input: {
    group: "DRAGGABLE",
    items: [
      { type: "text", label: "Text Input", icon: <Type className="h-4 w-4" /> },
      { type: "textarea", label: "Textarea", icon: <AlignLeft className="h-4 w-4" /> },
      { type: "number", label: "Number", icon: <Binary className="h-4 w-4" /> },
      { type: "file", label: "File Upload", icon: <UploadCloud className="h-4 w-4" /> },
    ]
  },
  Choice: {
    group: "DRAGGABLE",
    items: [
      { type: "select", label: "Dropdown", icon: <List className="h-4 w-4" /> },
      { type: "checkbox", label: "Checkbox", icon: <CheckSquare className="h-4 w-4" /> },
      { type: "radio", label: "Radio", icon: <CircleDot className="h-4 w-4" /> },
    ]
  },
  Advanced: {
    group: "DRAGGABLE",
    items: [
      { type: "date", label: "Date Picker", icon: <Calendar className="h-4 w-4" /> },
      { type: "toggle", label: "Toggle", icon: <ToggleLeft className="h-4 w-4" /> },
      { type: "rating", label: "Rating", icon: <Star className="h-4 w-4" /> },
      { type: "heading", label: "Section Break", icon: <Minus className="h-4 w-4" /> },
    ]
  }
};

function DraggableFieldItem({ type, label, icon }: { type: FieldType; label: string; icon: React.ReactNode }) {
  const { addField } = useFormStore();
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `new-${type}`,
    data: {
      type,
      isNew: true,
    },
  });

  const handleClick = () => {
    // If we click it directly instead of dragging
    const newField = createDefaultField(type);
    addField(newField);
  };

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      onClick={handleClick}
      className={cn(
        "group flex items-center justify-between rounded-lg border border-slate-200 bg-white p-2.5 cursor-grab active:cursor-grabbing hover:border-slate-300 hover:shadow-sm transition-all duration-200 select-none shadow-[0_1px_2px_rgba(0,0,0,0.02)]",
        isDragging && "opacity-50 border-[#4361ee] ring-2 ring-[#4361ee]/20"
      )}
    >
      <div className="flex items-center gap-3">
        <div className="text-slate-500 bg-slate-50 p-1.5 rounded-md border border-slate-100 group-hover:text-slate-700 transition-colors">
          {icon}
        </div>
        <span className="font-semibold text-[13px] text-slate-700 group-hover:text-slate-900 transition-colors">
          {label}
        </span>
      </div>
      <div className="text-slate-300 group-hover:text-slate-400">
        <GripVertical className="w-4 h-4 opacity-50" />
      </div>
    </div>
  );
}

export function BuilderSidebar() {
  const [activeTab, setActiveTab] = useState<"Input" | "Choice" | "Advanced">("Input");
  const [activeSidebarView, setActiveSidebarView] = useState<"elements" | "settings" | "design" | "integrations">("elements");
  const [searchQuery, setSearchQuery] = useState("");
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);

  const filteredItems = TAB_GROUPS[activeTab].items.filter((item) =>
    item.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-full bg-white z-10 relative">
      
      {/* Thin Left Icon Bar */}
      <div className="w-[60px] flex-shrink-0 flex flex-col items-center py-6 gap-6 bg-slate-50 border-r border-slate-200">
         <button 
           onClick={() => setActiveSidebarView("elements")}
           className={cn("p-2.5 rounded-xl transition-colors", activeSidebarView === "elements" ? "bg-[#4361ee]/10 text-[#4361ee]" : "text-slate-400 hover:bg-slate-200/50 hover:text-slate-600")}
           title="Elements"
         >
           <Layers className="w-5 h-5" />
         </button>
         <button 
           onClick={() => setActiveSidebarView("settings")}
           className={cn("p-2.5 rounded-xl transition-colors", activeSidebarView === "settings" ? "bg-[#4361ee]/10 text-[#4361ee]" : "text-slate-400 hover:bg-slate-200/50 hover:text-slate-600")}
           title="Form Settings"
         >
           <FileText className="w-5 h-5" />
         </button>
         <button 
           onClick={() => setActiveSidebarView("design")}
           className={cn("p-2.5 rounded-xl transition-colors", activeSidebarView === "design" ? "bg-[#4361ee]/10 text-[#4361ee]" : "text-slate-400 hover:bg-slate-200/50 hover:text-slate-600")}
           title="Design & Theme"
         >
           <LayoutGrid className="w-5 h-5" />
         </button>
         <button 
           onClick={() => setActiveSidebarView("integrations")}
           className={cn("p-2.5 rounded-xl transition-colors", activeSidebarView === "integrations" ? "bg-[#4361ee]/10 text-[#4361ee]" : "text-slate-400 hover:bg-slate-200/50 hover:text-slate-600")}
           title="Integrations"
         >
           <Link className="w-5 h-5" />
         </button>

         <div className="mt-auto mb-2">
           <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center text-[12px] font-bold shadow-sm cursor-pointer hover:bg-slate-900 transition-colors">
             JD
           </div>
         </div>
      </div>

      {/* Main Elements Panel */}
      <div className="w-[280px] flex-shrink-0 flex flex-col border-r border-slate-200 bg-white">
        
        {activeSidebarView === "elements" && (
          <>
            {/* Header Area */}
            <div className="px-5 pt-6 pb-4 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-[11px] tracking-widest text-slate-500">BUILDER</h3>
                <button 
                  onClick={() => setIsAIModalOpen(true)}
                  className="flex items-center gap-1.5 text-[11px] font-bold text-white bg-gradient-to-r from-[#4361ee] to-[#7209b7] px-2.5 py-1 rounded-full shadow-sm hover:opacity-90 transition-opacity"
                >
                  <Sparkles className="w-3 h-3" />
                  AI Generate
                </button>
              </div>

              <div>
                 <h4 className="font-bold text-sm text-slate-900 mb-3">COMPONENTS</h4>
                 {/* Search Bar */}
                 <div className="relative">
                   <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                     <circle cx="11" cy="11" r="8"></circle>
                     <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                   </svg>
                   <input 
                     type="text" 
                     placeholder="Search..." 
                     value={searchQuery}
                     onChange={(e) => setSearchQuery(e.target.value)}
                     className="w-full h-9 pl-9 pr-4 rounded-md border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-[#4361ee]/20 focus:border-[#4361ee] transition-all"
                   />
                 </div>
              </div>

              {/* Tabs */}
              <div className="flex items-center border-b border-slate-200 mt-2">
                {["Input", "Choice", "Advanced"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab as "Input" | "Choice" | "Advanced")}
                    className={cn(
                      "flex-1 pb-2 text-[13px] font-semibold transition-colors relative",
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

            {/* Draggable Items List */}
            <div className="flex-1 overflow-y-auto px-5 py-2 space-y-4 bg-slate-50/30">
              <h4 className="font-bold text-[11px] tracking-widest text-slate-500">
                {TAB_GROUPS[activeTab].group}
              </h4>
              <div className="space-y-2 pb-6">
                {filteredItems.length > 0 ? (
                  filteredItems.map((field) => (
                    <DraggableFieldItem key={field.type} {...field} />
                  ))
                ) : (
                  <div className="text-center py-6 text-slate-400 text-xs">
                    No components found matching "{searchQuery}".
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {activeSidebarView === "settings" && (
          <div className="flex-1 flex flex-col p-5">
            <h3 className="font-bold text-[11px] tracking-widest text-slate-500 mb-6">FORM SETTINGS</h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700">Language</label>
                <select className="w-full h-9 rounded-md border border-slate-200 bg-white text-sm px-3 focus:outline-none focus:ring-1 focus:ring-[#4361ee]">
                  <option>English</option>
                  <option>Spanish</option>
                  <option>French</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700">Submit Button Text</label>
                <input type="text" defaultValue="Submit" className="w-full h-9 rounded-md border border-slate-200 bg-white text-sm px-3 focus:outline-none focus:ring-1 focus:ring-[#4361ee]" />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700">Show Progress Bar</label>
                <div className="w-8 h-4 rounded-full bg-[#4361ee] flex items-center p-0.5">
                  <div className="bg-white w-3 h-3 rounded-full transform translate-x-4"></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSidebarView === "design" && (
          <div className="flex-1 flex flex-col p-5">
            <h3 className="font-bold text-[11px] tracking-widest text-slate-500 mb-6">DESIGN & THEME</h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700">Brand Color</label>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-md bg-[#4361ee] border border-slate-200"></div>
                  <input type="text" defaultValue="#4361ee" className="flex-1 h-9 rounded-md border border-slate-200 bg-white text-sm px-3 focus:outline-none focus:ring-1 focus:ring-[#4361ee]" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700">Font Family</label>
                <select className="w-full h-9 rounded-md border border-slate-200 bg-white text-sm px-3 focus:outline-none focus:ring-1 focus:ring-[#4361ee]">
                  <option>Inter (Default)</option>
                  <option>Roboto</option>
                  <option>Open Sans</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {activeSidebarView === "integrations" && (
          <div className="flex-1 flex flex-col p-5">
            <h3 className="font-bold text-[11px] tracking-widest text-slate-500 mb-6">INTEGRATIONS</h3>
            <div className="space-y-4">
              <div className="p-3 border border-slate-200 rounded-xl bg-slate-50 flex items-center justify-between">
                <div className="text-sm font-bold text-slate-700">Webhooks</div>
                <button className="text-xs font-bold text-[#4361ee]">Add</button>
              </div>
              <div className="p-3 border border-slate-200 rounded-xl bg-slate-50 flex items-center justify-between">
                <div className="text-sm font-bold text-slate-700">Slack</div>
                <button className="text-xs font-bold text-[#4361ee]">Connect</button>
              </div>
              <div className="p-3 border border-slate-200 rounded-xl bg-slate-50 flex items-center justify-between">
                <div className="text-sm font-bold text-slate-700">Google Sheets</div>
                <button className="text-xs font-bold text-[#4361ee]">Connect</button>
              </div>
            </div>
          </div>
        )}

      </div>
      <AIGenerationModal isOpen={isAIModalOpen} onClose={() => setIsAIModalOpen(false)} />
    </div>
  );
}
