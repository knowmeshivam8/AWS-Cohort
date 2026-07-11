"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useAnimation, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles, Play, Star, Users, FileText, Zap, Shield, Globe } from "lucide-react";

const FLOATING_WORDS = ["Beautiful", "Powerful", "Blazing Fast", "Serverless", "Intelligent", "Scalable"];

const STATS = [
  { icon: Users, value: "50K+", label: "Builders", color: "#4361ee" },
  { icon: FileText, value: "2M+", label: "Forms Created", color: "#7209b7" },
  { icon: Star, value: "4.98", label: "Avg. Rating", color: "#f72585" },
  { icon: Globe, value: "120+", label: "Countries", color: "#4cc9f0" },
];

const FLOATING_CARDS = [
  { top: "15%", left: "5%", delay: 0, rotation: -8, icon: "📊", title: "Analytics Live", sub: "1,240 responses today", color: "from-blue-500/10 to-indigo-500/10", border: "border-blue-200" },
  { top: "60%", left: "2%", delay: 1, rotation: 5, icon: "⚡", title: "Instant Deploy", sub: "Published in 0.2s", color: "from-yellow-500/10 to-orange-500/10", border: "border-yellow-200" },
  { top: "20%", right: "3%", delay: 0.5, rotation: 6, icon: "🛡️", title: "Enterprise Secure", sub: "SOC2 Certified", color: "from-green-500/10 to-emerald-500/10", border: "border-green-200" },
  { top: "65%", right: "1%", delay: 1.5, rotation: -5, icon: "🎯", title: "Conversion Up", sub: "+340% vs old forms", color: "from-purple-500/10 to-pink-500/10", border: "border-purple-200" },
];

function RotatingText() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setIndex((i) => (i + 1) % FLOATING_WORDS.length), 2500);
    return () => clearInterval(interval);
  }, []);
  return (
    <span className="relative inline-block overflow-hidden h-[1.2em] align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 text-shimmer"
        >
          {FLOATING_WORDS[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function ParticleField() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  // Stable seed-based particle data (no Math.random in render)
  const particles = [
    { id:0, x:5, y:10, size:3, delay:0, duration:6, color:"#4361ee" },
    { id:1, x:15, y:80, size:2, delay:1, duration:8, color:"#7209b7" },
    { id:2, x:25, y:45, size:4, delay:2, duration:5, color:"#f72585" },
    { id:3, x:35, y:20, size:2, delay:0.5, duration:7, color:"#4cc9f0" },
    { id:4, x:45, y:65, size:3, delay:1.5, duration:9, color:"#06d6a0" },
    { id:5, x:55, y:35, size:2, delay:3, duration:6, color:"#4361ee" },
    { id:6, x:65, y:90, size:4, delay:0.8, duration:8, color:"#7209b7" },
    { id:7, x:75, y:15, size:1, delay:2.5, duration:5, color:"#f72585" },
    { id:8, x:85, y:55, size:3, delay:1.2, duration:7, color:"#4cc9f0" },
    { id:9, x:92, y:75, size:2, delay:0.3, duration:9, color:"#06d6a0" },
    { id:10, x:10, y:50, size:4, delay:4, duration:6, color:"#4361ee" },
    { id:11, x:20, y:30, size:1, delay:1.7, duration:8, color:"#7209b7" },
    { id:12, x:30, y:70, size:3, delay:2.8, duration:5, color:"#f72585" },
    { id:13, x:40, y:85, size:2, delay:0.6, duration:7, color:"#4cc9f0" },
    { id:14, x:50, y:25, size:4, delay:3.5, duration:9, color:"#06d6a0" },
    { id:15, x:60, y:60, size:1, delay:1.4, duration:6, color:"#4361ee" },
    { id:16, x:70, y:40, size:3, delay:0.9, duration:8, color:"#7209b7" },
    { id:17, x:80, y:5, size:2, delay:2.1, duration:5, color:"#f72585" },
    { id:18, x:90, y:95, size:4, delay:3.8, duration:7, color:"#4cc9f0" },
    { id:19, x:8, y:88, size:1, delay:0.4, duration:9, color:"#06d6a0" },
  ];

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full opacity-30"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          animate={{
            y: [0, -40, 0],
            x: [0, p.delay * 4 - 8, 0],
            opacity: [0.2, 0.7, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function FloatingCard({ card, index }: { card: typeof FLOATING_CARDS[0]; index: number }) {
  return (
    <motion.div
      className={`absolute hidden xl:block bg-gradient-to-br ${card.color} backdrop-blur-sm border ${card.border} rounded-2xl px-4 py-3 shadow-xl`}
      style={{ top: card.top, left: (card as any).left, right: (card as any).right, rotate: card.rotation }}
      initial={{ opacity: 0, scale: 0.7, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
      transition={{
        opacity: { delay: 1 + card.delay, duration: 0.5 },
        scale: { delay: 1 + card.delay, duration: 0.5 },
        y: { delay: 1 + card.delay, duration: 4, repeat: Infinity, ease: "easeInOut" },
      }}
    >
      <div className="flex items-center gap-2.5">
        <span className="text-2xl">{card.icon}</span>
        <div>
          <div className="text-xs font-bold text-slate-800">{card.title}</div>
          <div className="text-[10px] text-slate-500">{card.sub}</div>
        </div>
      </div>
    </motion.div>
  );
}

export function HeroSection() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  
  // 3D Parallax state
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { damping: 30, stiffness: 100 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { damping: 30, stiffness: 100 });

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXPos = event.clientX - rect.left;
    const mouseYPos = event.clientY - rect.top;
    
    mouseX.set(mouseXPos / width - 0.5);
    mouseY.set(mouseYPos / height - 0.5);
  }
  
  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <section 
      className="relative min-h-[100vh] flex flex-col items-center justify-center overflow-hidden bg-white pt-12 pb-24"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Aurora background layers */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-[#4361ee] rounded-full opacity-[0.06] blur-[120px] animate-aurora" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-[#7209b7] rounded-full opacity-[0.06] blur-[120px] animate-aurora animation-delay-2000" />
        <div className="absolute top-[30%] right-[20%] w-[40%] h-[40%] bg-[#f72585] rounded-full opacity-[0.04] blur-[100px] animate-aurora animation-delay-4000" />
        <div className="absolute top-[10%] left-[30%] w-[30%] h-[30%] bg-[#4cc9f0] rounded-full opacity-[0.05] blur-[80px] animate-blob animation-delay-2000" />
      </div>

      {/* Dot grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.35] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(#c7d2fe 1px, transparent 1px)", backgroundSize: "28px 28px" }}
      />

      {/* Particle field */}
      <ParticleField />

      {/* Floating cards */}
      {FLOATING_CARDS.map((card, i) => (
        <FloatingCard key={i} card={card} index={i} />
      ))}

      {/* Orbiting elements */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="relative w-[600px] h-[600px] opacity-[0.12]">
          <div className="absolute inset-0 rounded-full border border-dashed border-[#4361ee] animate-spin-slow" />
          <div className="absolute inset-[15%] rounded-full border border-dashed border-[#7209b7] animate-spin-slow animation-delay-2000" style={{ animationDirection: "reverse" }} />
          <div className="absolute inset-[30%] rounded-full border border-dashed border-[#f72585] animate-spin-slow animation-delay-4000" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col items-center text-center">

        {/* Top badge */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <div className="relative inline-flex items-center gap-2 rounded-full px-5 py-2 bg-white shadow-[0_0_0_1px_rgba(67,97,238,0.15),0_4px_24px_rgba(67,97,238,0.12)] border border-[#4361ee]/20">
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#4361ee]/8 via-[#7209b7]/5 to-[#f72585]/8" />
            <Sparkles className="w-4 h-4 text-[#f72585] animate-bounce-gentle relative z-10" />
            <span className="text-sm font-bold text-slate-700 relative z-10">Introducing <span className="text-[#4361ee]">FormFlow 2.0</span></span>
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse relative z-10" />
            <span className="text-xs font-semibold text-green-600 relative z-10">Live</span>
          </div>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-6xl md:text-7xl lg:text-8xl xl:text-[96px] font-black tracking-tighter text-slate-900 leading-[0.95] max-w-5xl mb-4"
        >
          Build Forms That Are
          <br />
          <RotatingText />
          <br />
          <span className="text-slate-900">by Design.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="text-xl md:text-2xl text-slate-500 max-w-2xl mb-12 leading-relaxed font-medium"
        >
          The next-gen drag-and-drop form builder. Deploy production-ready forms with logic, validation, and analytics in{" "}
          <span className="font-bold text-slate-800">under 60 seconds.</span>{" "}
          <span className="text-[#4361ee] font-bold">No backend required.</span>
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-16"
        >
          {/* Primary CTA */}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/login"
              className="group relative inline-flex items-center gap-2.5 px-8 py-4 text-base font-bold text-white rounded-full overflow-hidden shadow-[0_8px_30px_rgba(67,97,238,0.45)]"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#4361ee] via-[#7209b7] to-[#4361ee] bg-[length:200%_100%] group-hover:[background-position:100%_0] transition-all duration-500" />
              <Zap className="w-5 h-5 relative z-10 animate-bounce-gentle" />
              <span className="relative z-10">Start Building Free</span>
              <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          {/* Demo button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setIsVideoOpen(true)}
            className="group inline-flex items-center gap-3 px-7 py-4 text-base font-bold text-slate-700 rounded-full bg-white border border-slate-200 shadow-md hover:border-slate-300 hover:shadow-lg transition-all"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4361ee] to-[#7209b7] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
            </div>
            Watch Demo
            <span className="text-xs text-slate-400 font-normal">2 min</span>
          </motion.button>
        </motion.div>

        {/* Social proof line */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex items-center gap-3 mb-20"
        >
          {/* Avatars */}
          <div className="flex -space-x-2">
            {["#4361ee", "#7209b7", "#f72585", "#4cc9f0", "#06d6a0"].map((color, i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-[10px] font-bold shadow-sm"
                style={{ backgroundColor: color }}
              >
                {["JS", "MK", "RL", "AS", "PD"][i]}
              </div>
            ))}
          </div>
          <div className="text-sm text-slate-500 font-medium">
            <span className="font-bold text-slate-800">50,000+</span> teams build with FormFlow
          </div>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
            ))}
            <span className="text-sm font-bold text-slate-700 ml-1">4.98</span>
          </div>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl mb-20"
        >
          {STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05, y: -4 }}
                className="bg-white/80 backdrop-blur border border-slate-200/80 rounded-2xl p-4 text-center shadow-sm hover:shadow-lg transition-all"
              >
                <div className="w-8 h-8 rounded-xl flex items-center justify-center mx-auto mb-2" style={{ backgroundColor: `${stat.color}15` }}>
                  <Icon className="w-4 h-4" style={{ color: stat.color }} />
                </div>
                <div className="text-2xl font-black" style={{ color: stat.color }}>{stat.value}</div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Hero dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 80, rotateX: 15, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.65, type: "spring", stiffness: 40, damping: 20 }}
          style={{ 
            perspective: "1200px",
            rotateX: rotateX,
            rotateY: rotateY,
          }}
          className="w-full max-w-6xl z-20 relative group"
        >
          {/* Browser chrome mockup */}
          <div className="relative rounded-[2rem] border border-slate-200/80 bg-white shadow-[0_40px_120px_rgba(0,0,0,0.15)] overflow-hidden">
            {/* Browser bar */}
            <div className="flex items-center gap-2 px-5 py-3 bg-slate-50 border-b border-slate-200">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="flex-1 mx-4">
                <div className="bg-white border border-slate-200 rounded-md px-4 py-1 text-xs text-slate-400 font-mono max-w-sm mx-auto text-center">
                  formflow.app/builder/my-form
                </div>
              </div>
              <div className="flex gap-2">
                {["#4361ee", "#7209b7", "#f72585"].map((c) => (
                  <div key={c} className="w-4 h-4 rounded-full opacity-40" style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>

            {/* Fake builder UI */}
            <div className="flex h-[420px] bg-slate-50">
              {/* Sidebar */}
              <div className="w-16 bg-white border-r border-slate-200 flex flex-col items-center py-4 gap-4">
                {["#4361ee", "#7209b7", "#f72585", "#4cc9f0"].map((c, i) => (
                  <div key={i} className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: i === 0 ? `${c}20` : "transparent" }}>
                    <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: i === 0 ? c : "#94a3b8" }} />
                  </div>
                ))}
              </div>

              {/* Elements panel */}
              <div className="w-52 bg-white border-r border-slate-200 p-4">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Elements</div>
                <div className="h-7 bg-slate-100 rounded-lg mb-4 flex items-center px-3">
                  <div className="w-3 h-3 rounded-full bg-slate-300 mr-2" />
                  <div className="h-2 w-16 bg-slate-200 rounded" />
                </div>
                {[
                  { label: "Text Input", color: "#4361ee" },
                  { label: "Dropdown", color: "#7209b7" },
                  { label: "Checkbox", color: "#f72585" },
                  { label: "Date Picker", color: "#4cc9f0" },
                  { label: "File Upload", color: "#06d6a0" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                    className="flex items-center gap-2 p-2 rounded-lg border border-slate-100 mb-2 bg-white hover:border-slate-300 transition-colors cursor-pointer"
                  >
                    <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ backgroundColor: `${item.color}15` }}>
                      <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: item.color }} />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-700">{item.label}</span>
                  </motion.div>
                ))}
              </div>

              {/* Canvas */}
              <div className="flex-1 flex items-center justify-center p-8" style={{ backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)", backgroundSize: "24px 24px" }}>
                <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-xl p-6 space-y-4">
                  <div className="h-8 w-48 bg-gradient-to-r from-[#4361ee]/20 to-[#7209b7]/20 rounded-lg" />
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="space-y-1.5">
                      <div className="h-3 w-24 bg-slate-200 rounded" />
                      <div className="h-9 w-full bg-slate-50 border border-slate-200 rounded-lg" />
                    </div>
                  ))}
                  <div className="h-10 w-32 bg-gradient-to-r from-[#4361ee] to-[#7209b7] rounded-lg" />
                </div>
              </div>

              {/* Properties panel */}
              <div className="w-52 bg-white border-l border-slate-200 p-4">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Properties</div>
                <div className="space-y-3">
                  {[["Label", "#4361ee"], ["Placeholder", "#7209b7"], ["Validation", "#f72585"]].map(([name, color], i) => (
                    <div key={i}>
                      <div className="text-[10px] font-bold text-slate-500 mb-1">{name}</div>
                      <div className="h-7 bg-slate-50 border border-slate-200 rounded-lg px-2 flex items-center">
                        <div className="h-2 rounded-full flex-1" style={{ backgroundColor: `${color}30` }} />
                      </div>
                    </div>
                  ))}
                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-600">Required</span>
                    <div className="w-8 h-5 bg-[#4361ee] rounded-full flex items-center justify-end px-0.5">
                      <div className="w-3.5 h-3.5 bg-white rounded-full shadow-sm" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Glow beneath */}
          <div className="h-24 bg-gradient-to-b from-[#4361ee]/10 via-[#7209b7]/5 to-transparent blur-2xl -mt-8 mx-16 rounded-full" />
        </motion.div>
      </div>

      {/* Video modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setIsVideoOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 max-w-lg w-full text-center shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#4361ee] to-[#7209b7] flex items-center justify-center mx-auto mb-6 shadow-xl">
                <Play className="w-9 h-9 text-white fill-white ml-1" />
              </div>
              <h3 className="text-2xl font-black text-white mb-2">Product Demo</h3>
              <p className="text-slate-400 mb-6">See how FormFlow works in under 2 minutes.</p>
              <Link href="/login" className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#4361ee] to-[#7209b7] text-white font-bold rounded-full hover:opacity-90 transition-opacity">
                Try it Instead <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
