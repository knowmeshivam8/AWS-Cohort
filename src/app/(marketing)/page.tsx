"use client";

import React, { useEffect, useState } from "react";
import { HeroSection } from "@/components/marketing/HeroSection";
import { LogoMarquee } from "@/components/marketing/LogoMarquee";
import { BentoFeatures } from "@/components/marketing/BentoFeatures";
import { HowItWorks } from "@/components/marketing/HowItWorks";
import { PricingSection } from "@/components/marketing/PricingSection";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Zap, BarChart3, Rocket, Globe } from "lucide-react";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] z-[9999] origin-left"
      style={{
        scaleX: scrollYProgress,
        background: "linear-gradient(90deg, #4361ee, #7209b7, #f72585, #4cc9f0)",
      }}
    />
  );
}

function CounterTicker({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const step = end / 60;
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 30);
    return () => clearInterval(timer);
  }, [end]);
  return <>{count.toLocaleString()}{suffix}</>;
}

const METRICS = [
  { icon: Zap, label: "Forms created today", end: 1240, suffix: "+", color: "#4361ee" },
  { icon: BarChart3, label: "Responses collected", end: 48200, suffix: "+", color: "#7209b7" },
  { icon: Rocket, label: "Uptime this month", end: 99, suffix: ".99%", color: "#06d6a0" },
  { icon: Globe, label: "Countries reached", end: 128, suffix: "", color: "#f72585" },
];

export default function LandingPage() {
  return (
    <div className="relative overflow-x-hidden bg-white">
      {/* Scroll progress bar */}
      <ScrollProgress />

      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Live Metrics Strip */}
      <section className="py-12 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          {["#4361ee", "#7209b7", "#f72585", "#4cc9f0"].map((c, i) => (
            <div key={i} className="absolute w-64 h-64 rounded-full blur-[80px] opacity-10" style={{ backgroundColor: c, left: `${i * 25}%`, top: "50%", transform: "translateY(-50%)" }} />
          ))}
        </div>
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {METRICS.map((metric, i) => {
              const Icon = metric.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="flex items-center justify-center mb-2">
                    <Icon className="w-5 h-5" style={{ color: metric.color }} />
                  </div>
                  <div className="text-3xl font-black text-white mb-1" style={{ fontVariantNumeric: "tabular-nums" }}>
                    <CounterTicker end={metric.end} suffix={metric.suffix} />
                  </div>
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest">{metric.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Social Proof Marquee */}
      <LogoMarquee />

      {/* 4. Advanced Bento Grid Features */}
      <BentoFeatures />

      {/* 5. How it Works */}
      <HowItWorks />

      {/* 6. Animated Pricing */}
      <PricingSection />

      {/* 7. Final CTA — Mega Section */}
      <section className="relative overflow-hidden py-40 px-6 bg-white">
        {/* Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 100% 80% at 50% 50%, rgba(67,97,238,0.06) 0%, transparent 70%)" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-dashed border-slate-200/60 animate-spin-slow pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-dashed border-slate-200/60 animate-spin-slow animation-delay-2000 pointer-events-none" style={{ animationDirection: "reverse" }} />
          {/* Color dots */}
          {["#4361ee", "#7209b7", "#f72585", "#4cc9f0", "#06d6a0"].map((c, i) => (
            <motion.div
              key={i}
              className="absolute w-4 h-4 rounded-full opacity-60"
              style={{
                backgroundColor: c,
                left: `${15 + i * 18}%`,
                top: `${20 + (i % 2) * 60}%`,
              }}
              animate={{ y: [0, -20, 0], scale: [1, 1.3, 1] }}
              transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full text-xs font-black text-slate-600 uppercase tracking-widest mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Ready to ship?
            </div>

            <h2 className="text-6xl md:text-7xl lg:text-[88px] font-black tracking-tighter text-slate-900 leading-[0.9] mb-8">
              Stop coding forms.
              <br />
              <span className="text-shimmer">Start building flows.</span>
            </h2>

            <p className="text-xl md:text-2xl text-slate-500 font-medium mb-12 max-w-2xl mx-auto">
              Join <span className="font-black text-slate-800">50,000+ teams</span> shipping production forms in seconds.
              Your first form is free, forever.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.96 }}>
                <Link
                  href="/login"
                  className="group relative inline-flex items-center gap-3 px-10 py-5 text-lg font-black text-white rounded-full overflow-hidden shadow-[0_8px_40px_rgba(67,97,238,0.4)]"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-[#4361ee] via-[#7209b7] to-[#f72585] bg-[length:200%_100%] group-hover:[background-position:100%_0] transition-all duration-500" />
                  <Zap className="w-6 h-6 relative z-10" />
                  <span className="relative z-10">Get Started — It's Free</span>
                  <ArrowRight className="w-6 h-6 relative z-10 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
              <Link
                href="#features"
                className="inline-flex items-center gap-2 px-8 py-5 text-lg font-bold text-slate-700 rounded-full bg-white border border-slate-200 shadow-sm hover:border-slate-300 hover:shadow-md transition-all"
              >
                Explore Features
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-14">
              {[
                { emoji: "🔐", text: "SOC2 Certified" },
                { emoji: "⚡", text: "99.99% Uptime" },
                { emoji: "🌍", text: "GDPR Compliant" },
                { emoji: "🆓", text: "Free Forever Plan" },
                { emoji: "💳", text: "No Credit Card" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  className="flex items-center gap-2 text-sm font-semibold text-slate-600"
                >
                  <span>{item.emoji}</span>
                  {item.text}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
