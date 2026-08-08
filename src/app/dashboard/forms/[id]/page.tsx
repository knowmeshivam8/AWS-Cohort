"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import {
  ChevronLeft, Edit3, Share2, Trash2, BarChart3, Eye,
  Copy, Check, ExternalLink, FileText, Clock, Layers,
  AlertCircle, Loader2, RefreshCw, Download, Globe,
  Lock, Zap, Users, TrendingUp, ChevronRight, MoreVertical,
  Calendar, Mail, Phone, AlignLeft, List, CheckSquare, CircleDot,
  ToggleLeft, Star, UploadCloud, Hash, Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";

interface FormField {
  id: string;
  type: string;
  label: string;
  required?: boolean;
  placeholder?: string;
  options?: string[];
}

interface FormData {
  formId: string;
  title: string;
  description: string;
  fields: FormField[];
  createdAt?: string;
  updatedAt?: string;
  userId?: string;
}

interface Response {
  responseId: string;
  formId: string;
  submittedAt: string;
  data: Record<string, unknown>;
}

const FIELD_ICONS: Record<string, React.ReactNode> = {
  text:     <FileText className="w-4 h-4" />,
  textarea: <AlignLeft className="w-4 h-4" />,
  number:   <Hash className="w-4 h-4" />,
  email:    <Mail className="w-4 h-4" />,
  phone:    <Phone className="w-4 h-4" />,
  select:   <List className="w-4 h-4" />,
  checkbox: <CheckSquare className="w-4 h-4" />,
  radio:    <CircleDot className="w-4 h-4" />,
  date:     <Calendar className="w-4 h-4" />,
  file:     <UploadCloud className="w-4 h-4" />,
  toggle:   <ToggleLeft className="w-4 h-4" />,
  rating:   <Star className="w-4 h-4" />,
};

const FIELD_COLORS: Record<string, string> = {
  text:     "#4361ee",
  textarea: "#7209b7",
  number:   "#f72585",
  email:    "#06d6a0",
  phone:    "#4cc9f0",
  select:   "#f4a261",
  checkbox: "#3a0ca3",
  radio:    "#e63946",
  date:     "#4361ee",
  file:     "#7209b7",
  toggle:   "#06d6a0",
  rating:   "#f4a261",
};

type TabId = "overview" | "responses" | "share" | "settings";

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: "overview",   label: "Overview",   icon: <BarChart3 className="w-4 h-4" /> },
  { id: "responses",  label: "Responses",  icon: <Users className="w-4 h-4" /> },
  { id: "share",      label: "Share",      icon: <Share2 className="w-4 h-4" /> },
  { id: "settings",   label: "Settings",   icon: <Layers className="w-4 h-4" /> },
];

// ── Helper: copy to clipboard ──────────────────────────────────────────────────
function CopyButton({ value, label = "Copy" }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      className={cn(
        "flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg border transition-all",
        copied
          ? "bg-green-50 border-green-300 text-green-700"
          : "bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900"
      )}
    >
      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
      {copied ? "Copied!" : label}
    </button>
  );
}

// ── TABS ──────────────────────────────────────────────────────────────────────

function OverviewTab({ form, responses }: { form: FormData; responses: Response[] }) {
  const stats = [
    {
      label: "Total Fields",
      value: form.fields?.length ?? 0,
      icon: <FileText className="w-5 h-5" />,
      color: "#4361ee",
      sub: "configured in builder",
    },
    {
      label: "Total Responses",
      value: responses.length,
      icon: <Users className="w-5 h-5" />,
      color: "#7209b7",
      sub: "all time",
    },
    {
      label: "Completion Rate",
      value: responses.length > 0 ? "84%" : "—",
      icon: <TrendingUp className="w-5 h-5" />,
      color: "#06d6a0",
      sub: "avg across all sessions",
    },
    {
      label: "Last Response",
      value: responses.length > 0
        ? new Date(responses[0].submittedAt).toLocaleDateString()
        : "—",
      icon: <Clock className="w-5 h-5" />,
      color: "#f72585",
      sub: "most recent submission",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -3 }}
            className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${stat.color}15` }}>
                <div style={{ color: stat.color }}>{stat.icon}</div>
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900 mb-0.5">{stat.value}</div>
            <div className="text-sm font-semibold text-slate-700">{stat.label}</div>
            <div className="text-xs text-slate-400 mt-0.5">{stat.sub}</div>
          </motion.div>
        ))}
      </div>

      {/* Fields list */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h3 className="font-black text-slate-900">Form Fields</h3>
          <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-full">
            {form.fields?.length ?? 0} total
          </span>
        </div>

        {!form.fields || form.fields.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center px-6">
            <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
              <FileText className="w-7 h-7 text-slate-300" />
            </div>
            <h4 className="font-bold text-slate-700 mb-1">No fields yet</h4>
            <p className="text-sm text-slate-400 max-w-xs mb-5">
              This form is empty. Open the builder to drag & drop fields.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {form.fields.map((field, i) => {
              const color = FIELD_COLORS[field.type] ?? "#4361ee";
              const icon  = FIELD_ICONS[field.type] ?? <FileText className="w-4 h-4" />;
              return (
                <motion.div
                  key={field.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-4 px-6 py-3.5 hover:bg-slate-50 transition-colors"
                >
                  <span className="text-xs font-black text-slate-300 w-5 text-right shrink-0">{i + 1}</span>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${color}15` }}>
                    <div style={{ color }}>{icon}</div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-slate-800 truncate">{field.label}</div>
                    <div className="text-xs text-slate-400 capitalize">{field.type}</div>
                  </div>
                  {field.required && (
                    <span className="text-[10px] font-black uppercase tracking-wide px-2 py-0.5 rounded-full bg-red-50 text-red-500 shrink-0">
                      Required
                    </span>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Dates */}
      <div className="grid grid-cols-2 gap-4">
        {[
          { label: "Created", value: form.createdAt ? new Date(form.createdAt).toLocaleString() : "—", color: "#4361ee" },
          { label: "Last Updated", value: form.updatedAt ? new Date(form.updatedAt).toLocaleString() : "—", color: "#7209b7" },
        ].map((item) => (
          <div key={item.label} className="bg-white border border-slate-200 rounded-xl px-5 py-4 shadow-sm">
            <div className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{item.label}</div>
            <div className="text-sm font-bold text-slate-800">{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ResponsesTab({ responses, form }: { responses: Response[]; form: FormData }) {
  const [insights, setInsights] = useState<{ summary: string; keyTakeaways: string[]; sentiment: string } | null>(null);
  const [isGeneratingInsights, setIsGeneratingInsights] = useState(false);
  const [insightError, setInsightError] = useState<string | null>(null);

  const generateInsights = async () => {
    setIsGeneratingInsights(true);
    setInsightError(null);
    try {
      const res = await fetch("/api/ai/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ form, responses })
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "Failed to generate insights");
      setInsights(data.data);
    } catch (err: any) {
      setInsightError(err.message);
    } finally {
      setIsGeneratingInsights(false);
    }
  };

  if (responses.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl flex flex-col items-center justify-center py-24 text-center shadow-sm">
        <div className="w-16 h-16 rounded-2xl bg-[#4361ee]/10 flex items-center justify-center mb-5">
          <Users className="w-8 h-8 text-[#4361ee]" />
        </div>
        <h3 className="text-lg font-black text-slate-900 mb-2">No responses yet</h3>
        <p className="text-sm text-slate-500 max-w-xs">
          Share your form link to start collecting responses. They'll appear here in real time.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* AI Insights Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-32 bg-gradient-to-br from-[#4361ee]/5 to-[#7209b7]/5 rounded-full blur-3xl -z-10" />
        
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
          <div>
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#7209b7]" />
              AI Insights
            </h3>
            <p className="text-sm text-slate-500 mt-1">Get an instant summary of your form responses.</p>
          </div>
          <button
            onClick={generateInsights}
            disabled={isGeneratingInsights}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-[#4361ee] to-[#7209b7] text-white font-bold text-sm rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 shadow-sm shadow-[#4361ee]/20"
          >
            {isGeneratingInsights ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {isGeneratingInsights ? "Analyzing..." : (insights ? "Regenerate Insights" : "Generate Insights")}
          </button>
        </div>

        {insightError && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl">
            {insightError}
          </div>
        )}

        {insights && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl text-slate-700 text-sm font-medium leading-relaxed">
              "{insights.summary}"
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Key Takeaways</h4>
                <ul className="space-y-2">
                  {insights.keyTakeaways.map((point, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#4361ee] mt-1.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Overall Sentiment</h4>
                <div className="inline-flex items-center justify-center px-4 py-2 rounded-xl text-sm font-bold bg-white border border-slate-200 shadow-sm">
                  {insights.sentiment === "Positive" && <span className="text-green-600 flex items-center gap-2">😊 Positive</span>}
                  {insights.sentiment === "Neutral" && <span className="text-slate-600 flex items-center gap-2">😐 Neutral</span>}
                  {insights.sentiment === "Negative" && <span className="text-red-600 flex items-center gap-2">😟 Negative</span>}
                  {insights.sentiment === "Mixed" && <span className="text-purple-600 flex items-center gap-2">🤔 Mixed</span>}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Responses List */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
        <h3 className="font-black text-slate-900">All Responses</h3>
        <button className="flex items-center gap-1.5 text-xs font-bold text-slate-600 px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
          <Download className="w-3.5 h-3.5" /> Export CSV
        </button>
      </div>
      <div className="divide-y divide-slate-100">
        {responses.map((resp, i) => (
          <div key={resp.responseId} className="px-6 py-4 hover:bg-slate-50 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-black text-slate-400">Response #{i + 1}</span>
              <span className="text-xs text-slate-400">{new Date(resp.submittedAt).toLocaleString()}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(resp.data ?? {}).slice(0, 4).map(([key, val]) => (
                <div key={key} className="text-xs">
                  <span className="font-bold text-slate-600">{key}: </span>
                  <span className="text-slate-500">{String(val)}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
}

function ShareTab({ form }: { form: FormData }) {
  const shareUrl = `${typeof window !== "undefined" ? window.location.origin : ""}/f/${form.formId}`;

  return (
    <div className="space-y-6">
      {/* Share link */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-[#4361ee]/10 flex items-center justify-center">
            <Globe className="w-5 h-5 text-[#4361ee]" />
          </div>
          <div>
            <h3 className="font-black text-slate-900">Public Share Link</h3>
            <p className="text-xs text-slate-500">Anyone with this link can fill in your form</p>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="flex-1 flex items-center gap-2 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-sm text-[#4361ee] truncate">
            <ExternalLink className="w-4 h-4 shrink-0 text-slate-400" />
            <span className="truncate">{shareUrl}</span>
          </div>
          <CopyButton value={shareUrl} label="Copy Link" />
          <a
            href={shareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5" /> Open
          </a>
        </div>
      </div>

      {/* Embed */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-[#7209b7]/10 flex items-center justify-center">
            <Zap className="w-5 h-5 text-[#7209b7]" />
          </div>
          <div>
            <h3 className="font-black text-slate-900">Embed Code</h3>
            <p className="text-xs text-slate-500">Drop this snippet anywhere in your HTML</p>
          </div>
        </div>
        <div className="relative">
          <pre className="bg-slate-900 text-green-400 text-xs rounded-xl p-4 overflow-x-auto font-mono leading-relaxed">
{`<iframe
  src="${shareUrl}"
  width="100%"
  height="600"
  frameborder="0"
></iframe>`}
          </pre>
          <div className="absolute top-3 right-3">
            <CopyButton
              value={`<iframe src="${shareUrl}" width="100%" height="600" frameborder="0"></iframe>`}
              label="Copy"
            />
          </div>
        </div>
      </div>

      {/* Access control */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-[#06d6a0]/10 flex items-center justify-center">
            <Lock className="w-5 h-5 text-[#06d6a0]" />
          </div>
          <div>
            <h3 className="font-black text-slate-900">Access Control</h3>
            <p className="text-xs text-slate-500">Control who can see and fill in your form</p>
          </div>
        </div>
        <div className="space-y-3">
          {[
            { label: "Public", desc: "Anyone with the link", active: true, color: "#06d6a0" },
            { label: "Password Protected", desc: "Require a password to access", active: false, color: "#4361ee" },
            { label: "Invite Only", desc: "Only specific emails can respond", active: false, color: "#7209b7" },
          ].map((opt) => (
            <label key={opt.label} className={cn(
              "flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all",
              opt.active ? "border-[#06d6a0]/40 bg-[#06d6a0]/5" : "border-slate-200 hover:border-slate-300"
            )}>
              <div className={cn(
                "w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-all",
                opt.active ? "border-[#06d6a0]" : "border-slate-300"
              )}>
                {opt.active && <div className="w-2 h-2 rounded-full bg-[#06d6a0]" />}
              </div>
              <div>
                <div className="text-sm font-bold text-slate-800">{opt.label}</div>
                <div className="text-xs text-slate-500">{opt.desc}</div>
              </div>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

function SettingsTab({ form, onDelete }: { form: FormData; onDelete: () => void }) {
  return (
    <div className="space-y-6">
      {/* Form status */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h3 className="font-black text-slate-900 mb-4">Form Status</h3>
        <div className="flex items-center gap-4">
          {["Active", "Paused", "Closed"].map((status) => (
            <label key={status} className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 cursor-pointer font-semibold text-sm transition-all",
              status === "Active"
                ? "border-green-400 bg-green-50 text-green-700"
                : "border-slate-200 text-slate-500 hover:border-slate-300"
            )}>
              <div className={cn(
                "w-3.5 h-3.5 rounded-full border-2",
                status === "Active" ? "bg-green-400 border-green-400" : "border-slate-300"
              )} />
              {status}
            </label>
          ))}
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h3 className="font-black text-slate-900 mb-4">Email Notifications</h3>
        <div className="space-y-3">
          {[
            "Notify me on every new response",
            "Send daily digest summary",
            "Alert on suspicious activity",
          ].map((item) => (
            <label key={item} className="flex items-center gap-3 cursor-pointer group">
              <div className="w-5 h-5 rounded-md border-2 border-[#4361ee] bg-[#4361ee] flex items-center justify-center shrink-0">
                <Check className="w-3 h-3 text-white" />
              </div>
              <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900 transition-colors">{item}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Danger zone */}
      <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <AlertCircle className="w-5 h-5 text-red-500" />
          <h3 className="font-black text-red-700">Danger Zone</h3>
        </div>
        <p className="text-sm text-red-600 mb-4">
          Deleting a form is permanent and cannot be undone. All responses will be lost.
        </p>
        <button
          onClick={onDelete}
          className="flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-sm rounded-xl transition-colors shadow-sm"
        >
          <Trash2 className="w-4 h-4" />
          Delete This Form
        </button>
      </div>
    </div>
  );
}

// ── MAIN PAGE ─────────────────────────────────────────────────────────────────

export default function FormDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [form, setForm] = useState<FormData | null>(null);
  const [responses, setResponses] = useState<Response[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isNotFound, setIsNotFound] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchData = async () => {
    setIsRefreshing(true);
    try {
      const [formRes, respRes] = await Promise.all([
        fetch(`/api/forms/${id}`),
        fetch(`/api/forms/${id}/responses`),
      ]);
      const formJson = await formRes.json();
      const respJson = await respRes.json();

      if (!formJson.success || !formJson.data?.formId) {
        setIsNotFound(true);
        return;
      }
      setForm(formJson.data);
      setResponses(respJson.success ? respJson.data : []);
    } catch {
      setIsNotFound(true);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => { fetchData(); }, [id]);

  const handleDelete = async () => {
    if (!confirm("Are you sure? This cannot be undone.")) return;
    await fetch(`/api/forms/${id}`, { method: "DELETE" });
    router.push("/dashboard");
  };

  // ── Loading ──
  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 rounded-full border-4 border-[#4361ee]/20" />
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#4361ee] animate-spin" />
          </div>
          <div className="text-sm font-semibold text-slate-500">Loading form details…</div>
        </div>
      </DashboardLayout>
    );
  }

  // ── 404 Not Found ──
  if (isNotFound || !form) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center h-[60vh] gap-6 text-center px-6">
          <div className="w-20 h-20 rounded-3xl bg-red-50 border border-red-100 flex items-center justify-center">
            <AlertCircle className="w-10 h-10 text-red-400" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900 mb-2">Form Not Found</h2>
            <p className="text-slate-500 text-sm max-w-sm">
              No form exists with ID <code className="font-mono text-[#4361ee] bg-blue-50 px-1.5 py-0.5 rounded">{id}</code>.
              It may have been deleted or the URL is incorrect.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => router.push("/dashboard")}
              className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
            >
              <ChevronLeft className="w-4 h-4" />
              Back to Dashboard
            </button>
            <button
              onClick={() => router.push("/dashboard/forms/new")}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#4361ee] rounded-xl text-sm font-bold text-white hover:bg-[#3f37c9] transition-colors shadow-md"
            >
              Create New Form
            </button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // ── Main view ──
  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        {/* ── Page header ── */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            {/* Back */}
            <motion.button
              whileHover={{ x: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push("/dashboard")}
              className="mt-1 flex items-center gap-1.5 text-slate-500 hover:text-slate-900 transition-colors group shrink-0"
              title="Back to Dashboard"
            >
              <div className="w-8 h-8 rounded-full border border-slate-200 bg-white shadow-sm flex items-center justify-center group-hover:border-slate-300 group-hover:shadow-md transition-all">
                <ChevronLeft className="w-4 h-4" />
              </div>
            </motion.button>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                  {form.title}
                </h1>
                <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full bg-green-100 text-green-700">
                  Active
                </span>
              </div>
              <p className="text-sm text-slate-500 font-medium max-w-lg line-clamp-2">
                {form.description || "No description"}
              </p>
              <div className="flex items-center gap-4 mt-2">
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5" />
                  {form.fields?.length ?? 0} fields
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  {responses.length} responses
                </span>
                {form.createdAt && (
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {new Date(form.createdAt).toLocaleDateString()}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 shrink-0">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={fetchData}
              disabled={isRefreshing}
              className="w-9 h-9 rounded-xl border border-slate-200 bg-white shadow-sm flex items-center justify-center text-slate-500 hover:text-slate-900 hover:border-slate-300 transition-all"
              title="Refresh"
            >
              <RefreshCw className={cn("w-4 h-4", isRefreshing && "animate-spin")} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setActiveTab("share")}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-white shadow-sm text-sm font-bold text-slate-700 hover:border-slate-300 transition-all"
            >
              <Share2 className="w-4 h-4" />
              Share
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => router.push(`/dashboard/forms/${id}/edit`)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#4361ee] text-white text-sm font-bold shadow-md hover:bg-[#3f37c9] transition-all"
            >
              <Edit3 className="w-4 h-4" />
              Edit Form
            </motion.button>
          </div>
        </div>

        {/* ── Tab nav ── */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-2xl w-fit">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "relative flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-bold transition-all duration-200",
                activeTab === tab.id
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              )}
            >
              {tab.icon}
              {tab.label}
              {tab.id === "responses" && responses.length > 0 && (
                <span className="ml-1 text-[10px] font-black bg-[#4361ee] text-white rounded-full px-1.5 py-0.5">
                  {responses.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* ── Tab content ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === "overview"  && <OverviewTab  form={form} responses={responses} />}
            {activeTab === "responses" && <ResponsesTab responses={responses} form={form} />}
            {activeTab === "share"     && <ShareTab     form={form} />}
            {activeTab === "settings"  && <SettingsTab  form={form} onDelete={handleDelete} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}
