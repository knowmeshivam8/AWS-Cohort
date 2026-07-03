"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Layers, Menu, X, ArrowRight, Zap, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  {
    label: "Product",
    href: "#features",
    sub: [
      { label: "Visual Builder", desc: "Drag & drop form creation" },
      { label: "Conditional Logic", desc: "Smart form branching" },
      { label: "Analytics", desc: "Real-time response tracking" },
    ],
  },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "#" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!mounted) return null;

  return (
    <>
      {/* Announcement bar */}
      <div className="relative z-50 bg-gradient-to-r from-[#4361ee] via-[#7209b7] to-[#f72585] text-white text-center py-2 text-xs font-semibold tracking-wide">
        <span className="opacity-90">🎉 FormFlow 2.0 is here —</span>{" "}
        <Link href="/login" className="underline underline-offset-2 hover:opacity-80 transition-opacity font-bold">
          Try it free →
        </Link>
      </div>

      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "sticky top-0 inset-x-0 z-40 transition-all duration-500",
          isScrolled
            ? "bg-white/90 backdrop-blur-2xl border-b border-slate-200/80 shadow-[0_2px_40px_rgba(67,97,238,0.08)]"
            : "bg-white/60 backdrop-blur-xl border-b border-white/20"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#4361ee] to-[#f72585] rounded-xl blur-md opacity-60 group-hover:opacity-100 transition-opacity" />
              <div className="relative bg-gradient-to-tr from-[#3a0ca3] to-[#4361ee] p-2.5 rounded-xl shadow-lg">
                <Layers className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-black text-[18px] tracking-tight text-slate-900 leading-none">FormFlow</span>
              <span className="text-[9px] font-bold text-[#4361ee] uppercase tracking-[0.15em] leading-none mt-0.5">v2.0 Pro</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.sub && setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={link.href}
                  className={cn(
                    "flex items-center gap-1 px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-200",
                    "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  )}
                >
                  {link.label}
                  {link.sub && (
                    <ChevronDown
                      className={cn(
                        "w-3.5 h-3.5 transition-transform duration-200",
                        openDropdown === link.label ? "rotate-180 text-[#4361ee]" : ""
                      )}
                    />
                  )}
                </Link>

                <AnimatePresence>
                  {link.sub && openDropdown === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl border border-slate-200 shadow-2xl shadow-slate-200/60 p-2 z-50"
                    >
                      {link.sub.map((item) => (
                        <Link
                          key={item.label}
                          href="#"
                          className="flex flex-col px-4 py-3 rounded-xl hover:bg-slate-50 transition-colors group/item"
                        >
                          <span className="text-sm font-bold text-slate-900 group-hover/item:text-[#4361ee] transition-colors">{item.label}</span>
                          <span className="text-xs text-slate-500 mt-0.5">{item.desc}</span>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/login" className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors px-3 py-2">
              Log in
            </Link>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              <Link
                href="/login"
                className="group relative inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white rounded-full overflow-hidden shadow-lg shadow-blue-500/25"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-[#4361ee] via-[#7209b7] to-[#4361ee] bg-[length:200%_100%] transition-all duration-500 group-hover:bg-[position:100%_0]" />
                <Zap className="w-4 h-4 relative z-10" />
                <span className="relative z-10">Start Free</span>
                <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </motion.div>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 rounded-xl text-slate-900 hover:bg-slate-100 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <AnimatePresence mode="wait">
              {isMobileMenuOpen ? (
                <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}>
                  <X className="w-5 h-5" />
                </motion.div>
              ) : (
                <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}>
                  <Menu className="w-5 h-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden border-t border-slate-200 bg-white"
            >
              <div className="px-6 py-6 flex flex-col gap-4">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-base font-semibold text-slate-900 py-2 border-b border-slate-100"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-2 flex flex-col gap-3">
                  <Link href="/login" className="text-center py-3 text-slate-700 font-semibold border border-slate-200 rounded-xl">Log in</Link>
                  <Link href="/login" className="text-center py-3 text-white font-bold bg-gradient-to-r from-[#4361ee] to-[#7209b7] rounded-xl">Start Building Free</Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
