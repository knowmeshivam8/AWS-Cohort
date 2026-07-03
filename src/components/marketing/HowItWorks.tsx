"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { LayoutTemplate, GitFork, Rocket, Sparkles, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    id: "build",
    number: "01",
    title: "Design Visually",
    headline: "Build in seconds, not hours",
    description:
      "Drag and drop 30+ field types onto your canvas. Configure labels, validation, default values, and help text in real-time via the properties panel.",
    icon: LayoutTemplate,
    color: "#4361ee",
    features: ["30+ field types", "Real-time preview", "Responsive by default", "Keyboard shortcuts"],
    visual: (
      <div className="space-y-3 p-6">
        {[
          { label: "Full Name", type: "text", color: "#4361ee" },
          { label: "Company Role", type: "dropdown", color: "#7209b7" },
          { label: "Upload Resume", type: "file", color: "#f72585" },
        ].map((field, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15 }}
            className="p-3 bg-white rounded-xl border-2 border-dashed hover:border-solid transition-all group cursor-pointer"
            style={{ borderColor: `${field.color}50` }}
          >
            <div className="text-[11px] font-black text-slate-600 mb-1.5">{field.label}</div>
            <div className="h-8 rounded-lg border flex items-center px-3" style={{ borderColor: `${field.color}30`, backgroundColor: `${field.color}05` }}>
              <span className="text-xs text-slate-400">{field.type === "text" ? "Enter your name..." : field.type === "dropdown" ? "Select role ▾" : "Drop file here 📁"}</span>
            </div>
          </motion.div>
        ))}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-center gap-2 text-xs text-[#4361ee] font-bold"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Drop new field here...
        </motion.div>
      </div>
    ),
  },
  {
    id: "logic",
    number: "02",
    title: "Add Intelligence",
    headline: "Forms that think for themselves",
    description:
      "Build smart conditional paths. Show or hide sections based on responses, validate in real-time, and guide users through the shortest path to completion.",
    icon: GitFork,
    color: "#7209b7",
    features: ["Conditional visibility", "Skip logic", "Live validation", "Smart branching"],
    visual: (
      <div className="p-6 flex flex-col items-center gap-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-36 py-2.5 bg-white border-2 border-[#7209b7]/30 rounded-xl text-center text-xs font-black text-slate-700 shadow-sm"
        >
          Q: Are you a developer?
        </motion.div>
        <div className="w-px h-5 bg-[#7209b7]/30" />
        <div className="flex gap-10 relative">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="flex flex-col items-center gap-2">
            <div className="w-24 py-2 bg-[#7209b7]/10 border border-[#7209b7]/30 rounded-xl text-center text-[10px] font-black text-[#7209b7]">YES → Stack Q</div>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="flex flex-col items-center gap-2">
            <div className="w-24 py-2 bg-slate-50 border border-slate-200 rounded-xl text-center text-[10px] font-black text-slate-500">NO → Role Q</div>
          </motion.div>
        </div>
        <div className="flex gap-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="px-3 py-2 bg-white border-2 border-[#7209b7]/20 rounded-xl text-[10px] font-bold text-slate-600"
          >
            🔧 Tech Stack
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="px-3 py-2 bg-white border-2 border-slate-200 rounded-xl text-[10px] font-bold text-slate-600"
          >
            👔 Department
          </motion.div>
        </div>
      </div>
    ),
  },
  {
    id: "deploy",
    number: "03",
    title: "Ship Instantly",
    headline: "One click. Live in milliseconds.",
    description:
      "Hit publish and get a production-ready, shareable URL instantly. Embed anywhere, share via link, or integrate with your app via API.",
    icon: Rocket,
    color: "#f72585",
    features: ["Shareable URL", "Embed anywhere", "REST API", "Webhook delivery"],
    visual: (
      <div className="p-6 space-y-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-slate-900 rounded-xl p-4 font-mono text-xs space-y-2"
        >
          <div className="flex items-center gap-2 text-slate-400">
            <span className="text-green-400">✓</span> Building form...
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <span className="text-green-400">✓</span> Deploying to CDN...
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center gap-2 text-green-400 font-bold"
          >
            <motion.span animate={{ scale: [1, 1.3, 1] }} transition={{ delay: 0.8, duration: 0.4 }}>🚀</motion.span>
            Live in 0.2s!
          </motion.div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex items-center gap-2 px-4 py-3 bg-white border-2 border-[#f72585]/30 rounded-xl shadow-sm"
        >
          <span className="text-[#f72585]">🔗</span>
          <span className="text-xs font-mono font-bold text-[#f72585] flex-1">formflow.app/f/my-awesome-form</span>
          <span className="text-[10px] font-black text-slate-400 cursor-pointer hover:text-slate-700">COPY</span>
        </motion.div>
        <div className="grid grid-cols-2 gap-2">
          {["📧 Email", "🔗 Embed", "🔌 API", "📤 Export"].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 + i * 0.1 }}
              className="text-center py-2 px-3 bg-slate-50 border border-slate-200 rounded-xl text-[11px] font-bold text-slate-600 hover:bg-[#f72585]/10 hover:border-[#f72585]/30 transition-colors cursor-pointer"
            >
              {item}
            </motion.div>
          ))}
        </div>
      </div>
    ),
  },
];

export function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      if (latest < 0.33) setActiveStep(0);
      else if (latest < 0.66) setActiveStep(1);
      else setActiveStep(2);
    });
  }, [scrollYProgress]);

  const activeData = STEPS[activeStep];
  const Icon = activeData.icon;

  return (
    <section id="how-it-works" className="relative py-32 bg-gradient-to-b from-slate-50 to-white border-y border-slate-100 overflow-hidden" ref={containerRef}>
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#4361ee]/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#7209b7]/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full text-xs font-black text-slate-600 uppercase tracking-widest mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#f72585]" />
            How it works
          </div>
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-slate-900 mb-6">
            From idea to live form
            <br />
            <span className="text-shimmer">in 60 seconds.</span>
          </h2>
          <p className="text-xl text-slate-500 max-w-xl mx-auto font-medium">
            A frictionless workflow designed to keep you in the flow state.
          </p>
        </motion.div>

        {/* Steps tabs */}
        <div className="flex items-center justify-center gap-3 mb-16 flex-wrap">
          {STEPS.map((step, i) => {
            const StepIcon = step.icon;
            return (
              <motion.button
                key={step.id}
                onClick={() => setActiveStep(i)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className={cn(
                  "relative flex items-center gap-3 px-6 py-3 rounded-2xl border font-bold text-sm transition-all duration-300",
                  activeStep === i
                    ? "bg-white border-slate-200 text-slate-900 shadow-lg shadow-slate-200/80"
                    : "bg-transparent border-transparent text-slate-400 hover:text-slate-600 hover:bg-white/50"
                )}
              >
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center transition-all"
                  style={{
                    backgroundColor: activeStep === i ? `${step.color}20` : "#f1f5f9",
                    border: activeStep === i ? `1px solid ${step.color}30` : "1px solid transparent",
                  }}
                >
                  <StepIcon className="w-4 h-4" style={{ color: activeStep === i ? step.color : "#94a3b8" }} />
                </div>
                <span>
                  <span className="text-[10px] block opacity-60 font-black uppercase tracking-wide" style={{ color: activeStep === i ? step.color : undefined }}>{step.number}</span>
                  {step.title}
                </span>
                {activeStep === i && (
                  <motion.div
                    layoutId="step-indicator"
                    className="absolute inset-0 rounded-2xl border-2 pointer-events-none"
                    style={{ borderColor: step.color }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Main content */}
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left: Text */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="text-7xl font-black mb-6 opacity-10 select-none"
                style={{ color: activeData.color }}
              >
                {activeData.number}
              </div>
              <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 leading-tight">
                {activeData.headline}
              </h3>
              <p className="text-lg text-slate-500 leading-relaxed font-medium mb-8">
                {activeData.description}
              </p>
              <ul className="space-y-3 mb-10">
                {activeData.features.map((feature, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 text-sm font-semibold text-slate-700"
                  >
                    <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${activeData.color}20` }}>
                      <ChevronRight className="w-3 h-3" style={{ color: activeData.color }} />
                    </div>
                    {feature}
                  </motion.li>
                ))}
              </ul>

              {/* Step dots */}
              <div className="flex items-center gap-2">
                {STEPS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveStep(i)}
                    className="transition-all duration-300 rounded-full"
                    style={{
                      width: i === activeStep ? 28 : 8,
                      height: 8,
                      backgroundColor: i === activeStep ? activeData.color : "#cbd5e1",
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Right: Visual */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, scale: 0.92, rotateY: 10 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.92, rotateY: -10 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Glow behind card */}
              <div
                className="absolute inset-0 blur-3xl rounded-3xl opacity-20 scale-90 -z-10"
                style={{ backgroundColor: activeData.color }}
              />

              <div className="relative bg-white rounded-3xl border-2 shadow-2xl overflow-hidden" style={{ borderColor: `${activeData.color}25` }}>
                {/* Card top bar */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100" style={{ background: `linear-gradient(135deg, ${activeData.color}08, transparent)` }}>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${activeData.color}15` }}>
                      <Icon className="w-4 h-4" style={{ color: activeData.color }} />
                    </div>
                    <span className="text-sm font-black text-slate-800">{activeData.title}</span>
                  </div>
                  <div className="flex gap-1.5">
                    {["#ef4444", "#eab308", "#22c55e"].map((c) => (
                      <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c }} />
                    ))}
                  </div>
                </div>

                {activeData.visual}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
