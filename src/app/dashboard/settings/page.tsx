"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import {
  User, CreditCard, Key, Users, Bell, Shield, 
  Trash2, ExternalLink, Save, Check, Copy
} from "lucide-react";
import { cn } from "@/lib/utils";

const SETTINGS_TABS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "billing", label: "Billing & Plan", icon: CreditCard },
  { id: "api", label: "API Keys", icon: Key },
  { id: "team", label: "Team Members", icon: Users },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }, 800);
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-8 pb-12">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">
            System Settings
          </h1>
          <p className="text-slate-500 font-medium">
            Manage your account preferences, billing, and API access.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-start">
          
          {/* Settings Sidebar */}
          <div className="w-full md:w-64 shrink-0 flex flex-col gap-1">
            {SETTINGS_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all w-full text-left",
                    isActive
                      ? "bg-white shadow-sm border border-slate-200 text-[#4361ee]"
                      : "text-slate-600 hover:bg-slate-200/50 hover:text-slate-900 border border-transparent"
                  )}
                >
                  <Icon className={cn("w-4 h-4", isActive ? "text-[#4361ee]" : "text-slate-400")} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Settings Content area */}
          <div className="flex-1 w-full bg-white border border-slate-200 rounded-3xl p-8 shadow-sm relative overflow-hidden">
            {/* Ambient corner glow */}
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-[#4361ee]/5 rounded-full blur-[60px] pointer-events-none" />

            <AnimatePresence mode="wait">
              {activeTab === "profile" && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="space-y-8 relative z-10"
                >
                  <div>
                    <h2 className="text-xl font-black text-slate-900 mb-1">Profile Info</h2>
                    <p className="text-sm text-slate-500">Update your personal details here.</p>
                  </div>

                  <div className="flex items-center gap-6 pb-6 border-b border-slate-100">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#3a0ca3] to-[#4361ee] text-white flex items-center justify-center text-3xl font-black shadow-lg">
                      JD
                    </div>
                    <div>
                      <button className="px-4 py-2 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm mb-2">
                        Upload Avatar
                      </button>
                      <div className="text-xs text-slate-400">JPG, GIF or PNG. Max 2MB.</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-wider text-slate-600">First Name</label>
                      <input type="text" defaultValue="John" className="w-full h-11 px-4 rounded-xl border border-slate-200 text-sm font-medium focus:border-[#4361ee] focus:ring-2 focus:ring-[#4361ee]/10 outline-none transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-wider text-slate-600">Last Name</label>
                      <input type="text" defaultValue="Doe" className="w-full h-11 px-4 rounded-xl border border-slate-200 text-sm font-medium focus:border-[#4361ee] focus:ring-2 focus:ring-[#4361ee]/10 outline-none transition-all" />
                    </div>
                    <div className="col-span-2 space-y-2">
                      <label className="text-xs font-black uppercase tracking-wider text-slate-600">Email Address</label>
                      <input type="email" defaultValue="john.doe@example.com" disabled className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-500 text-sm font-medium cursor-not-allowed" />
                      <p className="text-xs text-slate-400 mt-1">To change your email, contact support.</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "api" && (
                <motion.div
                  key="api"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="space-y-8 relative z-10"
                >
                  <div>
                    <h2 className="text-xl font-black text-slate-900 mb-1">API Keys</h2>
                    <p className="text-sm text-slate-500">Manage your secret keys for API access.</p>
                  </div>

                  <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl text-sm text-amber-800 flex items-start gap-3">
                    <Shield className="w-5 h-5 text-amber-600 shrink-0" />
                    <div>
                      <strong>Keep these secret!</strong> Your API keys carry the same privileges as your user account. Do not share them or commit them to public repositories.
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-slate-900">Active Keys</h3>
                      <button className="text-[#4361ee] text-sm font-bold hover:underline">Generate New Key</button>
                    </div>

                    <div className="border border-slate-200 rounded-2xl overflow-hidden">
                      <div className="flex items-center justify-between p-4 bg-slate-50 border-b border-slate-200">
                        <div>
                          <div className="font-bold text-slate-900 text-sm">Production Key</div>
                          <div className="text-xs text-slate-500 mt-0.5">Created Mar 12, 2024</div>
                        </div>
                        <div className="flex gap-2">
                          <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:text-slate-900 hover:border-slate-300">
                            <Copy className="w-4 h-4" />
                          </button>
                          <button className="p-2 bg-white border border-slate-200 rounded-lg text-red-500 hover:bg-red-50 hover:border-red-200">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <div className="p-4 bg-white font-mono text-sm text-slate-600 flex items-center justify-between">
                        •••••••••••••••••••••••••••••x7F9a
                        <span className="text-[10px] font-black uppercase px-2 py-1 bg-green-100 text-green-700 rounded-md tracking-wider">Active</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
              
              {/* Fallback for other tabs */}
              {["billing", "team", "notifications", "security"].includes(activeTab) && (
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="flex flex-col items-center justify-center py-20 text-center relative z-10"
                >
                  <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4 text-slate-300">
                    <ExternalLink className="w-8 h-8" />
                  </div>
                  <h2 className="text-xl font-black text-slate-900 mb-2 capitalize">{activeTab} Settings</h2>
                  <p className="text-slate-500 text-sm max-w-sm">This section is being updated in the current sprint. Check back soon.</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Global Save action (only for form tabs) */}
            {activeTab === "profile" && (
              <div className="mt-10 pt-6 border-t border-slate-100 flex justify-end">
                <button
                  onClick={handleSave}
                  disabled={isSaving || saved}
                  className={cn(
                    "flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all shadow-sm",
                    saved 
                      ? "bg-green-500 text-white" 
                      : "bg-[#4361ee] text-white hover:bg-[#3f37c9] shadow-[#4361ee]/20 hover:shadow-md"
                  )}
                >
                  {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                  {saved ? "Saved" : isSaving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
