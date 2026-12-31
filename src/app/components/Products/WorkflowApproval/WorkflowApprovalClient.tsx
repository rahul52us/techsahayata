"use client";

import { WORKFLOW_APPROVAL_DATA } from "@/app/platforms/productsData";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BellRing,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileCheck2,
  GitBranch,
  History,
  Layers,
  Lock,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
  XCircle,
} from "lucide-react";
import { Fredoka } from "next/font/google";
import Link from "next/link";
import { useEffect, useState } from "react";
import HeroBg from "../../Homepage/HeroBg";
import ProductFaqSection from "../../common/ProductFaqSection";
import SectionHeading from "../../common/SectionHeading";
import WorkflowAboutSection from "./WorkflowAboutSection";

const heroFont = Fredoka({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const SUB_NAV = [
  { id: "overview", label: "Overview" },
  { id: "about", label: "About" },
  { id: "pipeline", label: "Pipeline" },
  { id: "capabilities", label: "Capabilities" },
  { id: "actions", label: "Actions & SLAs" },
  { id: "faq", label: "FAQ" },
];

const CAPABILITY_ICONS = [
  GitBranch,
  Layers,
  UserCheck,
  BellRing,
  RefreshCw,
  History,
];

const ACTION_ICONS = [CheckCircle2, AlertTriangle, XCircle, Users];

export default function WorkflowApprovalClient() {
  const reduceMotion = useReducedMotion();
  const [activeNav, setActiveNav] = useState("overview");
  const [flowMode, setFlowMode] = useState<"sequential" | "parallel">(
    "parallel"
  );
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [activeActionIdx, setActiveActionIdx] = useState(0);

  const { pipelineStages, capabilities, approverActions, faqs } =
    WORKFLOW_APPROVAL_DATA;

  const currentStage = pipelineStages[activeStageIdx] || pipelineStages[0];
  const currentAction = approverActions[activeActionIdx] || approverActions[0];

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SUB_NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveNav(id);
          });
        },
        { rootMargin: "-25% 0px -60% 0px", threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollTo = (id: string) => {
    setActiveNav(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="w-full overflow-x-clip overscroll-x-none bg-white text-slate-900">
      {/* ==================== HERO SECTION ==================== */}
      <section
        id="overview"
        className="relative w-full scroll-mt-16 overflow-hidden text-white"
        style={{ backgroundColor: "var(--theme-header-background-start)" }}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[180%]">
          <HeroBg />
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[1] opacity-[0.15]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(186,230,253,0.55) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            maskImage:
              "radial-gradient(ellipse 80% 80% at 65% 40%, black 0%, transparent 78%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 80% at 65% 40%, black 0%, transparent 78%)",
          }}
        />

        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-20 bg-gradient-to-b from-transparent to-white sm:h-24"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-3.5 pb-14 pt-20 sm:px-5 sm:pb-16 sm:pt-24 md:px-6 lg:px-8 lg:pb-20 xl:px-10">
          {/* Breadcrumb */}
          <div className="mb-4 flex items-center gap-1.5 text-xs font-medium text-blue-200/75">
            <Link href="/platforms" className="transition-colors hover:text-white">
              Products
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-blue-300/60" />
            <span className="font-semibold text-sky-300">
              Workflow &amp; Approval Management
            </span>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="mb-3.5 inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-white/[0.06] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-sky-200 backdrop-blur-md sm:text-[11px]"
              >
                <GitBranch className="h-3.5 w-3.5 text-sky-300" />
                <span>Workflow Creation &amp; Dynamic Approvals</span>
              </motion.div>

              <motion.h1
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className={`${heroFont.className} leading-[1.08] tracking-[-0.025em] text-white`}
                style={{ fontSize: "clamp(1.65rem, 2.7vw, 2.7rem)" }}
              >
                Configurable Workflows.{" "}
                <span
                  className="inline-block"
                  style={{
                    background:
                      "linear-gradient(90deg, var(--theme-literal-fff7d6) 0%, var(--theme-warning) 50%, var(--theme-secondary) 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Dynamic Multi-Stage Approvals.
                </span>
              </motion.h1>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14 }}
                className="mt-3.5 max-w-xl text-sm font-medium leading-relaxed text-blue-100/85 sm:text-[15px]"
              >
                A configurable, rule-based approval engine that routes vendor
                applications, profile updates, and high-risk changes through the
                right internal stakeholders with SLAs, escalations, and full
                auditability.
              </motion.p>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.2 }}
                className="mt-6 flex flex-wrap items-center gap-3"
              >
                <Link
                  href="/demo"
                  className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--theme-primary)] via-blue-500 to-[var(--theme-secondary)] px-6 py-2.5 text-sm font-bold text-white shadow-[0_14px_35px_rgba(37,99,235,0.42)] transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Request a Demo</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <button
                  type="button"
                  onClick={() => scrollTo("pipeline")}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-5 py-2.5 text-sm font-bold text-white backdrop-blur-md transition-all hover:border-white/40 hover:bg-white/[0.14]"
                >
                  <Layers className="h-4 w-4 text-sky-300" />
                  <span>Explore Approval Pipeline</span>
                </button>
              </motion.div>
            </div>

            {/* Right: Live Routing Rule Preview */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="lg:col-span-6"
            >
              <div className="rounded-2xl border border-white/15 bg-slate-950/90 p-5 shadow-[0_24px_65px_rgba(2,6,23,0.55)] backdrop-blur-xl sm:p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-sky-400 text-white">
                      <GitBranch className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-white">
                        Dynamic Rule Engine
                      </p>
                      <p className="text-[10px] text-sky-300">
                        Conditional Routing + Parallel Sign-Off
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    Active Rule
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="rounded-xl border border-amber-400/25 bg-amber-400/10 px-3.5 py-2.5 text-xs">
                    <span className="font-bold text-amber-300">CONDITION:</span>{" "}
                    <span className="text-amber-50">
                      Expected Spend &gt; $50k OR High-Risk Category
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {pipelineStages.map((st, idx) => (
                      <div
                        key={st.stage}
                        className="rounded-xl border border-white/10 bg-white/[0.04] p-3"
                      >
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="font-bold uppercase tracking-wider text-sky-300">
                            {st.stage}
                          </span>
                          <span className="rounded-full bg-white/10 px-2 py-0.5 font-semibold text-blue-100">
                            {st.sla}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs font-bold text-white">
                          {st.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-400">
                          {idx === 1 || idx === 2
                            ? "Runs in parallel when enabled"
                            : st.mode}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================== STICKY SUB-NAV ==================== */}
      <div className="sticky top-0 z-[90] w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-3 px-3.5 py-2 sm:px-5 md:px-6 lg:px-8 xl:px-10">
          <div className="flex shrink-0 items-center gap-2.5">
            <Link
              href="/platforms"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-600"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">All Platforms</span>
              <span className="sm:hidden">Platforms</span>
            </Link>
            <span className="hidden text-xs font-extrabold text-slate-900 md:inline">
              Workflow &amp; Approvals
            </span>
          </div>

          <nav className="flex items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {SUB_NAV.map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                    active
                      ? "bg-blue-600 text-white shadow-xs"
                      : "text-slate-600 hover:bg-amber-50 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <Link
            href="/platforms/vendorflow"
            className="hidden shrink-0 items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700 transition-colors hover:bg-blue-100 lg:inline-flex"
          >
            <span>VendorFlow Onboarding</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* ==================== ABOUT SECTION ==================== */}
      <WorkflowAboutSection />

      {/* ==================== MULTI-STAGE APPROVAL PIPELINE ==================== */}
      <section
        id="pipeline"
        className="relative w-full scroll-mt-20 overflow-hidden bg-gradient-to-b from-[#fffdfa] via-[#f5f8ff] to-[#fffdfa] px-3.5 py-12 sm:px-6 lg:px-10 lg:py-16"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="mx-auto mb-8 max-w-3xl">
            <SectionHeading
              size="compact"
              eyebrow="Multi-Stage Approval Pipeline"
              title="Structured Governance Across"
              highlight="Every Approval Stage."
              description="Configure sequential or parallel approval stages with clear ownership, SLA timers, and conditional executive sign-off."
            />
          </div>

          {/* Sequential vs Parallel Mode Toggle */}
          <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-bold text-slate-500">
              Execution Mode:
            </span>
            <div className="inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-xs">
              <button
                type="button"
                onClick={() => setFlowMode("parallel")}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                  flowMode === "parallel"
                    ? "bg-blue-600 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Parallel (Legal + Finance)
              </button>
              <button
                type="button"
                onClick={() => setFlowMode("sequential")}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                  flowMode === "sequential"
                    ? "bg-blue-600 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Strict Sequential
              </button>
            </div>
          </div>

          {/* 4 Stage Selector Cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {pipelineStages.map((stage, idx) => {
              const isActive = idx === activeStageIdx;
              const isParallelStage =
                flowMode === "parallel" && (idx === 1 || idx === 2);

              return (
                <button
                  key={stage.stage}
                  type="button"
                  onClick={() => setActiveStageIdx(idx)}
                  aria-pressed={isActive}
                  className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 ${
                    isActive
                      ? "border-blue-500 bg-gradient-to-br from-[#081738] to-[#112a63] text-white shadow-[0_16px_35px_-14px_rgba(30,64,175,0.6)]"
                      : "border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/40"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-bold uppercase tracking-wider ${
                          isActive ? "text-sky-300" : "text-blue-600"
                        }`}
                      >
                        {stage.stage}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          isActive
                            ? "bg-emerald-400/20 text-emerald-200"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {isParallelStage ? "Parallel" : stage.mode}
                      </span>
                    </div>

                    <h3 className="mt-2 text-sm font-bold leading-snug">
                      {stage.title}
                    </h3>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-current/10 pt-2.5 text-[11px]">
                    <span className={isActive ? "text-blue-200" : "text-slate-500"}>
                      {stage.owner}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        isActive ? "text-amber-300" : "text-slate-600"
                      }`}
                    >
                      <Clock className="h-3 w-3" />
                      {stage.sla}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Details */}
          <div className="mt-5 rounded-3xl border border-sky-300/35 bg-gradient-to-br from-[#081738] via-[#0b1f4b] to-[#112a63] p-5 text-white shadow-[0_24px_60px_-20px_rgba(30,64,175,0.45)] sm:p-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage.stage}
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12"
              >
                <div className="lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-sky-300/30 bg-sky-400/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-200">
                      {currentStage.stage} · {currentStage.owner}
                    </span>
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold text-emerald-200">
                      {currentStage.sla}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                    {currentStage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-blue-100/85">
                    {currentStage.description}
                  </p>
                </div>

                <div className="lg:col-span-6">
                  <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-4 sm:p-5">
                    <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-sky-300">
                      Stage Verification Checklist
                    </p>
                    <ul className="space-y-2.5">
                      {currentStage.checks.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                          <span className="text-xs leading-relaxed text-blue-50 sm:text-[13px]">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ==================== 6 KEY WORKFLOW CAPABILITIES ==================== */}
      <section
        id="capabilities"
        className="relative w-full scroll-mt-20 bg-[#fffdfa] px-3.5 py-12 sm:px-6 lg:px-10 lg:py-16"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="mx-auto mb-8 max-w-3xl">
            <SectionHeading
              size="compact"
              eyebrow="Key Workflow Capabilities"
              title="Built for Complex"
              highlight="Approval Policies."
              description="Everything operations, legal, and finance teams need to automate multi-level approvals without losing control."
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((cap, idx) => {
              const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
              return (
                <div
                  key={cap.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full border border-blue-100 bg-blue-50/70 px-2.5 py-0.5 text-[10px] font-bold text-blue-700">
                        {cap.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-slate-900">
                      {cap.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                      {cap.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== APPROVER ACTIONS, SLAs & CHANGE MANAGEMENT ==================== */}
      <section
        id="actions"
        className="relative w-full scroll-mt-20 bg-gradient-to-b from-[#081738] via-[#0b1f4b] to-[#081738] px-3.5 py-12 text-white sm:px-6 lg:px-10 lg:py-16"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="mx-auto mb-8 max-w-3xl">
            <SectionHeading
              size="compact"
              theme="dark"
              eyebrow="Approver Controls & Governance"
              title="Clear Actions, SLAs &"
              highlight="Change Protection."
              description="Empower reviewers to act decisively while enforcing SLA timers, post-onboarding re-approvals, and immutable audit logs."
            />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left: Interactive Approver Actions */}
            <div className="rounded-3xl border border-white/15 bg-white/[0.05] p-5 backdrop-blur-md sm:p-6 lg:col-span-7">
              <p className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                Actions Available to Approvers
              </p>
              <h3 className="mt-1 text-lg font-bold text-white">
                Click an action to preview workflow behavior
              </h3>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {approverActions.map((act, idx) => {
                  const Icon = ACTION_ICONS[idx % ACTION_ICONS.length];
                  const active = idx === activeActionIdx;
                  return (
                    <button
                      key={act.id}
                      type="button"
                      onClick={() => setActiveActionIdx(idx)}
                      className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition-all ${
                        active
                          ? "border-sky-300 bg-sky-400/20 text-white shadow-sm"
                          : "border-white/10 bg-white/[0.04] text-blue-100/80 hover:border-white/25"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{act.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-2xl border border-sky-300/25 bg-slate-950/50 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-white">
                    {currentAction.label}
                  </span>
                  <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-200">
                    {currentAction.badge}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-blue-100 sm:text-sm">
                  {currentAction.outcome}
                </p>
                <p className="mt-2 text-xs text-sky-200/80">
                  {currentAction.detail}
                </p>
              </div>
            </div>

            {/* Right: SLAs + Post-Onboarding Change Management + Audit */}
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-white/[0.05] p-5">
                <div className="flex items-center gap-2 text-amber-300">
                  <Clock className="h-4 w-4" />
                  <h4 className="text-sm font-bold text-white">
                    SLAs, Reminders &amp; Auto-Escalations
                  </h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-blue-100/80">
                  Configurable SLA timers per stage (24h / 48h) send automated
                  email and in-app reminders before breach and escalate overdue
                  reviews to backup approvers.
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-5">
                <div className="flex items-center gap-2 text-emerald-300">
                  <Lock className="h-4 w-4" />
                  <h4 className="text-sm font-bold text-white">
                    Post-Onboarding Change Management
                  </h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-blue-100/85">
                  Sensitive updates—bank account changes, tax ID updates, or
                  legal name changes—automatically trigger a re-approval
                  workflow before taking effect, preventing fraud.
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/[0.05] p-5">
                <div className="flex items-center gap-2 text-sky-300">
                  <FileCheck2 className="h-4 w-4" />
                  <h4 className="text-sm font-bold text-white">
                    Immutable Audit Trail &amp; Activity Log
                  </h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-blue-100/80">
                  Every view, comment, field edit, approval, rejection, and
                  document version is timestamped and preserved for compliance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FAQ & CTA ==================== */}
      <ProductFaqSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Workflow & Approval"
        highlight="Questions Answered."
        description="Common questions about conditional routing, parallel stages, SLAs, and post-onboarding change controls."
        faqs={faqs}
        quickHighlights={[
          {
            question: "Can Legal & Finance review in parallel?",
            answer:
              "Yes! Run stages in parallel or enforce strict sequential sign-off.",
          },
          {
            question: "What if an approver misses an SLA?",
            answer:
              "Automated reminders fire early and overdue tasks auto-escalate.",
          },
        ]}
        floatingBits={[
          { text: "SLA", x: "7%", y: "16%", delay: 0 },
          { text: "04", x: "90%", y: "20%", delay: 1.1 },
          { text: "IF/ELSE", x: "91%", y: "70%", delay: 0.6 },
          { text: "✦", x: "5%", y: "78%", delay: 1.6 },
        ]}
      />

      <section className="relative w-full bg-white px-3.5 pb-14 pt-2 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1280px]">
          {/* Bottom CTA */}
          <div className="rounded-3xl border border-sky-300/40 bg-gradient-to-br from-[#081738] via-[#0b1f4b] to-[#112a63] p-7 text-center text-white shadow-[0_24px_60px_-20px_rgba(30,64,175,0.45)] sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold text-emerald-200">
              <ShieldCheck className="h-3.5 w-3.5" />
              Ready to Automate Approvals?
            </span>
            <h2
              className={`${heroFont.className} mt-3 font-bold text-white`}
              style={{ fontSize: "clamp(1.5rem, 2.8vw, 2.3rem)" }}
            >
              See Your Approval Workflows in Action
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-blue-100/85 sm:text-sm">
              Combine our dynamic Workflow &amp; Approval engine with VendorFlow
              for end-to-end vendor onboarding and governance.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/demo"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--theme-primary)] via-blue-500 to-[var(--theme-secondary)] px-6 py-2.5 text-sm font-bold text-white shadow-[0_12px_30px_rgba(37,99,235,0.4)] transition-all hover:-translate-y-0.5"
              >
                <span>Request a Demo</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/platforms/vendorflow"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.08] px-6 py-2.5 text-sm font-bold text-white transition-all hover:border-white/45 hover:bg-white/[0.15]"
              >
                <Sparkles className="h-4 w-4 text-sky-300" />
                <span>Explore VendorFlow Onboarding</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
