"use client";

import { VENDORFLOW_FEATURE_TABS } from "@/app/platforms/productsData";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Building2,
  Check,
  GitBranch,
  Inbox,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Webhook,
} from "lucide-react";
import { Fredoka } from "next/font/google";
import { useState } from "react";
import SectionHeading from "../../common/SectionHeading";
import { VendorFlowFeatureVisual } from "./VendorFlowFeatureVisuals";

const heroFont = Fredoka({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const tabIconMap: Record<string, typeof GitBranch> = {
  "workflow-builder": GitBranch,
  "vendor-onboarding": UserCheck,
  "email-ocr": Inbox,
  "multi-level-approvals": ShieldCheck,
  "webhooks-automation": Webhook,
  "multi-tenancy": Building2,
};

export default function VendorFlowPlatformTabs() {
  const [activeId, setActiveId] = useState(VENDORFLOW_FEATURE_TABS[0].id);
  const reduceMotion = useReducedMotion();

  const activeTab =
    VENDORFLOW_FEATURE_TABS.find((t) => t.id === activeId) ||
    VENDORFLOW_FEATURE_TABS[0];

  return (
    <section
      id="platform-overview"
      className="relative w-full scroll-mt-20 overflow-hidden bg-[#fffdfa] px-3.5 py-10 sm:px-5 sm:py-14 md:px-6 lg:px-8 lg:py-16 xl:px-10"
    >
      {/* Playful background decorations */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-28 top-16 h-64 w-64 rounded-full border-[36px] border-amber-100/55" />
        <div className="absolute -right-24 bottom-12 h-72 w-72 rounded-[80px] border-[32px] border-sky-100/60" />
        <div className="absolute left-[6%] top-[22%] hidden h-28 w-28 opacity-40 md:block [background-image:radial-gradient(#f59e0b_1.5px,transparent_1.5px)] [background-size:13px_13px]" />
        <div className="absolute right-[6%] top-[16%] hidden h-24 w-24 opacity-35 md:block [background-image:radial-gradient(#3b82f6_1.5px,transparent_1.5px)] [background-size:13px_13px]" />
      </div>

      {/* Centered Header */}
      <div className="relative z-10 mx-auto mb-7 max-w-3xl sm:mb-10">
        <SectionHeading
          size="compact"
          eyebrow="Interactive Product Tour"
          title="Everything You Need to Manage"
          highlight="Vendor Operations."
          description="Explore the core modules inside VendorFlow and test each workflow live."
        />
      </div>

      {/* Unified App-Shell Frame with playful sticker callout */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10, rotate: 3 }}
          whileInView={reduceMotion ? { opacity: 1, rotate: 3 } : { opacity: 1, y: [0, -4, 0], rotate: [3, 1.5, 3] }}
          viewport={{ once: true }}
          transition={{
            opacity: { duration: 0.45 },
            y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
          }}
          className="pointer-events-none absolute -top-7 right-6 z-20 hidden sm:block"
        >
          <div className="relative rounded-2xl border-2 border-amber-300 bg-white px-3.5 py-2 text-xs font-extrabold text-amber-950 shadow-[0_12px_28px_rgba(245,158,11,0.2)]">
            Pick a module to test it{" "}
            <span className="text-orange-500">live!</span>
            <div className="absolute -bottom-2 right-8 h-3.5 w-3.5 rotate-45 border-b-2 border-r-2 border-amber-300 bg-white" />
          </div>
        </motion.div>

        <div className="overflow-hidden rounded-2xl border-2 border-slate-200/90 bg-white shadow-[0_24px_70px_-20px_rgba(37,99,235,0.16)] sm:rounded-3xl">
        {/* Top Window Chrome */}
        <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-50/90 px-3.5 py-2.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-rose-400 sm:h-2.5 sm:w-2.5" />
            <span className="h-2 w-2 shrink-0 rounded-full bg-amber-400 sm:h-2.5 sm:w-2.5" />
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 sm:h-2.5 sm:w-2.5" />
            <span className="ml-2 hidden truncate rounded-md border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[11px] text-slate-500 sm:inline-block">
              app.vendorflow.io / {activeTab.id}
            </span>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-semibold text-emerald-600">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Interactive Demo
          </span>
        </div>

        {/* App Body: Compact Sidebar + Main Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-[210px_1fr]">
          {/* Navigation: 2x3 Grid on Mobile, Slim Sidebar on Desktop */}
          <nav
            role="tablist"
            aria-label="VendorFlow Modules"
            className="border-b border-slate-200/80 bg-slate-50/50 p-2.5 sm:p-3 lg:border-b-0 lg:border-r lg:p-3.5"
          >
            <p className="mb-2 hidden px-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 lg:block">
              Modules
            </p>
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-1 lg:gap-1">
              {VENDORFLOW_FEATURE_TABS.map((tab) => {
                const Icon = tabIconMap[tab.id] || GitBranch;
                const isActive = tab.id === activeId;

                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveId(tab.id)}
                    className={`relative flex items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition-colors sm:px-3 sm:text-[13px] ${
                      isActive
                        ? "text-blue-700"
                        : "text-slate-600 hover:bg-slate-200/50 hover:text-slate-900"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="appShellActiveNav"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 400, damping: 32 }
                        }
                        className="absolute inset-0 rounded-xl bg-blue-50 ring-1 ring-blue-200/80"
                      />
                    )}
                    <Icon
                      className={`relative z-10 h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4 ${
                        isActive ? "text-blue-600" : "text-slate-400"
                      }`}
                    />
                    <span className="relative z-10 truncate">
                      {tab.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Main Workspace */}
          <div role="tabpanel" className="p-3.5 sm:p-5 lg:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab.id}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-4"
              >
                {/* Module Title & Subtitle */}
                <div>
                  <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                    {activeTab.title}
                  </h3>
                  <p className="mt-1 text-[13px] text-slate-600 sm:text-sm">
                    {activeTab.subtitle}
                  </p>
                </div>

                {/* Interactive Dark Canvas */}
                <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950 via-[#081533] to-[#0f295c] p-3 shadow-inner sm:p-5">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-sky-500/20 blur-3xl"
                  />
                  <div className="relative z-10 flex min-h-[190px] flex-col justify-center sm:min-h-[210px]">
                    <VendorFlowFeatureVisual tabId={activeTab.id} />
                  </div>
                </div>

                {/* Compact Capability Pills */}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {activeTab.points.map((point) => (
                    <div
                      key={point}
                      className="flex items-start gap-2 rounded-xl border border-slate-100 bg-slate-50/80 px-2.5 py-2 text-xs font-medium text-slate-700 sm:px-3 sm:text-[13px]"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                      <span className="leading-snug">{point}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}