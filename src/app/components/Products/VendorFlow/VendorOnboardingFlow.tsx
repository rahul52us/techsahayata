"use client";

import {
  VENDOR_ONBOARDING_STAGES,
  VENDOR_ONBOARDING_STATUSES,
  type VendorOnboardingStatus,
} from "@/app/platforms/productsData";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  GitBranch,
  Landmark,
  MailCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import SectionHeading from "../../common/SectionHeading";

const STAGE_ICONS = [
  MailCheck,
  Building2,
  FileCheck2,
  Landmark,
  ClipboardCheck,
  Sparkles,
];

const STATUS_STYLES: Record<VendorOnboardingStatus["tone"], string> = {
  slate: "border-slate-200 bg-slate-100 text-slate-700",
  sky: "border-sky-200 bg-sky-50 text-sky-700",
  amber: "border-amber-200 bg-amber-50 text-amber-800",
  orange: "border-orange-200 bg-orange-50 text-orange-800",
  emerald: "border-emerald-200 bg-emerald-50 text-emerald-700",
  rose: "border-rose-200 bg-rose-50 text-rose-700",
  stone: "border-stone-300 bg-stone-100 text-stone-700",
};

export default function VendorOnboardingFlow() {
  const [activeStep, setActiveStep] = useState(0);
  const reduceMotion = useReducedMotion();

  const currentStage = VENDOR_ONBOARDING_STAGES[activeStep];
  const ActiveIcon = STAGE_ICONS[activeStep % STAGE_ICONS.length];

  return (
    <section
      id="onboarding-flow"
      className="relative w-full scroll-mt-20 overflow-hidden bg-gradient-to-b from-[#fffdfa] via-[#f8fbff] to-[#fffdfa] px-3.5 py-10 sm:px-5 sm:py-14 md:px-6 lg:px-8 lg:py-16 xl:px-10"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1280px]">
        <div className="mx-auto mb-8 max-w-3xl sm:mb-10">
          <SectionHeading
            size="compact"
            eyebrow="Vendor Onboarding Flow"
            title="Six Guided Steps from"
            highlight="Invite to Active Vendor."
            description="A guided self-service and internal-review onboarding journey that turns prospective suppliers into compliant, transaction-ready vendors."
          />
        </div>

        {/* Interactive 6-Step Selector */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {VENDOR_ONBOARDING_STAGES.map((stage, idx) => {
            const Icon = STAGE_ICONS[idx % STAGE_ICONS.length];
            const isActive = idx === activeStep;

            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStep(idx)}
                aria-pressed={isActive}
                className={`group relative flex flex-col items-start gap-2 rounded-2xl border p-3.5 text-left transition-all duration-200 ${
                  isActive
                    ? "border-blue-500 bg-gradient-to-br from-[#081738] to-[#112a63] text-white shadow-[0_14px_30px_-14px_rgba(30,64,175,0.65)]"
                    : "border-slate-200/90 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/40"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-xl ${
                      isActive
                        ? "bg-sky-400/20 text-sky-300"
                        : "bg-blue-50 text-blue-600"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span
                    className={`font-mono text-[11px] font-bold ${
                      isActive ? "text-sky-300" : "text-slate-400"
                    }`}
                  >
                    {stage.step}
                  </span>
                </div>
                <span className="text-xs font-bold leading-snug">
                  {stage.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Card */}
        <div className="mt-5 overflow-hidden rounded-3xl border border-sky-300/35 bg-gradient-to-br from-[#081738] via-[#0b1f4b] to-[#112a63] p-5 text-white shadow-[0_24px_60px_-20px_rgba(30,64,175,0.45)] sm:p-7 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStage.id}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12"
            >
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/30 bg-sky-400/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-200">
                    <ActiveIcon className="h-3.5 w-3.5" />
                    Step {currentStage.step}
                  </span>
                  <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold text-emerald-200">
                    Status: {currentStage.resultingStatus}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {currentStage.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-blue-100/85">
                  {currentStage.summary}
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-md sm:p-5">
                  <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-sky-300">
                    What Happens at This Stage
                  </p>
                  <ul className="space-y-2.5">
                    {currentStage.items.map((item) => (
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

        {/* 7 Onboarding Statuses */}
        <div className="mt-8 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6">
          <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Lifecycle Tracking
              </p>
              <h3 className="mt-0.5 text-base font-bold text-slate-900 sm:text-lg">
                Clear Onboarding Statuses at Every Step
              </h3>
            </div>
            <Link
              href="/platforms/workflow-approval-management"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 sm:text-sm"
            >
              <GitBranch className="h-4 w-4" />
              <span>See Workflow &amp; Approval Engine</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {VENDOR_ONBOARDING_STATUSES.map((st) => (
              <div
                key={st.label}
                className="flex flex-col justify-between gap-1.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5"
              >
                <span
                  className={`inline-flex w-fit items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${STATUS_STYLES[st.tone]}`}
                >
                  {st.label}
                </span>
                <p className="text-xs leading-snug text-slate-600">
                  {st.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
