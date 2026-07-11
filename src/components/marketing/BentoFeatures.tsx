"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutPanelLeft, Settings2, Database, ShieldCheck, Zap, Globe,
  BarChart3, GitBranch, Palette, Code2, Smartphone, Bell,
  ArrowRight, CheckCircle2, TrendingUp
} from "lucide-react";
import Link from "next/link";

const FEATURES = [
  {
    id: "builder",
    colSpan: 2,
    rowSpan: 1,
    icon: LayoutPanelLeft,
    title: "Visual Drag & Drop Builder",
    desc: "Construct complex, multi-step forms in seconds. 30+ field types including text, date, file upload, rating, signatures, and more.",
    color: "#4361ee",
    gradient: "from-[#4361ee]/10 via-[#7209b7]/5 to-transparent",
    hover: "hover:border-[#4361ee]/40",
    badge: "Core Feature",
    badgeColor: "bg-[#4361ee]/10 text-[#4361ee]",
    visual: (
      <div className="w-full space-y-2 mt-4">
        {["Text Input", "Dropdown Select", "File Upload", "Date Picker"].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center gap-3 px-3 py-2 bg-white border border-slate-200 rounded-xl shadow-sm hover:border-[#4361ee]/40 transition-colors cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-[#4361ee]/10 flex items-center justify-center group-hover:bg-[#4361ee]/20 transition-colors">
              <div className="w-4 h-4 rounded-sm bg-[#4361ee]/60" />
            </div>
            <span className="text-sm font-semibold text-slate-700">{item}</span>
            <div className="ml-auto w-4 h-4 rounded-full border-2 border-slate-200 group-hover:border-[#4361ee] transition-colors" />
          </motion.div>
        ))}
      </div>
    ),
  },
  {
    id: "logic",
    colSpan: 1,
    rowSpan: 1,
    icon: GitBranch,
    title: "Smart Conditional Logic",
    desc: "Show, hide, or branch fields based on previous answers. Build intelligent flows that adapt to each user.",
    color: "#7209b7",
    gradient: "from-[#7209b7]/10 to-transparent",
    hover: "hover:border-[#7209b7]/40",
    badge: "AI-Powered",
    badgeColor: "bg-[#7209b7]/10 text-[#7209b7]",
    visual: (
      <div className="mt-4 relative flex items-center justify-center h-32">
        <div className="flex flex-col items-center">
          <div className="px-4 py-2 bg-white border border-slate-200 rounded-xl shadow-sm text-xs font-bold text-slate-700 mb-4">Role?</div>
          <div className="flex gap-8 relative">
            <svg className="absolute -top-5 left-1/2 -translate-x-1/2 w-44 h-5 overflow-visible">
              <path d="M 88 0 V 10 H 20 V 20" fill="none" stroke="#7209b7" strokeWidth="1.5" strokeDasharray="4" strokeLinecap="round" />
              <path d="M 88 0 V 10 H 155 V 20" fill="none" stroke="#7209b7" strokeWidth="1.5" strokeDasharray="4" strokeLinecap="round" />
            </svg>
            <div className="px-3 py-2 bg-[#7209b7]/10 border border-[#7209b7]/30 rounded-xl text-[10px] font-bold text-[#7209b7]">Developer</div>
            <div className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-[10px] font-bold text-slate-500">Manager</div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "analytics",
    colSpan: 1,
    rowSpan: 1,
    icon: BarChart3,
    title: "Real-time Analytics",
    desc: "Monitor completions, drop-offs, and field-level heatmaps. Understand exactly where users struggle.",
    color: "#f72585",
    gradient: "from-[#f72585]/10 to-transparent",
    hover: "hover:border-[#f72585]/40",
    badge: "Live Data",
    badgeColor: "bg-[#f72585]/10 text-[#f72585]",
    visual: (
      <div className="mt-4 space-y-2">
        {[
          { label: "Completion Rate", pct: 84, color: "#f72585" },
          { label: "Avg. Time", pct: 62, color: "#7209b7" },
          { label: "Drop-off Rate", pct: 16, color: "#4361ee" },
        ].map((item, i) => (
          <div key={i} className="space-y-1">
            <div className="flex justify-between text-[11px] font-semibold text-slate-600">
              <span>{item.label}</span>
              <span style={{ color: item.color }}>{item.pct}%</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full relative overflow-hidden"
                  style={{ backgroundColor: item.color }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${item.pct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: i * 0.2 + 0.3, ease: "circOut" }}
                >
                  <motion.div 
                    className="absolute inset-0 bg-white/30"
                    initial={{ x: "-100%" }}
                    whileInView={{ x: "200%" }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: i * 0.2 + 1 }}
                  />
                </motion.div>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "security",
    colSpan: 2,
    rowSpan: 1,
    icon: ShieldCheck,
    title: "Enterprise-Grade Security",
    desc: "SOC2 Type II certified. All data encrypted at rest (AES-256) and in transit (TLS 1.3). AWS Cognito authentication with MFA support.",
    color: "#06d6a0",
    gradient: "from-[#06d6a0]/10 to-transparent",
    hover: "hover:border-[#06d6a0]/40",
    badge: "SOC2 Certified",
    badgeColor: "bg-[#06d6a0]/10 text-[#06d6a0]",
    visual: (
      <div className="flex items-center justify-center gap-6 mt-4">
        {[
          { icon: "🔐", label: "AES-256" },
          { icon: "🛡️", label: "SOC2" },
          { icon: "🔑", label: "SSO/SAML" },
          { icon: "📋", label: "GDPR" },
          { icon: "✅", label: "HIPAA Ready" },
        ].map((badge, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col items-center gap-1 px-4 py-3 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md hover:border-[#06d6a0]/40 transition-all"
          >
            <span className="text-2xl">{badge.icon}</span>
            <span className="text-[10px] font-black text-slate-600 uppercase tracking-wide">{badge.label}</span>
          </motion.div>
        ))}
      </div>
    ),
  },
  {
    id: "scale",
    colSpan: 1,
    rowSpan: 1,
    icon: Database,
    title: "Infinite Scale",
    desc: "Powered by AWS DynamoDB. Handles millions of submissions without breaking a sweat.",
    color: "#4cc9f0",
    gradient: "from-[#4cc9f0]/10 to-transparent",
    hover: "hover:border-[#4cc9f0]/40",
    badge: "Serverless",
    badgeColor: "bg-[#4cc9f0]/10 text-[#4cc9f0]",
    visual: (
      <div className="mt-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200 }}
          className="text-5xl font-black"
          style={{ color: "#4cc9f0" }}
        >
          ∞
        </motion.div>
        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Requests/month</div>
        <div className="flex justify-center gap-2 mt-3">
          {["99.99%", "Uptime", "SLA"].map((tag, i) => (
            <span key={i} className="text-[10px] font-bold px-2 py-1 bg-[#4cc9f0]/10 text-[#4cc9f0] rounded-full">{tag}</span>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "integrations",
    colSpan: 1,
    rowSpan: 1,
    icon: Zap,
    title: "100+ Integrations",
    desc: "Connect to Slack, HubSpot, Salesforce, Zapier, and more. Webhooks included.",
    color: "#f4a261",
    gradient: "from-[#f4a261]/10 to-transparent",
    hover: "hover:border-[#f4a261]/40",
    badge: "New",
    badgeColor: "bg-[#f4a261]/10 text-[#f4a261]",
    visual: (
      <div className="mt-4 grid grid-cols-4 gap-2">
        {["⚡", "🔗", "📊", "🤖", "💬", "📧", "🌐", "🎯"].map((emoji, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, type: "spring", stiffness: 300 }}
            className="aspect-square bg-white border border-slate-200 rounded-xl flex items-center justify-center text-xl hover:border-[#f4a261]/40 hover:scale-110 transition-all cursor-pointer shadow-sm"
          >
            {emoji}
          </motion.div>
        ))}
      </div>
    ),
  },
];

export function BentoFeatures() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="features" className="py-32 px-6 relative overflow-hidden bg-white">
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-1/2 h-1/2 bg-gradient-to-r from-[#4361ee]/5 to-transparent blur-[80px]" />
        <div className="absolute bottom-1/4 right-0 w-1/2 h-1/2 bg-gradient-to-l from-[#7209b7]/5 to-transparent blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full text-xs font-black text-slate-600 uppercase tracking-widest mb-6">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#4361ee]" />
            Feature Rich
          </div>
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-slate-900 mb-6 leading-[1]">
            Everything you need.
            <br />
            <span className="text-shimmer">Built beautifully.</span>
          </h2>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
            Powerful features wrapped in a stunning interface. Built for speed, designed for delight, engineered for scale.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 40, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                onMouseEnter={() => setHoveredId(feature.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`
                  relative rounded-3xl border border-slate-200 bg-white p-7 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer
                  ${feature.colSpan === 2 ? "md:col-span-2" : "md:col-span-1"}
                  ${feature.hover}
                `}
              >
                {/* BG gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 hover:opacity-100 transition-opacity duration-500 rounded-3xl`} />

                {/* Glow dot */}
                <div
                  className="absolute top-4 right-4 w-24 h-24 rounded-full blur-2xl opacity-20 transition-opacity duration-500"
                  style={{ backgroundColor: feature.color, opacity: hoveredId === feature.id ? 0.3 : 0.1 }}
                />

                <div className="relative z-10">
                  {/* Badge */}
                  <div className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 ${feature.badgeColor}`}>
                    {feature.badge}
                  </div>

                  {/* Icon + title */}
                  <div className="flex items-start gap-4 mb-3">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm" style={{ backgroundColor: `${feature.color}15`, border: `1px solid ${feature.color}25` }}>
                      <Icon className="w-6 h-6" style={{ color: feature.color }} />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-slate-900 leading-tight">{feature.title}</h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-500 leading-relaxed font-medium mb-4">{feature.desc}</p>

                  {/* Visual */}
                  {feature.visual}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-16"
        >
          <Link
            href="/login"
            className="group inline-flex items-center gap-2 px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-full transition-all shadow-xl hover:shadow-2xl hover:scale-105"
          >
            <TrendingUp className="w-5 h-5" />
            Explore All Features
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
