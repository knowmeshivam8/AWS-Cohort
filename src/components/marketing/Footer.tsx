"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Layers, ArrowRight, Mail, MessageCircle, Code2, Briefcase } from "lucide-react";

const FOOTER_LINKS = {
  Product: ["Features", "Pricing", "Templates", "Integrations", "Changelog", "Roadmap"],
  Resources: ["Documentation", "Help Center", "API Reference", "Blog", "Community", "Status"],
  Company: ["About", "Customers", "Careers", "Privacy Policy", "Terms of Service", "Security"],
  Developers: ["REST API", "Webhooks", "SDKs", "Open Source", "CLI", "Postman Collection"],
};

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="relative bg-slate-950 text-white overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#4361ee]/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#7209b7]/10 rounded-full blur-[100px] pointer-events-none" />

      {/* CTA Banner */}
      <div className="relative z-10 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-xs font-black uppercase tracking-widest mb-8 text-slate-300">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f72585] animate-pulse" />
              Limited time offer
            </div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-6 leading-[0.95]">
              Stop building forms<br />
              <span className="text-shimmer">the wrong way.</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-lg mx-auto font-medium mb-10">
              Join 50,000+ teams who ship 10x faster with FormFlow. No credit card required.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/login"
                  className="group relative inline-flex items-center gap-2 px-8 py-4 text-base font-bold text-white rounded-full overflow-hidden shadow-2xl shadow-[#4361ee]/40"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-[#4361ee] via-[#7209b7] to-[#f72585] bg-[length:200%_100%] group-hover:[background-position:100%_0] transition-all duration-500" />
                  <span className="relative z-10">Start Building Free</span>
                  <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
              <Link
                href="#"
                className="inline-flex items-center gap-2 px-7 py-4 text-base font-bold text-slate-300 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 transition-all"
              >
                View Live Demo
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-12 mb-16">
          {/* Brand column */}
          <div className="md:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2.5 w-fit group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#4361ee] to-[#f72585] rounded-xl blur-sm opacity-60 group-hover:opacity-100 transition-opacity" />
                <div className="relative bg-gradient-to-tr from-[#3a0ca3] to-[#4361ee] p-2.5 rounded-xl shadow-lg">
                  <Layers className="w-5 h-5 text-white" />
                </div>
              </div>
              <div>
                <span className="font-black text-[18px] tracking-tight text-white block leading-none">FormFlow</span>
                <span className="text-[9px] font-bold text-[#4cc9f0] uppercase tracking-[0.15em] leading-none">v2.0 Pro</span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              The next-generation serverless form builder for modern teams. Drag, drop, deploy — no backend required.
            </p>

            {/* Newsletter */}
            <div>
              <div className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Stay in the loop</div>
              {subscribed ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-2 text-green-400 font-bold text-sm"
                >
                  ✓ You're subscribed! Welcome aboard.
                </motion.div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <div className="flex-1 relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full h-10 pl-9 pr-3 bg-white/10 border border-white/20 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#4361ee] transition-colors"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 h-10 bg-[#4361ee] hover:bg-[#3f37c9] text-white text-sm font-bold rounded-xl transition-colors shrink-0"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {[
                { Icon: MessageCircle, href: "#", label: "Twitter" },
                { Icon: Code2, href: "#", label: "GitHub" },
                { Icon: Briefcase, href: "#", label: "LinkedIn" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/20 hover:border-white/30 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-black text-sm mb-5">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-sm text-slate-400 hover:text-white transition-colors font-medium group flex items-center gap-1"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} FormFlow Inc. All rights reserved. Built with ❤️ and ☁️ AWS.
          </p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <span className="flex h-2 w-2 rounded-full bg-green-400 animate-pulse" />
              All systems operational
            </div>
            <div className="flex gap-4">
              {["SOC2", "GDPR", "HIPAA"].map((cert) => (
                <span key={cert} className="text-[10px] font-black text-slate-500 px-2 py-1 border border-white/10 rounded-full">
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
