"use client";

import { VENDORFLOW_PROBLEM_VS_SOLUTION } from "@/app/platforms/productsData";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import {
  Activity,
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  BellRing,
  Check,
  CheckCircle2,
  EyeOff,
  FileX2,
  FolderOpen,
  History,
  Hourglass,
  Layers,
  Mail,
  Sparkles,
  Table2,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useState, type MouseEvent } from "react";
import SectionHeading from "../../common/SectionHeading";

const PROBLEM_ICONS: LucideIcon[] = [
  Mail,
  FolderOpen,
  Table2,
  Hourglass,
  EyeOff,
  FileX2,
];

const SOLUTION_ICONS: LucideIcon[] = [
  Zap,
  FolderOpen,
  Layers,
  BellRing,
  Activity,
  History,
];

export default function VendorFlowProblemSolution() {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const { traditional, vendorflow, pairs } = VENDORFLOW_PROBLEM_VS_SOLUTION;
  const activePair = pairs[activeIndex] ?? pairs[0];
  const ActiveProblemIcon =
    PROBLEM_ICONS[activeIndex % PROBLEM_ICONS.length];
  const ActiveSolutionIcon =
    SOLUTION_ICONS[activeIndex % SOLUTION_ICONS.length];

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const spotlightBg = useMotionTemplate`
    radial-gradient(
      340px circle at ${mouseX}px ${mouseY}px,
      rgba(56, 189, 248, 0.16),
      transparent 75%
    )
  `;

  function handleAfterMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  function handleAfterMouseLeave() {
    mouseX.set(-300);
    mouseY.set(-300);
  }

  return (
    <section className="relative isolate w-full overflow-hidden bg-gradient-to-b from-[#fffdfa] via-[#f5f8ff] to-[#fffdfa] px-3.5 py-10 sm:px-5 sm:py-14 md:px-6 lg:px-8 lg:py-16 xl:px-10">
      {/* Soft ambient background glows + playful decorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-24 top-10 h-96 w-96 rounded-full bg-amber-200/25 blur-[110px]" />
        <div className="absolute -right-24 top-0 h-96 w-96 rounded-full bg-sky-300/25 blur-[110px]" />
        <div className="absolute bottom-0 left-1/2 h-64 w-[70%] -translate-x-1/2 rounded-full bg-blue-400/15 blur-[90px]" />

        <div className="absolute -right-28 top-[22%] h-64 w-64 rounded-full border-[38px] border-amber-100/50" />
        <div className="absolute -left-28 bottom-[10%] h-60 w-60 rounded-[70px] border-[32px] border-sky-100/50" />

        <div className="absolute left-[4%] top-[18%] hidden h-24 w-24 opacity-40 md:block [background-image:radial-gradient(#f59e0b_1.5px,transparent_1.5px)] [background-size:13px_13px]" />
        <div className="absolute bottom-[14%] right-[5%] hidden h-28 w-28 opacity-35 md:block [background-image:radial-gradient(#38bdf8_1.5px,transparent_1.5px)] [background-size:14px_14px]" />

        <div className="absolute left-[18%] top-[14%] h-2.5 w-2.5 rounded-full bg-amber-400/60" />
        <div className="absolute right-[19%] top-[16%] h-2 w-2 rounded-full bg-sky-400/60" />
      </div>

      <div className="mx-auto w-full max-w-[1440px]">
        {/* Centered Header */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mx-auto mb-8 max-w-3xl sm:mb-10"
        >
          <SectionHeading
            size="compact"
            eyebrow="Why VendorFlow"
            title="From Vendor Chaos to"
            highlight="Complete Control."
            description="See how each manual onboarding bottleneck maps directly to an automated, auditable VendorFlow capability."
          />
        </motion.div>

        {/* ================================================================= */}
        {/* MOBILE & TABLET (< lg): Clear Paired Problem -> Solution Cards    */}
        {/* ================================================================= */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
          {pairs.map((pair, i) => {
            const ProblemIcon = PROBLEM_ICONS[i % PROBLEM_ICONS.length];
            const SolutionIcon = SOLUTION_ICONS[i % SOLUTION_ICONS.length];
            const stepNum = String(i + 1).padStart(2, "0");

            return (
              <motion.article
                key={pair.id}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_12px_30px_-16px_rgba(15,23,42,0.18)]"
              >
                {/* Problem Half */}
                <div className="relative bg-gradient-to-br from-white via-rose-50/50 to-rose-100/50 p-4">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-[11px] font-bold text-rose-700">
                      <AlertTriangle className="h-3 w-3 text-rose-500" />
                      {traditional.label}
                    </span>
                    <span className="text-[11px] font-bold tracking-wider text-rose-400">
                      {stepNum}
                    </span>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-rose-100 text-rose-600">
                      <ProblemIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        {pair.problemTitle}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {pair.problemDetail}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Connector Badge */}
                <div className="relative z-10 -my-3 flex justify-center">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-sky-300/60 bg-gradient-to-br from-sky-400 to-indigo-600 text-white shadow-sm">
                    <ArrowDown className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                </div>

                {/* Solution Half */}
                <div className="flex flex-1 flex-col justify-between bg-gradient-to-br from-[#081738] via-[#0b1f4b] to-[#112a63] p-4 pt-5 text-white">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sky-300/30 bg-sky-400/15 text-sky-200">
                      <SolutionIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-sky-300">
                          With VendorFlow
                        </span>
                      </div>
                      <h4 className="mt-0.5 text-sm font-bold text-white">
                        {pair.solutionTitle}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-blue-100/85">
                        {pair.solutionDetail}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-end">
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-200">
                      <Check className="h-3 w-3 text-emerald-300" />
                      {pair.impact}
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* ================================================================= */}
        {/* DESKTOP (>= lg): Interactive Split Stage + Live Pair Breakdown    */}
        {/* ================================================================= */}
        <div className="relative hidden pb-8 lg:block lg:pb-10">
          {/* Helper hint */}
          <div className="mb-4 flex items-center justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-3.5 py-1 text-xs font-medium text-slate-600 shadow-xs backdrop-blur-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
              Hover or click any challenge or capability to compare how VendorFlow solves it
            </span>
          </div>

          <div className="relative z-10 grid grid-cols-[minmax(0,0.94fr)_84px_minmax(0,1.36fr)] items-stretch gap-0">
            {/* LEFT: THE OLD WAY */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5 }}
              className="relative flex flex-col justify-center pr-2"
            >
              {/* Decorative scattered paper sheets */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-5 bottom-10 h-24 w-20 -rotate-12 rounded-md border border-slate-200/70 bg-white/60 shadow-sm backdrop-blur-xs"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-2 bottom-28 h-24 w-20 rotate-6 rounded-md border border-slate-200/60 bg-white/50 shadow-sm backdrop-blur-xs"
              />

              {/* Header Pill */}
              <div className="mb-3.5 flex items-center justify-between pl-1">
                <div className="inline-flex items-center gap-2 rounded-xl border border-rose-200/80 bg-gradient-to-r from-rose-50 via-white to-rose-100/80 px-4 py-2 text-xs font-bold text-rose-700 shadow-[0_8px_20px_-10px_rgba(244,63,94,0.35)]">
                  <AlertTriangle className="h-4 w-4 text-rose-500" />
                  <span>{traditional.label}</span>
                </div>
                <span className="text-[11px] font-semibold text-rose-600/80">
                  {traditional.badge}
                </span>
              </div>

              {/* Stacked Problem Cards */}
              <ul className="relative flex flex-col gap-2.5">
                {pairs.map((pair, i) => {
                  const Icon = PROBLEM_ICONS[i % PROBLEM_ICONS.length];
                  const isActive = activeIndex === i;
                  const stepNum = String(i + 1).padStart(2, "0");

                  return (
                    <motion.li
                      key={pair.id}
                      onMouseEnter={() => setActiveIndex(i)}
                      onFocus={() => setActiveIndex(i)}
                      onClick={() => setActiveIndex(i)}
                      tabIndex={0}
                      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.35, delay: i * 0.04 }}
                      animate={
                        reduceMotion
                          ? undefined
                          : {
                              x: isActive ? 6 : 0,
                              scale: isActive ? 1.015 : 1,
                            }
                      }
                      className={`group relative flex cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-3 outline-none transition-all duration-200 ${
                        isActive
                          ? "z-10 border-rose-300 bg-gradient-to-r from-white via-rose-50/80 to-rose-100/75 shadow-[0_12px_28px_-12px_rgba(244,63,94,0.35)]"
                          : "border-white/90 bg-white/85 opacity-80 shadow-[0_8px_20px_-14px_rgba(15,23,42,0.16)] hover:border-rose-200 hover:opacity-100"
                      } focus-visible:ring-2 focus-visible:ring-rose-300`}
                    >
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                          isActive
                            ? "bg-rose-100 text-rose-600"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-bold tracking-wider ${
                              isActive ? "text-rose-500" : "text-slate-400"
                            }`}
                          >
                            {stepNum}
                          </span>
                          <span className="truncate text-[13px] font-bold text-slate-800">
                            {pair.problemTitle}
                          </span>
                        </div>
                        <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-slate-600">
                          {pair.problemDetail}
                        </p>
                      </div>

                      <span
                        className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isActive
                            ? "bg-rose-500 text-white shadow-sm"
                            : "bg-rose-400/70 text-white"
                        }`}
                      >
                        <X className="h-3 w-3" strokeWidth={2.75} />
                      </span>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.div>

            {/* CENTER: FLOWING LIGHT STREAMS + GLOWING ORB */}
            <div
              aria-hidden="true"
              className="relative flex items-center justify-center"
            >
              <svg
                viewBox="0 0 100 360"
                fill="none"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <defs>
                  <linearGradient
                    id="flowStream"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#fda4af" stopOpacity="0.45" />
                    <stop offset="50%" stopColor="#818cf8" stopOpacity="0.75" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.95" />
                  </linearGradient>
                </defs>
                {[48, 102, 156, 210, 264, 318].map((y, idx) => (
                  <path
                    key={y}
                    d={`M 0 ${y} C 36 ${y}, 36 180, 50 180`}
                    stroke="url(#flowStream)"
                    strokeWidth={activeIndex === idx ? "2.8" : "1.2"}
                    strokeOpacity={activeIndex === idx ? 1 : 0.25}
                    className="transition-all duration-300"
                  />
                ))}
                <path
                  d="M 50 180 L 100 180"
                  stroke="url(#flowStream)"
                  strokeWidth="2.8"
                  strokeOpacity="0.9"
                />
              </svg>

              {/* Glowing Center Orb */}
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/85 bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 text-white shadow-[0_0_30px_4px_rgba(59,130,246,0.5)]">
                <div className="absolute -inset-2 rounded-full bg-blue-400/25 blur-md" />
                <ArrowRight className="relative h-5 w-5" strokeWidth={2.5} />
              </div>
            </div>

            {/* RIGHT: WITH VENDORFLOW (3D GLASS PANEL) */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="relative flex flex-col justify-center [perspective:1600px]"
            >
              {/* Subtle translucent glass backplate for 3D depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-y-2 -right-2 left-4 rounded-[28px] bg-gradient-to-tr from-blue-300/20 via-indigo-200/25 to-sky-200/40 blur-[1px] [transform:rotateY(-5deg)_translateZ(-24px)]"
              />

              <div
                onMouseMove={handleAfterMouseMove}
                onMouseLeave={handleAfterMouseLeave}
                className="relative overflow-hidden rounded-[26px] border border-sky-300/40 bg-gradient-to-br from-[#081738] via-[#0b1f4b] to-[#112a63] p-6 text-white shadow-[0_28px_65px_-20px_rgba(30,64,175,0.55),0_0_24px_-4px_rgba(56,189,248,0.4)] transition-transform duration-500 [transform:rotateY(-3.5deg)] hover:[transform:rotateY(-1deg)]"
              >
                {/* Neon top & bottom edge highlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/80 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-indigo-400/80 to-transparent"
                />

                {/* Cursor spotlight */}
                {!reduceMotion && (
                  <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{ background: spotlightBg }}
                  />
                )}

                {/* Ambient internal glows */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-sky-400/20 blur-[70px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-20 right-10 h-48 w-48 rounded-full bg-emerald-400/20 blur-[70px]"
                />

                <div className="relative z-10">
                  {/* Panel Header */}
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-300/25 bg-sky-400/10 text-sky-200 shadow-inner">
                        <Sparkles className="h-5 w-5" />
                      </span>
                      <h3 className="text-xl font-bold tracking-tight text-white">
                        {vendorflow.label}
                      </h3>
                    </div>

                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1.5 text-[11px] font-semibold text-emerald-200 shadow-[0_0_20px_-6px_rgba(16,185,129,0.5)]">
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-400 text-[#06221c]">
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                      {vendorflow.badge}
                    </span>
                  </div>

                  {/* Active Pair Spotlight: Clear Before -> After Explanation */}
                  <div className="mb-4 rounded-2xl border border-sky-300/25 bg-white/[0.06] p-4 backdrop-blur-md">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activePair.id}
                        initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="grid grid-cols-1 gap-3 xl:grid-cols-[1fr_auto_1fr] xl:items-center"
                      >
                        {/* Problem Summary */}
                        <div className="rounded-xl border border-rose-400/25 bg-rose-500/10 px-3.5 py-2.5">
                          <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-rose-300">
                            <ActiveProblemIcon className="h-3.5 w-3.5" />
                            <span>
                              Challenge{" "}
                              {String(activeIndex + 1).padStart(2, "0")}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-white">
                            {activePair.problemTitle}
                          </p>
                          <p className="mt-1 text-[11px] leading-relaxed text-rose-100/80">
                            {activePair.problemDetail}
                          </p>
                        </div>

                        {/* Arrow */}
                        <div className="hidden justify-center xl:flex">
                          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-sky-300/35 bg-sky-400/20 text-sky-200">
                            <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </div>

                        {/* Solution Summary */}
                        <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-2.5">
                          <div className="mb-1 flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                              <ActiveSolutionIcon className="h-3.5 w-3.5" />
                              <span>VendorFlow Fix</span>
                            </span>
                            <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-200">
                              {activePair.impact}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-white">
                            {activePair.solutionTitle}
                          </p>
                          <p className="mt-1 text-[11px] leading-relaxed text-blue-100/85">
                            {activePair.solutionDetail}
                          </p>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* 3x2 Solution Cards Grid */}
                  <ol className="grid grid-cols-2 gap-3 xl:grid-cols-3">
                    {pairs.map((pair, i) => {
                      const Icon = SOLUTION_ICONS[i % SOLUTION_ICONS.length];
                      const isActive = activeIndex === i;
                      const stepNum = String(i + 1).padStart(2, "0");

                      return (
                        <motion.li
                          key={pair.id}
                          onMouseEnter={() => setActiveIndex(i)}
                          onFocus={() => setActiveIndex(i)}
                          onClick={() => setActiveIndex(i)}
                          tabIndex={0}
                          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{
                            duration: 0.35,
                            delay: 0.08 + i * 0.04,
                          }}
                          animate={
                            reduceMotion
                              ? undefined
                              : { scale: isActive ? 1.02 : 1 }
                          }
                          className={`group flex cursor-pointer flex-col justify-between gap-2 rounded-2xl border p-3.5 outline-none backdrop-blur-md transition-all duration-200 ${
                            isActive
                              ? "border-emerald-300/75 bg-gradient-to-br from-emerald-400/25 via-sky-500/20 to-indigo-900/50 shadow-[0_0_26px_-6px_rgba(16,185,129,0.55)]"
                              : "border-white/12 bg-white/[0.06] opacity-80 hover:border-sky-300/40 hover:bg-white/[0.1] hover:opacity-100"
                          } focus-visible:ring-2 focus-visible:ring-sky-300`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                                isActive
                                  ? "border-emerald-300/50 bg-emerald-400/25 text-emerald-200"
                                  : "border-indigo-300/25 bg-gradient-to-br from-blue-500/30 to-indigo-600/35 text-blue-100"
                              }`}
                            >
                              <Icon className="h-4 w-4" />
                            </span>

                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                isActive
                                  ? "bg-emerald-400/20 text-emerald-200"
                                  : "bg-white/10 text-blue-200/75"
                              }`}
                            >
                              {isActive && (
                                <CheckCircle2 className="h-3 w-3 text-emerald-300" />
                              )}
                              {stepNum}
                            </span>
                          </div>

                          <div>
                            <h4 className="text-[13px] font-bold leading-snug text-white">
                              {pair.solutionTitle}
                            </h4>
                            <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-blue-100/75">
                              {pair.impact}
                            </p>
                          </div>
                        </motion.li>
                      );
                    })}
                  </ol>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
