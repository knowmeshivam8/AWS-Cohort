"use client";

import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useDroppable } from "@dnd-kit/core";
import { FormField, useFormStore } from "@/store/useFormStore";
import { 
  GripVertical, Trash2, ChevronDown, 
  Copy, Calendar, Star, Pencil
} from "lucide-react";
import { cn } from "@/lib/utils";

function SortableField({ field, index }: { field: FormField; index: number }) {
  const { activeFieldId, setActiveField, removeField, duplicateField } = useFormStore();
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: field.id, data: { field } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const isActive = activeFieldId === field.id;

  return (
    <div ref={setNodeRef} style={style} className={cn("relative group", isDragging && "z-50")}>
      <div
        className={cn(
          "relative rounded-xl bg-white transition-all cursor-pointer overflow-visible group",
          isActive ? "border-2 border-[#4361ee] shadow-[0_0_0_4px_rgba(67,97,238,0.1)] p-4 -m-[5px]" : "border border-transparent hover:border-slate-200 hover:bg-slate-50/50 p-4 -m-[1px]",
          isDragging && "opacity-50 shadow-2xl scale-105 border-slate-200"
        )}
        onClick={(e) => {
          e.stopPropagation();
          setActiveField(field.id);
        }}
      >
        <div className="flex flex-col relative w-full pointer-events-none">
          {field.type !== 'divider' && field.type !== 'heading' && (
            <label className="text-[13px] font-bold text-slate-900 tracking-tight flex items-center justify-between mb-2">
              <span>{index + 1}. {field.label}</span>
              {field.required && <span className="text-red-500 text-[11px] font-normal">* required</span>}
            </label>
          )}
          
          {field.helpText && (
            <p className="text-xs text-slate-500 mb-3">{field.helpText}</p>
          )}

          {field.type === 'text' || field.type === 'number' ? (
             <div className="h-9 w-full rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-500 flex items-center">
               {field.placeholder || "..."}
             </div>
          ) : field.type === 'textarea' ? (
             <div className="h-16 w-full rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-500 flex items-start">
               {field.placeholder || "..."}
             </div>
          ) : field.type === 'select' ? (
             <div className="h-9 w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 flex items-center justify-between shadow-sm">
               <span>{field.options && field.options.length > 0 ? field.options[0] : "Select an option"}</span>
               <ChevronDown className="h-4 w-4 text-slate-400" />
             </div>
          ) : field.type === 'radio' || field.type === 'checkbox' ? (
            <div className="space-y-2 mt-1">
              {field.options?.map((opt, i) => (
                <div key={i} className="flex items-center gap-3 text-[13px] text-slate-700">
                  <div className={cn("h-4 w-4 border border-slate-300 bg-white flex items-center justify-center", field.type === 'radio' ? "rounded-full bg-[#4361ee] border-transparent ring-2 ring-[#4361ee]/20 ring-offset-1" : "rounded flex items-center justify-center bg-[#4361ee] border-transparent")}>
                     {/* Fake checked state for first item to match mockup */}
                     {i === 0 && field.type === 'checkbox' && (
                       <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                     )}
                     {i === 0 && field.type === 'radio' && (
                       <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                     )}
                  </div>
                  <span>{opt}</span>
                </div>
              ))}
            </div>
          ) : field.type === 'date' ? (
             <div className="h-9 w-full max-w-[200px] rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-500 flex items-center justify-between">
               <span>MM/DD/YYYY</span>
               <Calendar className="h-4 w-4 text-slate-400" />
             </div>
          ) : field.type === 'file' ? (
             <div className="h-20 w-full rounded-lg border border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center text-slate-500 space-y-1">
               <span className="text-[13px] font-semibold text-slate-700">Upload image...</span>
               <span className="text-[11px] text-slate-500">Drag & Drop</span>
             </div>
          ) : field.type === 'toggle' ? (
             <div className="flex items-center gap-3">
               <div className={cn("w-10 h-6 rounded-full flex items-center p-1 transition-colors", field.defaultValue ? "bg-blue-600" : "bg-slate-300")}>
                 <div className={cn("bg-white w-4 h-4 rounded-full shadow-sm transform transition-transform", field.defaultValue ? "translate-x-4" : "translate-x-0")}></div>
               </div>
               <span className="text-sm text-slate-600">{field.defaultValue ? 'On' : 'Off'}</span>
             </div>
          ) : field.type === 'rating' ? (
             <div className="flex items-center gap-2">
               {[1, 2, 3, 4, 5].map((star) => (
                 <Star key={star} className="h-6 w-6 text-slate-300" />
               ))}
             </div>
          ) : field.type === 'heading' ? (
             <div className="py-2">
               <h3 className="text-xl font-bold text-slate-900 pb-1 flex items-center gap-2">
                 {field.label}
               </h3>
               {field.helpText && <p className="text-[13px] text-slate-500">{field.helpText}</p>}
             </div>
          ) : field.type === 'divider' ? (
             <div className="py-2">
               <hr className="border-t border-slate-200" />
             </div>
          ) : null}
        </div>
        
        {/* Mockup matching drag handle area - only visible on hover or active */}
        {!isActive && (
          <div
            {...attributes}
            {...listeners}
            className="absolute left-1/2 -top-3 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-white border border-slate-200 shadow-sm rounded-full px-2 py-0.5 flex items-center justify-center cursor-grab active:cursor-grabbing text-slate-400 hover:text-slate-600 z-10 transition-opacity"
          >
            <GripVertical className="h-3.5 w-3.5 rotate-90" />
          </div>
        )}

        {/* Floating Quick Action Bar for Active Field (top right corner, inside the field) */}
        {isActive && (
          <div className="absolute top-2 right-2 flex items-center bg-white pointer-events-auto">
            <button 
              className="p-1.5 text-slate-400 hover:text-slate-700 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
              }}
              title="Edit"
            >
              <Pencil className="h-4 w-4" />
            </button>
            <button 
              className="p-1.5 text-slate-400 hover:text-slate-700 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                duplicateField(field.id);
              }}
              title="Duplicate"
            >
              <Copy className="h-4 w-4" />
            </button>
            <button 
              className="p-1.5 text-slate-400 hover:text-red-600 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                removeField(field.id);
              }}
              title="Delete"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function BuilderCanvas() {
  const { form, setActiveField } = useFormStore();
  const { setNodeRef, isOver } = useDroppable({
    id: "canvas",
  });

  return (
    <div
      className="flex-1 overflow-y-auto bg-[#fafafa] relative"
      onClick={() => setActiveField(null)}
    >
      {/* Grid Background identical to mockup */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-40" 
        style={{ backgroundImage: 'linear-gradient(to right, #cbd5e1 1px, transparent 1px), linear-gradient(to bottom, #cbd5e1 1px, transparent 1px)', backgroundSize: '32px 32px' }}
      ></div>

      <div className="relative z-10 max-w-2xl mx-auto py-12 pb-32">
        <div className="mb-2">
           <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Form Canvas</span>
           <h3 className="text-sm font-semibold text-slate-700">{form.title} - Edit Mode</h3>
        </div>
        
        {/* Droppable Canvas Wrapper matching mockup exactly */}
        <div
          ref={setNodeRef}
          className={cn(
            "relative rounded-[20px] bg-white shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-200 p-8 min-h-[500px]",
            isOver && "ring-2 ring-[#4361ee]/50 shadow-2xl"
          )}
        >
          {form.fields.length === 0 ? (
            <div className="h-full flex items-center justify-center flex-col text-slate-400 pointer-events-none space-y-2">
              <GripVertical className="h-8 w-8 opacity-20" />
              <p className="text-sm font-medium">Drag fields here</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Form Title */}
              <div 
                className="cursor-text"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveField(null); // Click header to edit form properties
                }}
              >
                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">{form.title}</h2>
              </div>

              <div className="space-y-3">
                {form.fields.map((field, index) => (
                  <SortableField key={field.id} field={field} index={index} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
