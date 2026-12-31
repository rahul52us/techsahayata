"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  BarChart3,
  Building2,
  Check,
  Clock,
  FileText,
  GitBranch,
  Layers,
  Loader2,
  PenLine,
  RotateCcw,
  Scale,
  SlidersHorizontal,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { Fredoka } from "next/font/google";
import { useState } from "react";

const headingFont = Fredoka({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const LEFT_POINTS = [
  {
    icon: SlidersHorizontal,
    title: "Set up your flow once",
    desc: "Choose approvers, rules and deadlines.",
    iconBg: "bg-blue-100/90 text-blue-600",
  },
  {
    icon: Zap,
    title: "Requests route automatically",
    desc: "Right person, right order, with reminders.",
    iconBg: "bg-sky-100 text-indigo-600",
  },
  {
    icon: BarChart3,
    title: "Track every decision",
    desc: "Live status and a complete audit trail.",
    iconBg: "bg-emerald-100 text-emerald-600",
  },
];

const FEATURE_STRIP = [
  {
    icon: GitBranch,
    label: "Rule-based routing",
    iconBg: "bg-blue-50 text-blue-600",
  },
  {
    icon: Layers,
    label: "Sequential & parallel",
    iconBg: "bg-sky-100/80 text-indigo-600",
  },
  {
    icon: Clock,
    label: "SLAs & escalations",
    iconBg: "bg-cyan-50 text-cyan-600",
  },
  {
    icon: Zap,
    label: "One-click actions",
    iconBg: "bg-rose-50 text-rose-500",
  },
  {
    icon: Users,
    label: "Delegation cover",
    iconBg: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: FileText,
    label: "Audit trail",
    iconBg: "bg-blue-100/70 text-blue-700",
  },
];

const BUILT_FOR = [
  { icon: Building2, label: "Operations & Procurement" },
  { icon: Scale, label: "Finance, Legal & Compliance" },
  { icon: Users, label: "Department Heads & Admins" },
];

export default function WorkflowAboutSection() {
  const reduceMotion = useReducedMotion();
  const [signedOff, setSignedOff] = useState(false);

  return (
    <section
      id="about"
      className="relative w-full scroll-mt-20 overflow-hidden border-b border-blue-100/80 py-12 sm:py-16 lg:py-20"
      style={{
        background:
          "linear-gradient(145deg, #f8fbff 0%, #f1f7ff 48%, #f4f9ff 100%)",
      }}
    >
      {/* Subtle decorative flowing shapes */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-[380px] w-[380px] rounded-full bg-sky-200/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-24 h-[340px] w-[340px] rounded-full bg-blue-200/25 blur-3xl"
      />
      <svg
        aria-hidden
        viewBox="0 0 1440 320"
        className="pointer-events-none absolute bottom-0 right-0 h-44 w-full opacity-40"
        preserveAspectRatio="none"
      >
        <path
          d="M0,260 C320,180 620,310 980,210 C1180,155 1330,180 1440,140 L1440,320 L0,320 Z"
          fill="rgba(191,219,254,0.45)"
        />
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-3.5 sm:px-5 md:px-6 lg:px-8 xl:px-10">
        {/* Top Split Layout */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            {/* Eyebrow pill */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/80 bg-blue-100/70 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-blue-700">
              <Sparkles className="h-3.5 w-3.5" />
              <span>About the Platform</span>
            </div>

            {/* Headline with gradient + curved underline */}
            <h2
              className={`${headingFont.className} mt-4 font-bold leading-[1.06] tracking-[-0.02em] text-[var(--theme-literal-17120d)]`}
              style={{ fontSize: "clamp(2rem, 3.8vw, 3.1rem)" }}
            >
              Approvals that
              <span className="relative mt-1 block w-fit bg-gradient-to-r from-[var(--theme-warning)] via-[var(--theme-primary)] to-[var(--theme-secondary-hover)] bg-clip-text text-transparent">
                move themselves
                <svg
                  aria-hidden
                  viewBox="0 0 280 14"
                  className="mt-0.5 h-3 w-full"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M3 10C65 3 175 2 277 8"
                    stroke="url(#wf-underline-grad)"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient
                      id="wf-underline-grad"
                      x1="0"
                      y1="0"
                      x2="280"
                      y2="0"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="var(--theme-warning)" />
                      <stop offset="0.55" stopColor="var(--theme-primary)" />
                      <stop offset="1" stopColor="var(--theme-secondary-hover)" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h2>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              Stop chasing approvals over email and chat. Every request follows
              your rules and leaves a clear record.
            </p>

            {/* 3 Simple Feature Rows */}
            <div className="mt-7 space-y-4">
              {LEFT_POINTS.map((item) => (
                <div key={item.title} className="flex items-center gap-3.5">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl shadow-2xs ${item.iconBg}`}
                  >
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-slate-900 sm:text-[15px]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 sm:text-[13px]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Floating Timeline Card */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-[0_24px_70px_rgba(37,99,235,0.10)]">
              {/* Top Window Chrome */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-3.5 sm:px-6">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-rose-400" />
                    <span className="h-3 w-3 rounded-full bg-sky-300" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-xs font-bold text-slate-900 sm:text-sm">
                    Purchase Request · PR-2041
                  </span>
                </div>

                {signedOff ? (
                  <button
                    type="button"
                    onClick={() => setSignedOff(false)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700 transition-colors hover:bg-emerald-100"
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>Completed</span>
                    <RotateCcw className="ml-0.5 h-3 w-3 opacity-70" />
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-bold text-blue-700">
                    {/* <Loader2 className="h-3.5 w-3.5 animate-spin" /> */}
                    <span>In progress</span>
                  </span>
                )}
              </div>

              {/* Timeline Steps */}
              <div className="relative px-4 py-4 sm:px-6 sm:py-5">
                {/* Continuous Vertical Connector Line */}
                <div
                  aria-hidden
                  className={`absolute bottom-11 left-[34px] top-10 w-[2px] transition-colors duration-300 sm:left-[42px] ${
                    signedOff
                      ? "bg-emerald-400"
                      : "bg-gradient-to-b from-emerald-400 via-emerald-400 to-blue-200"
                  }`}
                />

                <div className="divide-y divide-slate-100">
                  {/* Step 1: Request submitted */}
                  <div className="relative flex items-center justify-between gap-3 py-3.5 first:pt-1">
                    <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                      <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xs ring-4 ring-white">
                        <Check className="h-4 w-4 stroke-[3]" />
                      </span>
                      <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 sm:flex">
                        <FileText className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <h4 className="truncate text-sm font-bold text-slate-900">
                          Request submitted
                        </h4>
                        <p className="text-xs text-slate-500">
                          Priya Sharma · 10:02 AM
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                      <Check className="h-3 w-3 stroke-[3]" />
                      Done
                    </span>
                  </div>

                  {/* Step 2: Manager approval */}
                  <div className="relative flex items-center justify-between gap-3 py-3.5">
                    <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                      <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xs ring-4 ring-white">
                        <Check className="h-4 w-4 stroke-[3]" />
                      </span>
                      <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 sm:flex">
                        <Users className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <h4 className="truncate text-sm font-bold text-slate-900">
                          Manager approval
                        </h4>
                        <p className="text-xs text-slate-500">
                          Level 1 · SLA 4h
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                      <Check className="h-3 w-3 stroke-[3]" />
                      Done
                    </span>
                  </div>

                  {/* Step 3: Legal & Finance review (Parallel) */}
                  <div className="relative flex items-start justify-between gap-3 py-3.5">
                    <div className="flex min-w-0 items-start gap-3.5 sm:gap-4">
                      <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xs ring-4 ring-white">
                        <Check className="h-4 w-4 stroke-[3]" />
                      </span>
                      <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 sm:flex">
                        <Scale className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <h4 className="text-sm font-bold text-slate-900">
                          Legal &amp; Finance review
                        </h4>
                        <p className="text-xs text-slate-500">Parallel review</p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                            <Check className="h-3 w-3 stroke-[3]" />
                            Legal
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                            <Check className="h-3 w-3 stroke-[3]" />
                            Finance
                          </span>
                        </div>
                      </div>
                    </div>
                    <span className="mt-1 inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                      <Check className="h-3 w-3 stroke-[3]" />
                      Done
                    </span>
                  </div>

                  {/* Step 4: Final sign-off (Interactive) */}
                  <div className="relative flex items-center justify-between gap-3 py-3.5 last:pb-1">
                    <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                      {signedOff ? (
                        <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xs ring-4 ring-white">
                          <Check className="h-4 w-4 stroke-[3]" />
                        </span>
                      ) : (
                        <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 shadow-sm ring-4 ring-blue-100">
                          <span className="h-3.5 w-3.5 rounded-full border-[3px] border-white bg-blue-600" />
                        </span>
                      )}
                      <span
                        className={`hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:flex ${
                          signedOff
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-slate-100 text-slate-800"
                        }`}
                      >
                        <PenLine className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <h4 className="truncate text-sm font-bold text-slate-900">
                          Final sign-off
                        </h4>
                        <p className="text-xs text-slate-500">
                          {signedOff
                            ? "Approved & saved to audit trail"
                            : "Saved to audit trail"}
                        </p>
                      </div>
                    </div>

                    {signedOff ? (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                        <Check className="h-3 w-3 stroke-[3]" />
                        Done
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSignedOff(true)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-bold text-blue-700 transition-all hover:bg-blue-600 hover:text-white"
                      >
                        <Check className="h-3 w-3 stroke-[2.5]" />
                        Now
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Horizontal Feature Strip */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mt-9 rounded-2xl border border-slate-200/80 bg-white/95 p-3 shadow-[0_10px_35px_rgba(15,23,42,0.05)] sm:p-2"
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6 lg:gap-0 lg:divide-x lg:divide-slate-100">
            {FEATURE_STRIP.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-start gap-2.5 rounded-xl px-2.5 py-2.5 transition-colors hover:bg-slate-50/80 lg:justify-center"
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${item.iconBg}`}
                >
                  <item.icon className="h-4 w-4" />
                </span>
                <span className="text-xs font-bold leading-tight text-slate-800">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
