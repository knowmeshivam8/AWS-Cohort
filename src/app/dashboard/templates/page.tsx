"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useRouter } from "next/navigation";
import {
  Search, Plus, Filter, FileText, MessageSquare, ClipboardList,
  Star, Users, ShoppingCart, Briefcase, HelpCircle, ArrowRight,
  Sparkles, Check, Zap, Layers, Play
} from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Marketing", "HR", "Sales", "Support", "Education"];

const TEMPLATES = [
  {
    id: "contact",
    icon: MessageSquare,
    title: "Contact Form Pro",
    category: "Support",
    desc: "Advanced contact form with routing based on inquiry type.",
    color: "#7209b7",
    bg: "from-[#7209b7]/10 to-[#7209b7]/5",
    border: "border-[#7209b7]/20 hover:border-[#7209b7]/60",
    popular: true,
    uses: 1240,
  },
  {
    id: "survey",
    icon: ClipboardList,
    title: "Customer NPS Survey",
    category: "Marketing",
    desc: "Measure customer loyalty with standard NPS format and logic.",
    color: "#f72585",
    bg: "from-[#f72585]/10 to-[#f72585]/5",
    border: "border-[#f72585]/20 hover:border-[#f72585]/60",
    popular: false,
    uses: 856,
  },
  {
    id: "feedback",
    icon: Star,
    title: "Product Feedback",
    category: "Marketing",
    desc: "Collect granular product feedback with file upload support.",
    color: "#f4a261",
    bg: "from-[#f4a261]/10 to-[#f4a261]/5",
    border: "border-[#f4a261]/20 hover:border-[#f4a261]/60",
    popular: true,
    uses: 2100,
  },
  {
    id: "registration",
    icon: Users,
    title: "Event Registration",
    category: "Marketing",
    desc: "Complete registration flow with capacity limits and multi-step.",
    color: "#06d6a0",
    bg: "from-[#06d6a0]/10 to-[#06d6a0]/5",
    border: "border-[#06d6a0]/20 hover:border-[#06d6a0]/60",
    popular: false,
    uses: 432,
  },
  {
    id: "order",
    icon: ShoppingCart,
    title: "Wholesale Order",
    category: "Sales",
    desc: "Complex B2B order form with calculated totals and dynamic pricing.",
    color: "#4cc9f0",
    bg: "from-[#4cc9f0]/10 to-[#4cc9f0]/5",
    border: "border-[#4cc9f0]/20 hover:border-[#4cc9f0]/60",
    popular: false,
    uses: 156,
  },
  {
    id: "job",
    icon: Briefcase,
    title: "Job Application",
    category: "HR",
    desc: "Standardized job application with resume parsing and multi-step.",
    color: "#3a0ca3",
    bg: "from-[#3a0ca3]/10 to-[#3a0ca3]/5",
    border: "border-[#3a0ca3]/20 hover:border-[#3a0ca3]/60",
    popular: false,
    uses: 678,
  },
  {
    id: "quiz",
    icon: HelpCircle,
    title: "Onboarding Quiz",
    category: "Education",
    desc: "Interactive quiz with instant scoring and conditional follow-ups.",
    color: "#e63946",
    bg: "from-[#e63946]/10 to-[#e63946]/5",
    border: "border-[#e63946]/20 hover:border-[#e63946]/60",
    popular: false,
    uses: 345,
  },
];

export default function TemplatesPage() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTemplates = TEMPLATES.filter((tpl) => 
    (activeCategory === "All" || tpl.category === activeCategory) &&
    tpl.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-8 pb-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">
              Template Gallery
            </h1>
            <p className="text-slate-500 font-medium">
              Start with a beautifully crafted, high-converting template.
            </p>
          </div>
          <button
            onClick={() => router.push("/dashboard/forms/new")}
            className="flex items-center gap-2 px-6 py-2.5 bg-[#4361ee] text-white rounded-xl text-sm font-bold shadow-md shadow-[#4361ee]/20 hover:bg-[#3f37c9] hover:shadow-lg transition-all"
          >
            <Plus className="w-4 h-4" /> Start from Blank
          </button>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex overflow-x-auto w-full md:w-auto hide-scrollbar gap-1 p-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all",
                  activeCategory === cat
                    ? "bg-slate-900 text-white shadow-md"
                    : "text-slate-500 hover:text-slate-900 hover:bg-slate-100"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search templates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-4 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:bg-white focus:outline-none focus:border-[#4361ee] focus:ring-4 focus:ring-[#4361ee]/10 transition-all"
            />
          </div>
        </div>

        {/* Template Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((tpl, i) => {
            const Icon = tpl.icon;
            return (
              <motion.div
                key={tpl.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={cn(
                  "group relative bg-white rounded-3xl border-2 transition-all duration-300 overflow-hidden flex flex-col",
                  tpl.border
                )}
              >
                {/* Visual Header */}
                <div className={cn("h-32 bg-gradient-to-br relative p-6", tpl.bg)}>
                  {tpl.popular && (
                    <div className="absolute top-4 right-4 bg-white/80 backdrop-blur text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm text-slate-900 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-amber-500" /> Popular
                    </div>
                  )}
                  <div 
                    className="w-12 h-12 rounded-2xl flex items-center justify-center bg-white shadow-md absolute -bottom-6 left-6 border border-white"
                  >
                    <Icon className="w-6 h-6" style={{ color: tpl.color }} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 pt-10 flex flex-col flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 text-slate-500">
                      {tpl.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-slate-900 mb-2">{tpl.title}</h3>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed mb-6 flex-1">
                    {tpl.desc}
                  </p>
                  
                  {/* Footer Actions */}
                  <div className="flex items-center justify-between mt-auto">
                    <div className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
                      <Layers className="w-4 h-4" />
                      {tpl.uses.toLocaleString()} uses
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <button className="w-9 h-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-400 hover:text-slate-900 hover:border-slate-300 transition-colors tooltip-trigger relative group">
                        <Play className="w-4 h-4" />
                        <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">Preview</span>
                      </button>
                      <button
                        onClick={() => router.push("/dashboard/forms/new")}
                        className="px-4 py-2 rounded-xl text-xs font-bold text-white transition-all shadow-md hover:shadow-lg flex items-center gap-1"
                        style={{ backgroundColor: tpl.color }}
                      >
                        Use <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="py-20 text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-black text-slate-900">No templates found</h3>
            <p className="text-sm text-slate-500">Try a different search term or category.</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
