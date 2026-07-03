"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, Zap, Shield, Crown, ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    icon: Zap,
    tagline: "Perfect for side projects",
    monthly: 0,
    annual: 0,
    color: "#64748b",
    gradient: "from-slate-500/10 to-transparent",
    border: "border-slate-200",
    cta: "Get Started Free",
    ctaStyle: "bg-slate-900 hover:bg-slate-800 text-white",
    features: [
      { text: "5 Forms", included: true },
      { text: "100 Responses / month", included: true },
      { text: "Basic field types", included: true },
      { text: "FormFlow branding", included: true },
      { text: "Community support", included: true },
      { text: "Conditional Logic", included: false },
      { text: "File Uploads", included: false },
      { text: "Custom Domain", included: false },
      { text: "API Access", included: false },
    ],
  },
  {
    id: "pro",
    name: "Pro",
    icon: Shield,
    tagline: "For growing teams & businesses",
    monthly: 29,
    annual: 24,
    color: "#4361ee",
    gradient: "from-[#4361ee]/15 to-[#7209b7]/10",
    border: "border-[#4361ee]",
    cta: "Start 14-Day Free Trial",
    ctaStyle: "bg-gradient-to-r from-[#4361ee] to-[#7209b7] text-white hover:opacity-90 shadow-xl shadow-[#4361ee]/30",
    popular: true,
    features: [
      { text: "Unlimited Forms", included: true },
      { text: "10,000 Responses / month", included: true },
      { text: "All field types (30+)", included: true },
      { text: "Remove branding", included: true },
      { text: "Priority email support", included: true },
      { text: "Conditional Logic", included: true },
      { text: "File Uploads (5 GB)", included: true },
      { text: "Custom Domain", included: false },
      { text: "API Access", included: false },
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    icon: Crown,
    tagline: "Custom scale & security",
    monthly: null,
    annual: null,
    color: "#f72585",
    gradient: "from-[#f72585]/10 to-[#7209b7]/5",
    border: "border-[#f72585]/30",
    cta: "Contact Sales",
    ctaStyle: "bg-white border-2 border-[#f72585]/30 text-[#f72585] hover:bg-[#f72585]/10",
    features: [
      { text: "Unlimited Everything", included: true },
      { text: "Unlimited Responses", included: true },
      { text: "All field types (30+)", included: true },
      { text: "White-label / Custom Domain", included: true },
      { text: "Dedicated success manager", included: true },
      { text: "Full Conditional Logic", included: true },
      { text: "File Uploads (Unlimited)", included: true },
      { text: "Custom Domain", included: true },
      { text: "Full API + Webhooks", included: true },
    ],
  },
];

const FAQ = [
  { q: "Is there a free trial?", a: "Yes! All paid plans come with a 14-day free trial, no credit card required." },
  { q: "Can I switch plans anytime?", a: "Absolutely. You can upgrade or downgrade at any time. Changes take effect immediately." },
  { q: "How does billing work?", a: "Annual plans are billed once per year. Monthly plans are billed on the same day each month." },
  { q: "Is my data secure?", a: "Your data is encrypted at rest with AES-256 and in transit with TLS 1.3. We are SOC2 Type II certified." },
];

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section id="pricing" className="py-32 px-6 relative overflow-hidden bg-gradient-to-b from-white to-slate-50">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(67,97,238,0.06) 0%, transparent 70%)" }} />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#7209b7]/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#f72585]/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full text-xs font-black text-slate-600 uppercase tracking-widest mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#f72585]" />
            Pricing
          </div>
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-slate-900 mb-5">
            Simple, honest pricing.
            <br />
            <span className="text-shimmer">No surprises.</span>
          </h2>
          <p className="text-xl text-slate-500 max-w-lg mx-auto font-medium mb-10">
            Start free, upgrade when you need to. All plans include unlimited forms on the starter tier.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-4 bg-white rounded-full border border-slate-200 shadow-sm px-6 py-3">
            <span className={cn("text-sm font-bold transition-colors", !isAnnual ? "text-slate-900" : "text-slate-400")}>Monthly</span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative w-14 h-7 rounded-full border transition-all duration-300"
              style={{ backgroundColor: isAnnual ? "#4361ee" : "#e2e8f0", borderColor: isAnnual ? "#4361ee" : "#e2e8f0" }}
            >
              <motion.div
                layout
                className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-sm"
                style={{ left: isAnnual ? "calc(100% - 1.5rem)" : "0.25rem" }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
            <span className={cn("flex items-center gap-2 text-sm font-bold transition-colors", isAnnual ? "text-slate-900" : "text-slate-400")}>
              Annual
              <AnimatePresence>
                {isAnnual && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.7 }}
                    className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-black uppercase tracking-wide"
                  >
                    Save 20%
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
          </div>
        </motion.div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-20">
          {PLANS.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: plan.popular ? -8 : -4, transition: { duration: 0.2 } }}
                className={cn(
                  "relative flex flex-col bg-white rounded-3xl border-2 p-8 shadow-sm transition-all duration-300",
                  plan.border,
                  plan.popular && "shadow-2xl shadow-[#4361ee]/15 scale-105 md:scale-[1.04]"
                )}
              >
                {/* BG gradient */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${plan.gradient} opacity-50 pointer-events-none`} />

                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#4361ee] to-[#7209b7] text-white text-[10px] font-black uppercase tracking-widest px-5 py-1.5 rounded-full shadow-lg">
                    ✨ Most Popular
                  </div>
                )}

                <div className="relative z-10 flex flex-col flex-1">
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ backgroundColor: `${plan.color}15` }}>
                      <Icon className="w-5 h-5" style={{ color: plan.color }} />
                    </div>
                    <div>
                      <h3 className="text-lg font-black text-slate-900">{plan.name}</h3>
                      <p className="text-xs text-slate-500 font-medium">{plan.tagline}</p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-7">
                    {plan.monthly === null ? (
                      <div className="text-4xl font-black text-slate-900">Custom</div>
                    ) : plan.monthly === 0 ? (
                      <div className="text-4xl font-black text-slate-900">Free</div>
                    ) : (
                      <div className="flex items-baseline gap-1">
                        <AnimatePresence mode="wait">
                          <motion.span
                            key={isAnnual ? "annual" : "monthly"}
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 20, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="text-4xl font-black text-slate-900"
                          >
                            ${isAnnual ? plan.annual : plan.monthly}
                          </motion.span>
                        </AnimatePresence>
                        <span className="text-slate-400 font-semibold">/mo</span>
                        {isAnnual && plan.monthly !== 0 && (
                          <span className="text-xs text-slate-400 ml-1">billed annually</span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* CTA */}
                  <Link
                    href={plan.id === "enterprise" ? "#" : "/login"}
                    className={cn(
                      "w-full py-3.5 rounded-2xl text-center font-bold transition-all text-sm mb-8 block",
                      plan.ctaStyle
                    )}
                  >
                    {plan.cta}
                  </Link>

                  {/* Divider */}
                  <div className="h-px bg-slate-100 mb-6" />

                  {/* Features */}
                  <ul className="space-y-3 flex-1">
                    {plan.features.map((feature, i) => (
                      <li key={i} className={cn("flex items-center gap-3 text-sm font-medium", feature.included ? "text-slate-700" : "text-slate-300")}>
                        {feature.included ? (
                          <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${plan.color}15` }}>
                            <Check className="w-3 h-3" style={{ color: plan.color }} />
                          </div>
                        ) : (
                          <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 bg-slate-50">
                            <X className="w-3 h-3 text-slate-300" />
                          </div>
                        )}
                        {feature.text}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <h3 className="text-2xl font-black text-center text-slate-900 mb-8">Frequently Asked Questions</h3>
          <div className="space-y-3">
            {FAQ.map((item, i) => (
              <motion.div key={i} whileHover={{ scale: 1.01 }} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left"
                >
                  <span className="text-sm font-bold text-slate-800">{item.q}</span>
                  <motion.div animate={{ rotate: openFaq === i ? 45 : 0 }} transition={{ duration: 0.2 }}>
                    <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 text-lg font-bold">+</div>
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-4 text-sm text-slate-500 font-medium leading-relaxed border-t border-slate-100 pt-3">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
