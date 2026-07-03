"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import {
  BarChart3, TrendingUp, Users, Clock, Globe, Laptop,
  Smartphone, MousePointerClick, Filter, Download, 
  ArrowUpRight, ArrowDownRight, Activity
} from "lucide-react";
import { cn } from "@/lib/utils";

const OVERVIEW_STATS = [
  { label: "Total Views", value: "142.5K", trend: "+12.5%", isUp: true, icon: Eye, color: "#4361ee" },
  { label: "Submissions", value: "24.1K", trend: "+8.2%", isUp: true, icon: Users, color: "#7209b7" },
  { label: "Avg. Conversion", value: "16.9%", trend: "-2.1%", isUp: false, icon: TrendingUp, color: "#f72585" },
  { label: "Avg. Time", value: "1m 45s", trend: "+0.5%", isUp: true, icon: Clock, color: "#06d6a0" },
];

// Reusing generic icons since Eye isn't imported from lucide-react above by mistake, fixing it inline:
function Eye(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>;
}

const WEEKLY_DATA = [
  { day: "Mon", views: 120, subs: 30 },
  { day: "Tue", views: 180, subs: 45 },
  { day: "Wed", views: 240, subs: 70 },
  { day: "Thu", views: 210, subs: 55 },
  { day: "Fri", views: 290, subs: 90 },
  { day: "Sat", views: 350, subs: 110 },
  { day: "Sun", views: 280, subs: 85 },
];

const DEVICE_DATA = [
  { label: "Mobile", value: 65, icon: Smartphone, color: "#4361ee" },
  { label: "Desktop", value: 30, icon: Laptop, color: "#7209b7" },
  { label: "Tablet", value: 5, icon: Globe, color: "#f72585" },
];

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("7D");
  const maxViews = Math.max(...WEEKLY_DATA.map(d => d.views));

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-8 pb-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">
              Real-time Analytics
            </h1>
            <p className="text-slate-500 font-medium flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              Live tracking active across all forms
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex bg-white rounded-xl border border-slate-200 p-1 shadow-sm">
              {["24H", "7D", "30D", "ALL"].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={cn(
                    "px-4 py-1.5 rounded-lg text-xs font-bold transition-all",
                    timeRange === range
                      ? "bg-slate-100 text-slate-900"
                      : "text-slate-500 hover:text-slate-700"
                  )}
                >
                  {range}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 shadow-sm transition-colors">
              <Download className="w-4 h-4" /> Export
            </button>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {OVERVIEW_STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${stat.color}15` }}>
                    <Icon className="w-5 h-5" style={{ color: stat.color }} />
                  </div>
                  <div className={cn(
                    "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-md",
                    stat.isUp ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
                  )}>
                    {stat.isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {stat.trend}
                  </div>
                </div>
                <div className="text-3xl font-black text-slate-900 mb-1">{stat.value}</div>
                <div className="text-sm font-semibold text-slate-500">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Chart */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="font-black text-slate-900 text-lg">Traffic & Submissions</h3>
                <p className="text-sm text-slate-500">Form views vs actual completions</p>
              </div>
              <Activity className="w-5 h-5 text-slate-400" />
            </div>

            <div className="h-64 flex items-end justify-between gap-2 md:gap-4 relative mt-10">
              {/* Background grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20">
                {[0, 1, 2, 3].map(i => <div key={i} className="w-full border-b border-dashed border-slate-400" />)}
              </div>

              {WEEKLY_DATA.map((d, i) => {
                const viewHeight = (d.views / maxViews) * 100;
                const subHeight = (d.subs / maxViews) * 100;
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-3 relative z-10 group">
                    {/* Tooltip */}
                    <div className="absolute -top-12 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg whitespace-nowrap z-20 shadow-xl">
                      <div className="text-[#4cc9f0]">{d.views} Views</div>
                      <div className="text-[#7209b7]">{d.subs} Subs</div>
                    </div>
                    
                    {/* Bars */}
                    <div className="w-full flex justify-center gap-1 items-end h-full">
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${viewHeight}%` }}
                        transition={{ delay: i * 0.1, type: "spring" }}
                        className="w-1/2 max-w-[20px] bg-[#4cc9f0] rounded-t-sm opacity-60 hover:opacity-100 transition-opacity"
                      />
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${subHeight}%` }}
                        transition={{ delay: i * 0.1 + 0.2, type: "spring" }}
                        className="w-1/2 max-w-[20px] bg-[#7209b7] rounded-t-sm hover:brightness-110 transition-all"
                      />
                    </div>
                    <span className="text-xs font-bold text-slate-500">{d.day}</span>
                  </div>
                );
              })}
            </div>
            
            {/* Legend */}
            <div className="flex items-center justify-center gap-6 mt-8 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-[#4cc9f0] opacity-60" />
                <span className="text-xs font-bold text-slate-600">Total Views</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-[#7209b7]" />
                <span className="text-xs font-bold text-slate-600">Submissions</span>
              </div>
            </div>
          </div>

          {/* Device Breakdown */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col">
            <h3 className="font-black text-slate-900 text-lg mb-1">Devices</h3>
            <p className="text-sm text-slate-500 mb-8">Traffic by platform</p>
            
            <div className="flex-1 flex flex-col justify-center space-y-6">
              {DEVICE_DATA.map((d, i) => {
                const Icon = d.icon;
                return (
                  <div key={d.label}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                        <Icon className="w-4 h-4" style={{ color: d.color }} />
                        {d.label}
                      </div>
                      <span className="text-sm font-black text-slate-900">{d.value}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${d.value}%` }}
                        transition={{ delay: 0.5 + i * 0.2, duration: 0.8 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: d.color }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
