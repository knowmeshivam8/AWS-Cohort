"use client";

import React from "react";
import { motion } from "framer-motion";

const COMPANIES = [
  { name: "Stripe", emoji: "💳" },
  { name: "Notion", emoji: "📝" },
  { name: "Vercel", emoji: "▲" },
  { name: "Linear", emoji: "⬡" },
  { name: "Figma", emoji: "🎨" },
  { name: "Supabase", emoji: "⚡" },
  { name: "PlanetScale", emoji: "🪐" },
  { name: "Railway", emoji: "🚂" },
  { name: "Resend", emoji: "📧" },
  { name: "Lemon Squeezy", emoji: "🍋" },
];

const TESTIMONIALS = [
  {
    name: "Sarah K.",
    role: "Head of Product @ Stripe",
    avatar: "#4361ee",
    text: "FormFlow cut our form development time by 90%. The conditional logic is absolutely unreal.",
    stars: 5,
  },
  {
    name: "Marcus L.",
    role: "CTO @ Notion",
    avatar: "#7209b7",
    text: "We switched from our custom solution. FormFlow's API integration is chef's kiss.",
    stars: 5,
  },
  {
    name: "Priya N.",
    role: "Designer @ Figma",
    avatar: "#f72585",
    text: "Finally a form builder that doesn't look ugly out of the box. Beautiful and powerful.",
    stars: 5,
  },
  {
    name: "Alex R.",
    role: "Founder @ Linear",
    avatar: "#4cc9f0",
    text: "Used FormFlow to onboard 20k users. Not a single hiccup. Incredible scale.",
    stars: 5,
  },
  {
    name: "Jamie W.",
    role: "Engineer @ Vercel",
    avatar: "#06d6a0",
    text: "The DX is phenomenal. Integrated with our Next.js app in under 5 minutes.",
    stars: 5,
  },
];

export function LogoMarquee() {
  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-b from-white to-slate-50 border-y border-slate-100">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-[#4361ee] rounded-full blur-[100px]" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-64 h-64 bg-[#7209b7] rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-xs font-black text-slate-400 uppercase tracking-[0.25em] mb-2">Trusted by world-class teams</p>
          <p className="text-2xl font-black text-slate-800">
            Loved by <span className="text-shimmer">50,000+ builders</span> worldwide
          </p>
        </motion.div>

        {/* Logo marquee row 1 */}
        <div className="relative mb-6 overflow-hidden">
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />
          <div className="flex w-max">
            <div className="flex animate-marquee">
              {[...COMPANIES, ...COMPANIES].map((company, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2.5 mx-8 px-6 py-3 bg-white rounded-2xl border border-slate-200 shadow-sm hover:border-slate-300 hover:shadow-md transition-all cursor-pointer shrink-0 group"
                >
                  <span className="text-xl group-hover:scale-125 transition-transform">{company.emoji}</span>
                  <span className="text-sm font-bold text-slate-600 group-hover:text-slate-900 transition-colors whitespace-nowrap">{company.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Testimonial marquee row 2 (reverse) */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />
          <div className="flex w-max">
            <div className="flex animate-marquee-rev">
              {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
                <div
                  key={i}
                  className="mx-4 px-6 py-4 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all shrink-0 max-w-xs"
                >
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(t.stars)].map((_, si) => (
                      <span key={si} className="text-amber-400 text-sm">★</span>
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 font-medium mb-3 leading-relaxed">"{t.text}"</p>
                  <div className="flex items-center gap-2">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-black shadow-sm"
                      style={{ backgroundColor: t.avatar }}
                    >
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-xs font-black text-slate-800">{t.name}</div>
                      <div className="text-[10px] text-slate-400">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
