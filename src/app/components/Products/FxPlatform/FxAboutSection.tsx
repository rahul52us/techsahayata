"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  Building2,
  CalendarClock,
  Check,
  CheckCircle2,
  ClipboardList,
  FileSpreadsheet,
  FileText,
  GitCompareArrows,
  Landmark,
  LineChart,
  Lock,
  Scale,
  ShieldCheck,
  Ship,
  Users,
  XCircle,
} from "lucide-react";
import { Fredoka } from "next/font/google";
import { useRef, useState } from "react";

const headingFont = Fredoka({
  subsets: ["latin"],
  weight: ["600", "700"],
});

/* ------------------------------ Content ------------------------------ */

const LIFECYCLE = [
  { icon: ClipboardList, label: "Orders" },
  { icon: Ship, label: "Shipments" },
  { icon: ShieldCheck, label: "Hedges" },
  { icon: Landmark, label: "Settlements" },
  { icon: LineChart, label: "MTM" },
  { icon: FileText, label: "Reports" },
];

const BENEFITS = [
  {
    icon: LineChart,
    title: "Hedge % at a glance",
    desc: "Export, import and net exposure, always live.",
  },
  {
    icon: Scale,
    title: "Policy check built in",
    desc: "Current vs prescribed hedging. Gaps show up early.",
  },
  {
    icon: CalendarClock,
    title: "No missed maturities",
    desc: "See everything due in the next 15 days.",
  },
  {
    icon: FileSpreadsheet,
    title: "Works with Excel",
    desc: "Bulk upload with error checks. Export in one click.",
  },
  {
    icon: GitCompareArrows,
    title: "Approve with confidence",
    desc: "Compare old and new values before approving.",
  },
  {
    icon: Lock,
    title: "Right access for everyone",
    desc: "Super Admin, Admin and User roles, per module.",
  },
];

const AUDIENCE = [
  { icon: Building2, label: "Treasury & finance teams" },
  { icon: Ship, label: "Exporters & importers" },
  { icon: Users, label: "FX advisors & admins" },
];

const SHEET_FILES = [
  {
    name: "exposure_final_v3.xlsx",
    x: "0%", y: "0%", r: -2,
    rows: [["USD", "84.10", "1.2M"], ["EUR", "91.40", "#REF!"], ["GBP", "106.2", "0.4M"]],
  },
  {
    name: "bank_margin (2).xlsx",
    x: "52%", y: "4%", r: 2,
    rows: [["HDFC", "12%", "₹40L"], ["ICICI", "#N/A", "₹25L"], ["SBI", "10%", "₹18L"]],
  },
  {
    name: "forwards_OLD.xlsx",
    x: "3%", y: "56%", r: 2,
    rows: [["USD", "Jan", "old"], ["USD", "Feb", "old"], ["EUR", "Mar", "old"]],
  },
  {
    name: "MTM_march_FINAL.xlsx",
    x: "51%", y: "58%", r: -2,
    rows: [["MTM", "+3.9L", "old"], ["MTM", "+4.2L", "old"], ["MTM", "#VALUE!", "—"]],
  },
];

const WARNINGS = [
  { text: "Which file is latest?", x: "4%", y: "41%" },
  { text: "Who changed this?", x: "54%", y: "43%" },
];

const COLS = ["A", "B", "C", "D", "E", "F", "G", "H"];

const PROBLEMS = [
  "Data is spread across many files",
  "Rates and balances typed by hand",
  "No alert when hedging falls short",
  "Can't tell who changed what",
];

const SOLUTIONS = [
  "One place for every business unit",
  "Rates, P&L and MTM worked out for you",
  "Live alert when you're below policy",
  "Every change approved and recorded",
];

const MATURITIES = [
  { label: "USD forward", due: "in 3 days", amt: "$250K" },
  { label: "EUR forward", due: "in 8 days", amt: "€120K" },
  { label: "PCFC repayment", due: "in 12 days", amt: "$80K" },
];

/* --------------------------- Visual: Sheets --------------------------- */

function SheetsView({ reduceMotion }: { reduceMotion: boolean | null }) {
  const boundsRef = useRef<HTMLDivElement>(null);

  return (
    <div className="absolute inset-0 bg-white">
      {/* grid */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, #eef2f6 1px, transparent 1px), linear-gradient(to bottom, #eef2f6 1px, transparent 1px)",
          backgroundSize: "44px 28px",
        }}
      />

      {/* column letters */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 flex h-5 border-b border-slate-200 bg-slate-100 pl-5 text-[10px] font-medium text-slate-400"
      >
        {COLS.map((c) => (
          <span key={c} className="flex-1 border-l border-slate-200 text-center leading-5">
            {c}
          </span>
        ))}
      </div>

      {/* row numbers */}
      <div
        aria-hidden
        className="absolute bottom-9 left-0 top-5 flex w-5 flex-col justify-around border-r border-slate-200 bg-slate-100 text-[10px] text-slate-400"
      >
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
          <span key={n} className="text-center">
            {n}
          </span>
        ))}
      </div>

      {/* draggable files */}
      <div ref={boundsRef} className="absolute bottom-10 left-7 right-2 top-7">
        {SHEET_FILES.map((f, i) => (
          <motion.div
            key={f.name}
            drag
            dragConstraints={boundsRef}
            dragElastic={0.12}
            dragMomentum={false}
            whileDrag={{ scale: 1.04, rotate: 0, zIndex: 20 }}
            initial={reduceMotion ? false : { opacity: 0, y: -16, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: f.r }}
            transition={{ delay: i * 0.06, type: "spring", stiffness: 170, damping: 16 }}
            className="absolute z-10 w-[47%] cursor-grab overflow-hidden rounded-lg border border-slate-200 bg-white shadow-md active:cursor-grabbing"
            style={{ left: f.x, top: f.y }}
          >
            <div className="flex items-center gap-1.5 border-b border-emerald-100 bg-emerald-50 px-2 py-1.5">
              <FileSpreadsheet className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
              <span className="truncate text-[11px] font-semibold text-emerald-900">
                {f.name}
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {f.rows.map((row, ri) => (
                <div key={ri} className="grid grid-cols-3 divide-x divide-slate-100">
                  {row.map((cell, ci) => {
                    const isErr = cell.startsWith("#");
                    const isOld = cell === "old";
                    return (
                      <span
                        key={ci}
                        className={`truncate px-2 py-1 text-[10px] sm:text-[11px] ${
                          isErr
                            ? "bg-rose-50 font-bold text-rose-600"
                            : isOld
                              ? "bg-amber-50 font-medium text-amber-600"
                              : "text-slate-600"
                        }`}
                      >
                        {cell}
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>
          </motion.div>
        ))}

        {WARNINGS.map((w, i) => (
          <motion.div
            key={w.text}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
            animate={
              reduceMotion
                ? { opacity: 1, scale: 1 }
                : { opacity: 1, scale: 1, y: [0, -3, 0] }
            }
            transition={{
              opacity: { delay: 0.4 + i * 0.12 },
              scale: { delay: 0.4 + i * 0.12, type: "spring" },
              y: { repeat: Infinity, duration: 3, delay: i * 0.6, ease: "easeInOut" },
            }}
            className="pointer-events-none absolute z-30 flex items-center gap-1 whitespace-nowrap rounded-full bg-rose-500 px-2.5 py-1 text-[10px] font-semibold text-white shadow-lg ring-2 ring-white sm:text-[11px]"
            style={{ left: w.x, top: w.y }}
          >
            <AlertTriangle className="h-3 w-3" />
            {w.text}
          </motion.div>
        ))}
      </div>

      {/* status strip */}
      <div className="absolute inset-x-0 bottom-0 z-40 flex h-9 items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-3 text-[10px] text-slate-500 sm:text-[11px]">
        <div className="flex items-center gap-3 whitespace-nowrap">
          <span>4 files</span>
          <span className="text-rose-600">2 named &ldquo;final&rdquo; or &ldquo;old&rdquo;</span>
          <span className="text-rose-600">0 audit trail</span>
        </div>
        <span className="hidden shrink-0 sm:inline">Try dragging the files</span>
      </div>
    </div>
  );
}

/* -------------------------- Visual: Platform -------------------------- */

function PlatformView({ reduceMotion }: { reduceMotion: boolean | null }) {
  const [decision, setDecision] = useState<"pending" | "approved" | "rejected">("pending");

  const R = 40;
  const C = 2 * Math.PI * R;
  const protectedPct = 72;

  const card = "rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/10";

  return (
    <div className="grid h-full grid-cols-1 gap-3 p-3 sm:grid-cols-5 sm:p-4">
      {/* 1. How much is protected */}
      <div className={`${card} sm:col-span-3`}>
        <p className="text-xs font-semibold text-sky-200">How much is protected</p>
        <div className="mt-3 flex items-center gap-4">
          <div className="relative h-24 w-24 shrink-0">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
              <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="10" />
              <motion.circle
                cx="50"
                cy="50"
                r={R}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={C}
                initial={{ strokeDashoffset: reduceMotion ? C * (1 - protectedPct / 100) : C }}
                whileInView={{ strokeDashoffset: C * (1 - protectedPct / 100) }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
              {/* target marker at 70% */}
              <circle
                cx="50"
                cy="50"
                r={R}
                fill="none"
                stroke="#fff"
                strokeWidth="14"
                strokeDasharray={`1.5 ${C}`}
                strokeDashoffset={-C * 0.7}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={`${headingFont.className} text-2xl font-bold text-white`}>
                {protectedPct}%
              </span>
            </div>
          </div>

          <div className="min-w-0 space-y-2">
            <p className="text-sm leading-snug text-white">
              of your currency risk is covered by hedges
            </p>
            <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-300">
              <Check className="h-3.5 w-3.5 shrink-0" />
              Target is 70%. You&apos;re on track.
            </p>
            <p className="text-xs text-blue-100/70">
              Gain on open contracts: <span className="font-semibold text-white">+₹4.2L</span>
            </p>
          </div>
        </div>
      </div>

      {/* 2. Approval */}
      <div className={`${card} flex flex-col sm:col-span-2`}>
        <p className="text-xs font-semibold text-sky-200">Waiting for your approval</p>
        <p className="mt-3 text-sm text-white">Rate change on USD forward</p>

        <div className="mt-2 flex items-center gap-2 text-xs">
          <span className="rounded-md bg-rose-400/20 px-2 py-1 text-rose-200 line-through">84.10</span>
          <span className="text-blue-100/60">→</span>
          <span className="rounded-md bg-emerald-400/20 px-2 py-1 font-semibold text-emerald-200">84.35</span>
        </div>

        <div className="mt-auto pt-3">
          {decision === "pending" ? (
            <div className="flex gap-2">
              <button
                onClick={() => setDecision("approved")}
                className="flex-1 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Approve
              </button>
              <button
                onClick={() => setDecision("rejected")}
                className="flex-1 rounded-lg border border-white/25 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Reject
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-2 text-xs">
              <span
                className={`flex items-center gap-1.5 font-semibold ${
                  decision === "approved" ? "text-emerald-300" : "text-rose-300"
                }`}
              >
                {decision === "approved" ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  <XCircle className="h-4 w-4" />
                )}
                {decision === "approved" ? "Approved and logged" : "Rejected and logged"}
              </span>
              <button
                onClick={() => setDecision("pending")}
                className="text-blue-100/70 underline underline-offset-2 hover:text-white"
              >
                Reset
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 3. Money due soon */}
      <div className={`${card} sm:col-span-5`}>
        <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-sky-200">
          <CalendarClock className="h-4 w-4" />
          Money due in the next 15 days
        </p>
        <ul className="grid gap-1.5 sm:grid-cols-3">
          {MATURITIES.map((m) => (
            <li
              key={m.label}
              className="flex items-center justify-between rounded-lg bg-white/[0.06] px-3 py-2 text-xs"
            >
              <span className="text-white">
                {m.label}
                <span className="block text-[10px] text-blue-100/60">{m.due}</span>
              </span>
              <span className="font-semibold text-sky-200">{m.amt}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ------------------------------ Component ------------------------------ */

export default function FxAboutSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="border-b border-slate-200/80 bg-slate-50/70 px-4 py-14 sm:px-8 sm:py-20 lg:px-12"
    >
      <div className="w-full lg:px-12">
        {/* ---------- Header ---------- */}
     <div className="grid grid-cols-1 justify-items-center gap-5 text-center">
  <div className="w-full">
    <p className="text-sm font-semibold text-blue-700">
      About the platform
    </p>

    <h2
      className={`${headingFont.className} mt-3 font-bold leading-[1.1] tracking-[-0.02em] text-slate-900`}
      style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
    >
      All your FX risk.{" "}
      <span className="text-[var(--theme-primary)]">
        One clear view.
      </span>
    </h2>

    <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
      Trade in more than one currency? This replaces the pile of Excel files
      with one place to see what's hedged, what's due and what changed.
    </p>
  </div>
</div>

        {/* ---------- Side-by-side comparison ---------- */}
        <div className="relative mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* VS badge */}
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 z-30 hidden h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-xs font-bold text-slate-500 shadow-md lg:flex"
          >
            VS
          </div>

          {/* Without */}
          <div className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
            <div className="flex items-center justify-between gap-3 px-5 pb-4 pt-5">
              <div>
                <h3 className={`${headingFont.className} text-lg font-bold text-slate-900 sm:text-xl`}>
                  With spreadsheets
                </h3>
                <p className="mt-0.5 text-sm text-slate-500">How most teams do it today</p>
              </div>
              <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-600">
                Messy
              </span>
            </div>

            <div className="relative mx-3 min-h-[340px] flex-1 overflow-hidden rounded-2xl border border-slate-200">
              <SheetsView reduceMotion={reduceMotion} />
            </div>

            <ul className="grid gap-2.5 p-5 sm:grid-cols-2">
              {PROBLEMS.map((t) => (
                <li key={t} className="flex items-start gap-2 text-sm text-slate-700">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* With */}
          <div className="flex flex-col overflow-hidden rounded-3xl border border-blue-200 bg-white shadow-xs">
            <div className="flex items-center justify-between gap-3 px-4 pb-2 pt-3">
              <div>
                <h3 className={`${headingFont.className} text-lg font-bold text-slate-900 sm:text-xl`}>
                  With FX Platform
                </h3>
                <p className="mt-0.5 text-sm text-slate-500">Everything in one workspace</p>
              </div>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                Clear
              </span>
            </div>

            <div className="mx-3 min-h-[340px] flex-1 overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-[#020617] via-[#0a1a3f] to-[#153b80]">
              <PlatformView reduceMotion={reduceMotion} />
            </div>

            <ul className="grid gap-2.5 p-5 sm:grid-cols-2">
              {SOLUTIONS.map((t) => (
                <li key={t} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-3 text-center text-xs text-slate-500">Sample data for illustration</p>

        {/* ---------- Lifecycle strip ---------- */}
        <div className="mt-14 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <h3 className={`${headingFont.className} text-lg font-bold text-slate-900 sm:text-xl`}>
            Follows every deal from order to report
          </h3>

          <ol className="relative mt-6 flex items-start justify-between gap-2 overflow-x-auto pb-2">
            {/* connecting line */}
            <div
              aria-hidden
              className="absolute left-8 right-8 top-6 hidden h-px bg-gradient-to-r from-blue-200 via-blue-400 to-blue-200 sm:block"
            />
            {LIFECYCLE.map((step) => (
              <li
                key={step.label}
                className="relative z-10 flex min-w-[76px] flex-1 flex-col items-center gap-2 text-center"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-blue-600 transition-colors hover:bg-blue-600 hover:text-white">
                  <step.icon className="h-5 w-5" />
                </span>
                <span className="text-xs font-semibold text-slate-700 sm:text-sm">
                  {step.label}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* ---------- Benefits (ruled grid) ---------- */}
        <div className="mt-10">
          <h3 className={`${headingFont.className} mb-5 text-lg font-bold text-slate-900 sm:text-xl`}>
            What you get
          </h3>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((b) => (
              <div
                key={b.title}
                className="group flex items-start gap-4 bg-white p-5 transition-colors hover:bg-blue-50/60 sm:p-6"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  <b.icon className="h-5 w-5" />
                </span>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 sm:text-base">{b.title}</h4>
                  <p className="mt-1 text-sm leading-snug text-slate-600">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ---------- Audience ---------- */}
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <span className="text-sm font-semibold text-slate-700">Built for</span>
          {AUDIENCE.map((a) => (
            <span
              key={a.label}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700"
            >
              <a.icon className="h-4 w-4 text-blue-600" />
              {a.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}