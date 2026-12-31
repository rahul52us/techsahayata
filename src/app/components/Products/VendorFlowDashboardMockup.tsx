"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Bell,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileCheck2,
  FileText,
  GitBranch,
  Inbox,
  LayoutDashboard,
  MessageSquare,
  ShieldCheck,
  Users,
  Webhook,
} from "lucide-react";
import { useEffect, useState } from "react";

interface VendorFlowDashboardMockupProps {
  compact?: boolean;
}

function AnimatedCounter({
  target,
  duration = 850,
}: {
  target: number;
  duration?: number;
}) {
  const reduceMotion = useReducedMotion();
  const [val, setVal] = useState(reduceMotion ? target : 0);

  useEffect(() => {
    if (reduceMotion) {
      setVal(target);
      return;
    }
    let start: number | null = null;
    let rafId: number;

    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration, reduceMotion]);

  return <>{val.toLocaleString()}</>;
}

const kpiCards = [
  { label: "Total Vendors", value: 248, delta: "Active records" },
  { label: "Pending", value: 32, delta: "3 stages" },
  { label: "Workflows", value: 14, delta: "Auto-routed" },
  { label: "Documents", value: 1284, delta: "Portal + OCR" },
];

const submissions = [
  {
    id: "VF-2026-0418",
    vendor: "Acme Technologies",
    type: "Onboarding & Tax",
    stage: "L2 · Finance",
    status: "Under Review" as const,
    statusTone: "bg-sky-500/15 text-sky-300 border-sky-400/30",
    reviewer: "A. Mehta",
    note: "GST & cancelled cheque verified at L1. Awaiting finance banking sign-off.",
    source: "Self-Service Portal",
  },
  {
    id: "VF-2026-0417",
    vendor: "Northstar Logistics",
    type: "Banking & Compliance",
    stage: "L3 · Legal",
    status: "Approved" as const,
    statusTone: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
    reviewer: "S. Kulkarni",
    note: "All 3 approval levels completed. Webhook dispatched to ERP.",
    source: "Self-Service Portal",
  },
  {
    id: "VF-2026-0416",
    vendor: "Meridian Cloud Pvt",
    type: "Email OCR · Invoice",
    stage: "L1 · Procurement",
    status: "Under Review" as const,
    statusTone: "bg-blue-500/15 text-blue-300 border-blue-400/30",
    reviewer: "R. Sharma",
    note: "Extracted from vendors@company.com via ImapFlow + Tesseract OCR.",
    source: "IMAP Email Sync",
  },
];

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Users, label: "Vendors", badge: "248", active: false },
  { icon: GitBranch, label: "Workflows", badge: "14", active: false },
  { icon: FileCheck2, label: "Approvals", badge: "32", active: false },
  { icon: Inbox, label: "Email OCR", active: false },
  { icon: Webhook, label: "Webhooks", active: false },
];

export default function VendorFlowDashboardMockup({
  compact = false,
}: VendorFlowDashboardMockupProps) {
  const [filter, setFilter] = useState<"All" | "Under Review" | "Approved">(
    "All"
  );
  const [selectedId, setSelectedId] = useState<string>(submissions[0].id);

  const visibleDocs = submissions.filter((d) =>
    filter === "All" ? true : d.status === filter
  );

  // Keep selected row synced with the active filter
  const selectedDoc =
    visibleDocs.find((d) => d.id === selectedId) ||
    visibleDocs[0] ||
    submissions[0];

  const handleFilterChange = (tab: "All" | "Under Review" | "Approved") => {
    setFilter(tab);
    const nextList = submissions.filter((d) =>
      tab === "All" ? true : d.status === tab
    );
    if (nextList.length > 0 && !nextList.some((d) => d.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  return (
    <div className="relative font-sans">
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-2 -z-10 rounded-3xl bg-gradient-to-tr from-blue-600/20 via-sky-400/10 to-transparent blur-2xl"
      />

      <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-950/90 shadow-[0_24px_70px_rgba(2,6,23,0.6)] ring-1 ring-white/5 backdrop-blur-xl">
        {/* Window Chrome */}
        <div className="flex items-center justify-between border-b border-white/10 bg-slate-900/90 px-3 py-2 sm:px-3.5">
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-rose-400/80 sm:h-2.5 sm:w-2.5" />
            <span className="h-2 w-2 shrink-0 rounded-full bg-amber-300/80 sm:h-2.5 sm:w-2.5" />
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400/80 sm:h-2.5 sm:w-2.5" />
            <span className="ml-1 max-w-[140px] truncate rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-400 sm:ml-1.5 sm:max-w-none">
              app.vendorflow.io/workspace
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300 sm:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Interactive Preview
            </span>
            <Bell className="h-3.5 w-3.5 text-slate-400" />
          </div>
        </div>

        {/* Workspace Body */}
        <div className="flex">
          {/* Adaptive Sidebar: hidden on mobile, icon rail on sm-lg, full on xl */}
          {!compact && (
            <aside className="hidden shrink-0 border-r border-white/10 bg-slate-900/50 p-2.5 sm:flex sm:w-14 sm:flex-col sm:items-center xl:w-44 xl:items-stretch">
              <div className="mb-3 flex items-center justify-center gap-2 rounded-lg border border-blue-500/25 bg-blue-500/10 p-1.5 xl:justify-start xl:px-2.5">
                <ShieldCheck className="h-4 w-4 shrink-0 text-sky-400" />
                <div className="hidden min-w-0 xl:block">
                  <p className="truncate text-[11px] font-semibold leading-tight text-white">
                    VendorFlow
                  </p>
                  <p className="truncate text-[9px] text-sky-300/80">
                    Demo Tenant
                  </p>
                </div>
              </div>

              <nav className="space-y-1 text-[11px]">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      title={item.label}
                      className={`flex items-center justify-center gap-2 rounded-lg p-1.5 xl:justify-between xl:px-2.5 ${
                        item.active
                          ? "bg-blue-600/25 font-semibold text-white"
                          : "text-slate-400"
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <Icon className="h-3.5 w-3.5 shrink-0 text-sky-400/90" />
                        <span className="hidden truncate xl:inline">
                          {item.label}
                        </span>
                      </span>
                      {item.badge && (
                        <span className="hidden rounded bg-white/[0.06] px-1.5 py-0.5 text-[9px] text-slate-300 xl:inline">
                          {item.badge}
                        </span>
                      )}
                    </div>
                  );
                })}
              </nav>
            </aside>
          )}

          {/* Main Panel */}
          <div className="min-w-0 flex-1 p-2.5 sm:p-3.5">
            {/* Header & Filter Tabs */}
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 sm:mb-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white">
                  Operations Command Center
                </p>
                <p className="text-[10px] text-slate-400">
                  Click any submission to inspect audit trail
                </p>
              </div>

              <div className="flex items-center gap-0.5 rounded-lg border border-white/10 bg-white/[0.04] p-0.5 text-[10px]">
                {(["All", "Under Review", "Approved"] as const).map((tab) => {
                  const active = filter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => handleFilterChange(tab)}
                      className={`relative whitespace-nowrap rounded-md px-2 py-1 font-medium transition-colors ${
                        active ? "text-white" : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="vf-filter-pill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-md bg-blue-600"
                        />
                      )}
                      <span className="relative z-10">{tab}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Compact KPI Strip */}
            <div className="mb-2.5 grid grid-cols-2 gap-1.5 sm:mb-3 sm:grid-cols-4 sm:gap-2">
              {kpiCards.map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-1.5 transition-colors hover:border-sky-400/30 sm:py-2"
                >
                  <p className="truncate text-[10px] font-medium text-slate-400">
                    {kpi.label}
                  </p>
                  <div className="mt-0.5 flex items-baseline justify-between gap-1">
                    <p className="text-sm font-bold tracking-tight text-white sm:text-base">
                      <AnimatedCounter target={kpi.value} />
                    </p>
                    <span className="hidden truncate text-[9px] text-sky-300/85 2xl:inline">
                      {kpi.delta}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Submissions Card */}
            <div className="rounded-xl border border-white/10 bg-slate-900/60 p-2 sm:p-2.5">
              <div className="mb-2 flex items-center justify-between px-0.5">
                <div className="flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5 text-sky-400" />
                  <span className="text-[11px] font-semibold text-white">
                    Recent Submissions
                  </span>
                </div>
                <span className="text-[10px] text-slate-400">
                  {visibleDocs.length} shown
                </span>
              </div>

              <div className="space-y-1.5">
                {visibleDocs.map((doc) => {
                  const isSelected = doc.id === selectedDoc.id;
                  return (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => setSelectedId(doc.id)}
                      className={`flex w-full items-center justify-between gap-2 rounded-lg border px-2 py-1.5 text-left text-[11px] transition-all sm:px-2.5 ${
                        isSelected
                          ? "border-sky-400/50 bg-blue-500/15"
                          : "border-white/5 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="shrink-0 font-mono text-[9.5px] text-sky-300 sm:text-[10px]">
                            {doc.id}
                          </span>
                          <span className="truncate font-semibold text-white">
                            {doc.vendor}
                          </span>
                        </div>
                        <p className="truncate text-[10px] text-slate-400">
                          {doc.type} · {doc.stage}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
                        <span
                          className={`whitespace-nowrap rounded-full border px-1.5 py-0.5 text-[9px] font-medium sm:px-2 sm:text-[9.5px] ${doc.statusTone}`}
                        >
                          {doc.status}
                        </span>
                        <ChevronRight
                          className={`h-3.5 w-3.5 text-slate-400 transition-transform ${
                            isSelected ? "rotate-90 text-sky-300" : ""
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Compact Audit Inspector */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedDoc.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="mt-2 rounded-lg border border-sky-400/20 bg-slate-950/80 px-2.5 py-2 text-[10px]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sky-300">
                    <span className="flex items-center gap-1 font-semibold">
                      <Activity className="h-3 w-3 shrink-0" />
                      {selectedDoc.id} · {selectedDoc.source}
                    </span>
                    <span className="flex items-center gap-1 text-slate-300">
                      <Clock className="h-3 w-3 shrink-0 text-sky-400" />
                      {selectedDoc.reviewer}
                    </span>
                  </div>
                  <p className="mt-1 flex items-start gap-1.5 leading-snug text-slate-300">
                    <MessageSquare className="mt-0.5 h-3 w-3 shrink-0 text-sky-400" />
                    <span>{selectedDoc.note}</span>
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Integrated Live Status Bar (replaces overlapping floating pill) */}
        {!compact && (
          <div className="flex items-center justify-between border-t border-white/10 bg-slate-900/80 px-3.5 py-2 text-[10.5px] text-slate-300">
            <span className="flex items-center gap-2 truncate font-medium">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <span className="truncate">
                Level 1 Verified · Routed to Finance Queue
              </span>
            </span>
            <span className="ml-2 flex shrink-0 items-center gap-1.5 font-mono text-[9.5px] text-sky-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              LIVE
            </span>
          </div>
        )}
      </div>
    </div>
  );
}