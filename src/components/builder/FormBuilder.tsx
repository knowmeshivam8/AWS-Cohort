"use client";

import React, { useState } from "react";
import {
  DndContext,
  DragOverlay,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragStartEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { motion, AnimatePresence } from "framer-motion";

import { useFormStore, createDefaultField, FieldType } from "@/store/useFormStore";
import { BuilderSidebar } from "./BuilderSidebar";
import { BuilderCanvas } from "./BuilderCanvas";
import { PropertiesPanel } from "./PropertiesPanel";

export function FormBuilder() {
  const { form, addField, reorderFields, isPreviewMode } = useFormStore();
  const [activeDragType, setActiveDragType] = useState<FieldType | null>(null);
  const [activeDragId, setActiveDragId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    if (active.data.current?.isNew) {
      setActiveDragType(active.data.current.type as FieldType);
    } else {
      setActiveDragId(active.id as string);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveDragType(null);
    setActiveDragId(null);

    if (!over) return;

    if (active.data.current?.isNew && over.id === "canvas") {
      const type = active.data.current.type as FieldType;
      const newField = createDefaultField(type);
      addField(newField);
      return;
    }

    if (active.id !== over.id) {
      const oldIndex = form.fields.findIndex((f) => f.id === active.id);
      const newIndex = form.fields.findIndex((f) => f.id === over.id);
      if (oldIndex !== -1 && newIndex !== -1) {
        reorderFields(oldIndex, newIndex);
      }
    }
  };

  return (
    <AnimatePresence mode="wait">
      {isPreviewMode ? (
        <motion.div 
          key="preview"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.2 }}
          className="flex-1 bg-slate-100 h-full overflow-y-auto flex justify-center py-12"
        >
          <div className="w-full max-w-2xl bg-white shadow-xl shadow-slate-200/50 rounded-2xl border border-slate-200 p-10 h-fit space-y-8">
            <div className="space-y-2 border-b border-slate-100 pb-6">
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">{form.title}</h1>
              <p className="text-slate-500 font-medium">{form.description}</p>
            </div>
            
            <div className="space-y-6">
              {form.fields.map(field => (
                <div key={field.id} className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center">
                    {field.label}
                    {field.required && <span className="text-red-500 ml-1">*</span>}
                  </label>
                  
                  {field.type === 'text' && (
                    <input type="text" className="flex h-10 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#4361ee]/50 focus:border-[#4361ee] transition-all shadow-sm" placeholder={field.placeholder} />
                  )}
                  {field.type === 'textarea' && (
                    <textarea className="flex min-h-[80px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#4361ee]/50 focus:border-[#4361ee] transition-all shadow-sm" placeholder={field.placeholder} />
                  )}
                  {field.type === 'select' && (
                    <select className="flex h-10 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4361ee]/50 focus:border-[#4361ee] transition-all shadow-sm">
                      {field.options?.map((opt, i) => <option key={i} value={opt}>{opt}</option>)}
                    </select>
                  )}
                  {field.type === 'radio' && (
                    <div className="space-y-2.5 mt-3">
                      {field.options?.map((opt, i) => (
                        <label key={i} className="flex items-center gap-3 text-sm font-medium text-slate-700 cursor-pointer">
                          <input type="radio" name={field.id} value={opt} className="h-4 w-4 text-[#4361ee] border-slate-300 focus:ring-[#4361ee]" />
                          {opt}
                        </label>
                      ))}
                    </div>
                  )}
                  {field.type === 'checkbox' && (
                    <div className="space-y-2.5 mt-3">
                      {field.options ? field.options.map((opt, i) => (
                        <label key={i} className="flex items-center gap-3 text-sm font-medium text-slate-700 cursor-pointer">
                          <input type="checkbox" name={`${field.id}-${i}`} value={opt} className="h-4 w-4 rounded-sm border-slate-300 text-[#4361ee] focus:ring-[#4361ee]" />
                          {opt}
                        </label>
                      )) : (
                        <label className="flex items-center gap-3 text-sm font-medium text-slate-700 cursor-pointer">
                          <input type="checkbox" name={field.id} className="h-4 w-4 rounded-sm border-slate-300 text-[#4361ee] focus:ring-[#4361ee]" />
                          {field.label}
                        </label>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="builder"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="flex h-full w-full overflow-hidden bg-slate-50"
        >
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          >
            <div className="flex w-full h-full overflow-hidden">
              <BuilderSidebar />
              
              <SortableContext
                items={form.fields.map(f => f.id)}
                strategy={verticalListSortingStrategy}
              >
                <BuilderCanvas />
              </SortableContext>

              <PropertiesPanel />
            </div>

            <DragOverlay>
              {activeDragType ? (
                <div className="flex items-center justify-between w-[220px] rounded-lg border border-slate-200 bg-white p-3 shadow-lg opacity-90 cursor-grabbing">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded bg-slate-100 flex items-center justify-center text-slate-500">
                       <span className="text-[10px] uppercase font-bold">{activeDragType.substring(0,2)}</span>
                    </div>
                    <span className="text-sm font-bold text-slate-700 capitalize">{activeDragType} Field</span>
                  </div>
                </div>
              ) : activeDragId ? (
                <div className="rounded-xl border border-[#4361ee] bg-blue-50 shadow-xl p-4 opacity-90 cursor-grabbing ring-2 ring-[#4361ee]/20">
                  <div className="h-10 flex items-center justify-center text-[#4361ee] font-bold text-sm">Moving field...</div>
                </div>
              ) : null}
            </DragOverlay>
          </DndContext>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
