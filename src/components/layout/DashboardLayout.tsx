"use client";

import * as React from "react";
import Link from "next/link";
import { LayoutDashboard, FileText, Settings, BarChart3, FormInput, Sparkles, ChevronLeft, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePathname, useRouter } from "next/navigation";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();

  const isNewFormPage = pathname === "/dashboard/forms/new";
  const isSubPage = pathname !== "/dashboard";

  const headerTitle = isNewFormPage
    ? "New Form"
    : pathname.startsWith("/dashboard/forms")
    ? "Form Builder"
    : pathname.startsWith("/dashboard/analytics")
    ? "Real-time Analytics"
    : pathname.startsWith("/dashboard/settings")
    ? "System Settings"
    : "Form Builder";

  const navItems = [
    {
      label: "Form Builder",
      href: "/dashboard",
      icon: LayoutDashboard,
      active: pathname === "/dashboard" || pathname.startsWith("/dashboard/forms"),
    },
    {
      label: "Templates",
      href: "/dashboard/templates",
      icon: FileText,
      active: pathname === "/dashboard/templates",
    },
    {
      label: "Real-time Analytics",
      href: "/dashboard/analytics",
      icon: BarChart3,
      active: pathname === "/dashboard/analytics",
    },
    {
      label: "System Settings",
      href: "/dashboard/settings",
      icon: Settings,
      active: pathname === "/dashboard/settings",
    },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 font-sans antialiased overflow-hidden">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-slate-200 bg-white">
        <div className="flex h-full flex-col px-4 py-6 justify-between">
          <div className="space-y-8">
            {/* Logo */}
            <div className="flex items-center justify-between px-2">
              <Link href="/" className="flex items-center gap-2">
                <div className="bg-[#4361ee] text-white p-2 rounded-xl shadow-sm shadow-[#4361ee]/20">
                  <FormInput className="h-5 w-5" />
                </div>
                <span className="text-lg font-bold tracking-tight text-slate-900">
                  FormFlow
                </span>
              </Link>
              <button className="text-slate-500 hover:text-slate-700 border border-slate-200 p-1.5 rounded-lg bg-white shadow-sm transition-colors">
                <ChevronLeft className="h-4 w-4" />
              </button>
            </div>

            {/* Nav List */}
            <nav className="space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 border border-transparent",
                      item.active
                        ? "bg-blue-50 text-[#4361ee] border-blue-100 shadow-sm"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                    )}
                  >
                    <Icon className={cn("h-4 w-4", item.active ? "text-[#4361ee]" : "text-slate-400")} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Sidebar Footer / User Profile */}
          <div className="border-t border-slate-200 pt-4">
            <div className="flex items-center gap-3 rounded-xl bg-white p-3 border border-slate-200 shadow-sm">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#4361ee]/10 text-[#4361ee] font-bold">
                JD
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-semibold truncate text-slate-900">John Doe</p>
                <p className="text-xs text-slate-500 truncate">Pro Account</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-64 flex flex-col h-screen overflow-hidden bg-slate-50">
        {/* Header */}
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-8 shadow-sm z-10">
          <div className="flex items-center gap-3">
            {/* Back button — shown on sub-pages */}
            {isSubPage && (
              <button
                onClick={() => router.push("/dashboard")}
                className="flex items-center gap-1.5 text-slate-500 hover:text-slate-900 transition-colors group"
                title="Back to Dashboard"
              >
                <div className="w-7 h-7 rounded-lg border border-slate-200 bg-white shadow-sm flex items-center justify-center group-hover:border-slate-300 transition-all">
                  <ChevronLeft className="w-4 h-4" />
                </div>
              </button>
            )}
            <h1 className="text-md font-bold tracking-tight text-slate-900">{headerTitle}</h1>
          </div>
          <div className="flex items-center gap-4">
            {/* Quick create button */}
            {!isSubPage && (
              <button
                onClick={() => router.push("/dashboard/forms/new")}
                className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 bg-[#4361ee] text-white rounded-lg hover:bg-[#3f37c9] transition-colors shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" /> New Form
              </button>
            )}
            <div className="flex items-center gap-1.5 rounded-full bg-amber-50 px-3.5 py-1.5 border border-amber-200 text-[10px] font-bold text-amber-700 tracking-wider shadow-sm">
              <Sparkles className="h-3 w-3 text-amber-500" />
              PREMIUM SANDBOX
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-[#3a0ca3] to-[#4361ee] text-xs font-bold text-white shadow-md">
              S
            </div>
          </div>
        </header>

        {/* Child Views */}
        <div className="flex-1 overflow-y-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
