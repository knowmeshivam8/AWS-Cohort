"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutTemplate, GitFork, Zap, Smartphone, Cloud, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  {
    id: "visual-builder",
    label: "Visual Builder Canvas",
    icon: LayoutTemplate,
    title: "Visual Builder Canvas",
    description: "The visual, drag-and-drop form builder with a powerful serverless engine, designed for modern, agile teams.",
  },
  {
    id: "conditional-logic",
    label: "Conditional Logic",
    icon: GitFork,
    title: "Dynamic Conditional Logic",
    description: "Create smart forms that branch and adapt based on respondent answers.",
  },
  {
    id: "serverless-scale",
    label: "Serverless Scaling",
    icon: Zap,
    title: "Infinite Serverless Scale",
    description: "Powered by AWS Lambda & DynamoDB to support millions of responses instantly.",
  },
  {
    id: "mobile-preview",
    label: "Instant Device Preview",
    icon: Smartphone,
    title: "Instant Cross-Device Preview",
    description: "See your form layouts adapt instantly to any screen resolution in real-time.",
  },
];

export function InteractiveHero() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  // Auto-play tabs
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((current) => {
        const currentIndex = tabs.findIndex((t) => t.id === current);
        const nextIndex = (currentIndex + 1) % tabs.length;
        return tabs[nextIndex].id;
      });
    }, 8000); // 8 seconds per tab to allow full animation sequence to play
    return () => clearInterval(interval);
  }, []);

  const activeTabData = tabs.find((t) => t.id === activeTab)!;

  return (
    <div className="w-full max-w-6xl mx-auto mt-16 flex flex-col items-center">
      
      {/* Title Area */}
      <div className="text-center mb-12 h-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
              {activeTabData.title}
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              {activeTabData.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Main Upgraded Interactive Canvas (Matches Video Layout) */}
      <div className="w-full h-[500px] relative bg-slate-50 rounded-3xl overflow-hidden border border-slate-200 shadow-xl mb-12 flex items-center justify-between px-8 md:px-16 py-8">
        
        {/* Modern Dot Grid Background */}
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(#000 1.5px, transparent 1.5px)', backgroundSize: '32px 32px' }}></div>
        
        {/* Animated Connecting Wires (SVG overlay) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="gradient-line-1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4361ee" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#3f37c9" stopOpacity="1" />
              <stop offset="100%" stopColor="#4cc9f0" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="gradient-line-2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4cc9f0" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#f72585" stopOpacity="1" />
              <stop offset="100%" stopColor="#4361ee" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          {/* Line 1: Left Node to Center Cloud */}
          <motion.path
            d="M 280 250 H 450"
            fill="transparent"
            stroke="url(#gradient-line-1)"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, repeat: Infinity, repeatType: "loop", ease: "easeInOut" }}
          />

          {/* Line 2: Center Cloud to Right Phone */}
          <motion.path
            d="M 600 250 H 770"
            fill="transparent"
            stroke="url(#gradient-line-2)"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, delay: 0.5, repeat: Infinity, repeatType: "loop", ease: "easeInOut" }}
          />

          {/* Pulsing Signal Dot 1 */}
          <motion.circle
            r="5"
            fill="#4cc9f0"
            className="shadow-lg"
            animate={{
              cx: [280, 450],
              cy: [250, 250]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          {/* Pulsing Signal Dot 2 */}
          <motion.circle
            r="5"
            fill="#f72585"
            className="shadow-lg"
            animate={{
              cx: [600, 770],
              cy: [250, 250]
            }}
            transition={{
              duration: 2,
              delay: 0.7,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </svg>

        {/* Left Node: Visual Builder Canvas Panel */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-[280px] h-[340px] bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col relative z-10"
        >
          <div className="h-10 border-b bg-slate-50 flex items-center px-4 gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
            <span className="text-[11px] font-semibold text-slate-400 ml-2">Builder Canvas</span>
          </div>

          <div className="flex-1 p-4 space-y-3 bg-white relative">
            
            {/* Field item 1 */}
            <motion.div 
              animate={{ 
                borderColor: activeTab === "visual-builder" ? ["#e2e8f0", "#4361ee", "#e2e8f0"] : "#e2e8f0" 
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="p-3 border rounded-lg bg-slate-50 flex items-center justify-between"
            >
              <div className="space-y-1">
                <div className="h-2 bg-slate-300 rounded w-16"></div>
                <div className="h-3 bg-slate-200 rounded w-28"></div>
              </div>
              <div className="w-5 h-5 rounded-full border bg-white flex items-center justify-center text-[10px] text-slate-400">☑</div>
            </motion.div>

            {/* Field item 2 */}
            <motion.div 
              animate={{ 
                scale: activeTab === "conditional-logic" ? [1, 1.02, 1] : 1,
                borderColor: activeTab === "conditional-logic" ? ["#e2e8f0", "#3f37c9", "#e2e8f0"] : "#e2e8f0"
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="p-3 border rounded-lg bg-slate-50 flex items-center justify-between"
            >
              <div className="space-y-1">
                <div className="h-2 bg-slate-300 rounded w-20"></div>
                <div className="h-3 bg-slate-200 rounded w-24"></div>
              </div>
              <span className="text-[10px] bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded font-mono font-bold">IF</span>
            </motion.div>

            {/* Field item 3 (Created by the animating hand) */}
            <AnimatePresence>
              {activeTab === "visual-builder" && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ delay: 1.5, type: "spring" }}
                  className="p-3 border-2 border-dashed border-[#4361ee] rounded-lg bg-blue-50/50 flex items-center justify-between"
                >
                  <div className="space-y-1">
                    <div className="h-2 bg-blue-300 rounded w-12"></div>
                    <div className="h-3 bg-blue-200 rounded w-32"></div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Simulating the pointer dragging/clicking */}
            <AnimatePresence>
              {activeTab === "visual-builder" && (
                <motion.div
                  initial={{ x: 100, y: 150, opacity: 0 }}
                  animate={{ 
                    x: [100, 30, 30, 100], 
                    y: [150, 120, 120, 150], 
                    opacity: [0, 1, 1, 0] 
                  }}
                  transition={{ duration: 3, delay: 0.5, repeat: Infinity }}
                  className="absolute pointer-events-none z-30 flex flex-col items-center"
                >
                  {/* Cursor Hand Graphic */}
                  <svg className="w-8 h-8 drop-shadow-md" viewBox="0 0 24 24" fill="none">
                    <path d="M5.5 2v10m0-10a1.5 1.5 0 0 1 3 0v5m-3-5a1.5 1.5 0 0 0-3 0v8a5 5 0 0 0 5 5h3a5 5 0 0 0 5-5V7.5a1.5 1.5 0 0 0-3 0v4m3-4a1.5 1.5 0 0 0-3 0v4m0-4a1.5 1.5 0 0 0-3 0" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="white" />
                  </svg>
                  <span className="text-[10px] bg-black text-white px-1.5 py-0.5 rounded shadow mt-1">Drop Field</span>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </motion.div>

        {/* Center Node: AWS Serverless Cloud Engine */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center relative z-10"
        >
          {/* Cloud Wrapper with Glow */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-amber-500 rounded-full blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
            <div className="relative w-44 h-44 bg-[#1f2937] border border-slate-700 rounded-full flex flex-col items-center justify-center p-6 text-center shadow-2xl">
              
              <AnimatePresence mode="wait">
                {activeTab === "serverless-scale" ? (
                  <motion.div 
                    key="serverless-active"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    className="flex flex-col items-center"
                  >
                    <div className="w-14 h-14 bg-orange-500/20 border border-orange-500 rounded-2xl flex items-center justify-center mb-2">
                      <Zap className="w-8 h-8 text-orange-400 animate-pulse" />
                    </div>
                    <span className="text-xs font-bold text-slate-100">AWS Lambda Engine</span>
                    <span className="text-[10px] text-orange-400 mt-1 font-mono font-bold animate-pulse">SCALING UP...</span>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="serverless-idle"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    className="flex flex-col items-center"
                  >
                    <Cloud className="w-12 h-12 text-slate-400 mb-2 animate-bounce" />
                    <span className="text-xs font-bold text-slate-300">Serverless Backend</span>
                    <span className="text-[9px] text-slate-500 mt-1 font-mono">DynamoDB Active</span>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>
        </motion.div>

        {/* Right Node: Instant Preview Device (iPhone mockup) */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-[240px] h-[360px] bg-slate-900 rounded-[2.5rem] shadow-2xl p-2.5 relative border border-slate-700 overflow-hidden z-10 flex flex-col justify-between"
        >
          {/* Dynamic Island */}
          <div className="absolute top-3 inset-x-0 h-4 flex justify-center z-20">
            <div className="w-14 h-3 bg-black rounded-full"></div>
          </div>
          
          {/* Mobile Screen Wrapper */}
          <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden pt-7 px-4 flex flex-col justify-between pb-4">
            
            {/* Form Fields Rendering Inside Phone */}
            <div className="space-y-4 pt-4">
              <div className="space-y-1">
                <div className="h-3 bg-slate-200 rounded w-16"></div>
                <div className="h-8 bg-slate-50 border rounded-md"></div>
              </div>

              <div className="space-y-1">
                <div className="h-3 bg-slate-200 rounded w-20"></div>
                <div className="h-8 bg-slate-50 border rounded-md"></div>
              </div>

              {/* Dynamic Field loading depending on active state */}
              <AnimatePresence>
                {activeTab === "visual-builder" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ delay: 1.8 }}
                    className="space-y-1"
                  >
                    <div className="h-3 bg-blue-200 rounded w-14"></div>
                    <div className="h-8 bg-blue-50/50 border border-dashed border-[#4361ee] rounded-md"></div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Dynamic Logic Field loading depending on logic state */}
              <AnimatePresence>
                {activeTab === "conditional-logic" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: [0, 1, 1, 0], y: 0 }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="p-2.5 bg-indigo-50/80 border border-indigo-100 rounded-lg text-center"
                  >
                    <span className="text-[10px] text-indigo-700 font-semibold block">Logic Action Triggered</span>
                    <span className="text-[9px] text-slate-500 block">Form branches to Step 2</span>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

            {/* Submit Button */}
            <motion.div 
              animate={{ 
                backgroundColor: activeTab === "serverless-scale" ? ["#4361ee", "#10b981", "#4361ee"] : "#4361ee"
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="h-9 rounded-xl flex items-center justify-center text-white text-xs font-semibold shadow-md shadow-blue-500/10 cursor-pointer"
            >
              {activeTab === "serverless-scale" ? "Submitting Response..." : "Submit Form"}
            </motion.div>

          </div>
        </motion.div>

      </div>

      {/* Tabs Menu at the bottom */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-3 px-5 py-4 rounded-2xl transition-all duration-300 relative border text-left",
                isActive 
                  ? "bg-white shadow-lg border-slate-200 text-[#4361ee]" 
                  : "bg-slate-50/50 hover:bg-slate-50 border-slate-100 text-slate-600"
              )}
            >
              {isActive && (
                <motion.div 
                  layoutId="activeTabOutline" 
                  className="absolute inset-0 border-2 border-[#4361ee] rounded-2xl pointer-events-none" 
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
                isActive ? "bg-blue-50 text-[#4361ee]" : "bg-white border text-slate-400"
              )}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-sm font-bold tracking-tight">{tab.label}</span>
            </button>
          );
        })}
      </div>

    </div>
  );
}
