"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  GitCompareArrows,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Upload,
  Users,
  XCircle
} from "lucide-react";
import { Fredoka } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import {
  FX_CURRENCY_PAIRS,
  FX_LIFECYCLE_STEPS,
  FX_MAKER_CHECKER_SAMPLES,
  FX_MTM_SAMPLE,
  FX_RBAC_ROLES
} from "./fxData";

const headingFont = Fredoka({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const RMP_DATA = {
  Gross: [
    { month: "Apr", current: 68, prescribed: 60 },
    { month: "May", current: 54, prescribed: 60 },
    { month: "Jun", current: 72, prescribed: 65 },
    { month: "Jul", current: 61, prescribed: 65 },
  ],
  Net: [
    { month: "Apr", current: 74, prescribed: 65 },
    { month: "May", current: 62, prescribed: 65 },
    { month: "Jun", current: 79, prescribed: 70 },
    { month: "Jul", current: 71, prescribed: 70 },
  ],
};

const SETTLEMENT_MODES = [
  {
    id: "spot",
    label: "Spot Conversion",
    desc: "Settle exposures at live spot rate with auto-applied bank margin from master configuration.",
  },
  {
    id: "eefc",
    label: "EEFC",
    desc: "Separate guided flows for EEFC Exports and EEFC Imports with weighted average rate updates.",
  },
  {
    id: "pcfc",
    label: "PCFC Repayment",
    desc: "Link export settlements straight to open PCFC drawdowns for accurate outstanding tracking.",
  },
  {
    id: "forward",
    label: "Forward Contract",
    desc: "Utilize active forward deals, auto-calculate net settlement rates, and update remaining balances.",
  },
];

const STEP_MS = 6000; // time spent on each stage

export function FxLifecycleSection() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.35 });

  const [activeIdx, setActiveIdx] = useState(0);
  const [userPlaying, setUserPlaying] = useState(true);
  const [hovering, setHovering] = useState(false);

  const total = FX_LIFECYCLE_STEPS.length;
  const current = FX_LIFECYCLE_STEPS[activeIdx];
  const next = FX_LIFECYCLE_STEPS[(activeIdx + 1) % total];
  const paused = !userPlaying || !inView || hovering;

  // Restart the story from the beginning when it scrolls into view the first time
  const startedRef = useRef(false);
  useEffect(() => {
    if (inView && !startedRef.current) {
      startedRef.current = true;
      setActiveIdx(0);
    }
  }, [inView]);

  const goNext = () => setActiveIdx((i) => (i + 1) % total);

  const railProgress = (activeIdx / (total - 1)) * 100;

  return (
    <section
      id="lifecycle"
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-16 sm:py-20"
    >
      <style>{`
        @keyframes fxStepFill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes fxPulseRing {
          0% { transform: scale(1); opacity: .55; }
          100% { transform: scale(1.9); opacity: 0; }
        }
        @keyframes fxDash { to { stroke-dashoffset: -24; } }
      `}</style>

      {/* soft background decoration */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgb(203 213 225 / 0.55) 1px, transparent 0)",
          backgroundSize: "26px 26px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 55%, #000 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 55%, #000 30%, transparent 75%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-sky-200/30 blur-3xl"
      />

      <div className="relative px-4 sm:px-6 lg:px-16">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-700">
            How It Flows
          </span>
          <h2
            className={`${headingFont.className} mt-3 font-bold tracking-[-0.02em] text-slate-900`}
            style={{ fontSize: "clamp(1.6rem, 3vw, 2.45rem)" }}
          >
            End-to-End FX Lifecycle in{" "}
            <span className="text-[var(--theme-primary)]">5 Simple Steps</span>
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
            Click any stage to see how exposures move from initial order to
            audited approval.
          </p>
        </div>

        <div
          className="mx-auto mt-10 max-w-7xl sm:mt-12"
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setHovering(false)}
        >
          {/* ───────── Story rail ───────── */}
          <div className="relative">
            {/* base line */}
            <div
              aria-hidden
              className="absolute top-[22px] h-[3px] rounded-full bg-slate-200 sm:top-6"
              style={{ left: `${50 / total}%`, right: `${50 / total}%` }}
            >
              {/* animated progress line */}
              <motion.div
                className="relative h-full rounded-full bg-gradient-to-r from-blue-500 via-blue-600 to-sky-400"
                initial={false}
                animate={{ width: `${railProgress}%` }}
                transition={{ duration: reduceMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* travelling "packet" */}
                <span className="absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-2 border-white bg-sky-400 shadow-[0_0_0_4px_rgba(56,189,248,0.25),0_4px_14px_rgba(37,99,235,0.5)]" />
              </motion.div>
            </div>

            <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}>
              {FX_LIFECYCLE_STEPS.map((item, idx) => {
                const isActive = idx === activeIdx;
                const isDone = idx < activeIdx;
                return (
                  <li key={item.id} className="flex justify-center">
                    <button
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-current={isActive ? "step" : undefined}
                      className="group flex w-full flex-col items-center px-0.5 text-center focus:outline-none"
                    >
                      <span className="relative flex h-11 w-11 items-center justify-center sm:h-12 sm:w-12">
                        {isActive && !reduceMotion && (
                          <span
                            aria-hidden
                            className="absolute inset-0 rounded-full bg-blue-500/40"
                            style={{ animation: "fxPulseRing 1.8s ease-out infinite" }}
                          />
                        )}
                        <motion.span
                          initial={false}
                          animate={{ scale: isActive ? 1.1 : 1 }}
                          transition={{ type: "spring", stiffness: 300, damping: 20 }}
                          className={`relative flex h-full w-full items-center justify-center rounded-full border-2 font-mono text-xs font-bold transition-colors duration-500 sm:text-sm ${
                            isActive
                              ? "border-blue-600 bg-gradient-to-br from-[#081533] to-[#1d4ed8] text-white shadow-[0_10px_26px_rgba(29,78,216,0.35)]"
                              : isDone
                              ? "border-blue-600 bg-blue-600 text-white"
                              : "border-slate-200 bg-white text-slate-400 group-hover:border-blue-300"
                          }`}
                        >
                          {isDone ? <Check className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={3} /> : item.step}
                        </motion.span>
                      </span>

                      <span
                        className={`mt-2.5 text-[10.5px] font-bold leading-tight transition-colors duration-500 sm:text-sm ${
                          isActive ? "text-slate-900" : isDone ? "text-blue-700" : "text-slate-400"
                        }`}
                      >
                        {item.title}
                      </span>
                      <span
                        className={`mt-0.5 hidden text-[11px] leading-snug transition-colors duration-500 md:block ${
                          isActive ? "text-slate-600" : "text-slate-400"
                        }`}
                      >
                        {item.short}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* ───────── Story stage card ───────── */}
          <div className="relative mt-8 overflow-hidden rounded-3xl bg-gradient-to-br from-[#081533] via-[#0d2250] to-[#153b80] shadow-[0_30px_70px_rgba(8,21,51,0.28)] sm:mt-10">
            {/* per-step progress bar (drives the autoplay) */}
            <div className="absolute inset-x-0 top-0 z-20 h-1 bg-white/10">
              <div
                key={`${activeIdx}-${total}`}
                className="h-full origin-left bg-gradient-to-r from-sky-300 to-blue-400"
                style={{
                  animation: `fxStepFill ${STEP_MS}ms linear forwards`,
                  animationPlayState: paused ? "paused" : "running",
                }}
                onAnimationEnd={goNext}
              />
            </div>

            {/* glow + ghost number */}
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-sky-400/20 blur-3xl"
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={`ghost-${current.id}`}
                aria-hidden
                initial={reduceMotion ? false : { opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, x: -40 }}
                transition={{ duration: 0.5 }}
                className="pointer-events-none absolute -bottom-6 right-3 select-none font-mono text-[7rem] font-black leading-none text-white/[0.06] sm:-bottom-10 sm:right-8 sm:text-[12rem]"
              >
                {current.step}
              </motion.div>
            </AnimatePresence>

            <div className="relative z-10 p-5 pt-7 sm:p-8 sm:pt-9 lg:p-10 lg:pt-11">
              {/* top row */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300">
                  <span className="relative flex h-2 w-2">
                    {!paused && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-300 opacity-75" />
                    )}
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-300" />
                  </span>
                  Stage {current.step} of {String(total).padStart(2, "0")}
                </div>

                <button
                  type="button"
                  onClick={() => setUserPlaying((p) => !p)}
                  aria-label={userPlaying ? "Pause story" : "Play story"}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
                >
                  {userPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 translate-x-[1px]" />}
                </button>
              </div>

              {/* animated story content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="mt-4 grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-10"
                >
                  <div>
                    <h3
                      className={`${headingFont.className} text-2xl font-bold tracking-tight text-white sm:text-3xl`}
                    >
                      {current.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-blue-100/85 sm:text-base">
                      {current.summary}
                    </p>
                  </div>

                  <div>
                    <div className="mb-2.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-blue-200/60">
                      What comes out
                    </div>
                    <ul className="flex flex-wrap gap-2">
                      {current.outputs.map((out, i) => (
                        <motion.li
                          key={out}
                          initial={reduceMotion ? false : { opacity: 0, scale: 0.85, y: 8 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          transition={{ delay: reduceMotion ? 0 : 0.25 + i * 0.18, type: "spring", stiffness: 260, damping: 18 }}
                          className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur"
                        >
                          <Check className="h-3.5 w-3.5 text-emerald-300" strokeWidth={3} />
                          {out}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* handoff to next stage */}
              <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-blue-100/70 sm:mt-8">
                <span className="font-semibold uppercase tracking-wider text-blue-200/60">
                  {activeIdx === total - 1 ? "Loops back to" : "Next"}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-sky-300" />
                <span className="font-bold text-white">{next.title}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// export function FxLifecycleSection() {
//   const reduceMotion = useReducedMotion();
//   const [activeIdx, setActiveIdx] = useState(0);
//   const current = FX_LIFECYCLE_STEPS[activeIdx];

//   return (
//     <section id="lifecycle" className="bg-white py-16 sm:py-20">
//       <div className=" px-4 sm:px-6 lg:px-16">
//         <div className="mx-auto max-w-2xl text-center">
//           <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-700">
//             How It Flows
//           </span>
//           <h2
//             className={`${headingFont.className} mt-3 font-bold tracking-[-0.02em] text-slate-900`}
//             style={{ fontSize: "clamp(1.6rem, 3vw, 2.45rem)" }}
//           >
//             End-to-End FX Lifecycle in{" "}
//             <span className="text-[var(--theme-primary)]">5 Simple Steps</span>
//           </h2>
//           <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
//             Click any stage to see how exposures move from initial order to
//             audited approval.
//           </p>
//         </div>

//         {/* Stepper Row */}
//         <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
//           {FX_LIFECYCLE_STEPS.map((item, idx) => {
//             const isActive = idx === activeIdx;
//             return (
//               <button
//                 key={item.id}
//                 type="button"
//                 onClick={() => setActiveIdx(idx)}
//                 className={`relative rounded-2xl border p-4 text-left transition-all ${
//                   isActive
//                     ? "border-blue-600 bg-gradient-to-br from-[#081533] to-[#153b80] text-white shadow-[0_14px_34px_rgba(29,78,216,0.22)]"
//                     : "border-slate-200 bg-slate-50/70 text-slate-800 hover:border-blue-300 hover:bg-white"
//                 }`}
//               >
//                 <span
//                   className={`font-mono text-xs font-bold ${
//                     isActive ? "text-sky-300" : "text-blue-600"
//                   }`}
//                 >
//                   {item.step}
//                 </span>
//                 <div className="mt-1 text-sm font-bold leading-snug">
//                   {item.title}
//                 </div>
//                 <div
//                   className={`mt-1 text-[11px] ${
//                     isActive ? "text-blue-100/80" : "text-slate-500"
//                   }`}
//                 >
//                   {item.short}
//                 </div>
//               </button>
//             );
//           })}
//         </div>

//         {/* Active Step Detail */}
//         <AnimatePresence mode="wait">
//           <motion.div
//             key={current.id}
//             initial={reduceMotion ? false : { opacity: 0, y: 10 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
//             transition={{ duration: 0.25 }}
//             className="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border border-blue-200/80 bg-blue-50/50 p-5 sm:flex-row sm:items-center sm:p-6"
//           >
//             <div className="max-w-2xl">
//               <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
//                 Stage {current.step} · {current.title}
//               </div>
//               <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
//                 {current.summary}
//               </p>
//             </div>
//             <div className="flex flex-wrap gap-2">
//               {current.outputs.map((out) => (
//                 <span
//                   key={out}
//                   className="rounded-full border border-blue-200 bg-white px-3 py-1 text-xs font-semibold text-blue-800 shadow-2xs"
//                 >
//                   {out}
//                 </span>
//               ))}
//             </div>
//           </motion.div>
//         </AnimatePresence>
//       </div>
//     </section>
//   );
// }

export function FxAnalyticsSection() {
  const reduceMotion = useReducedMotion();
  const [basis, setBasis] = useState<"Gross" | "Net">("Gross");
  const [settlementMode, setSettlementMode] = useState(SETTLEMENT_MODES[0].id);
  const [showErrors, setShowErrors] = useState(true);

  const activeSettlement =
    SETTLEMENT_MODES.find((s) => s.id === settlementMode) ?? SETTLEMENT_MODES[0];

  return (
    <section id="analytics" className="bg-white py-12 sm:py-20">
      <div className="px-4 sm:px-6 lg:px-16">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-700">
            <BarChart3 className="h-3.5 w-3.5" />
            <span>Analytics, MTM &amp; Automation</span>
          </div>
          <h2
            className={`${headingFont.className} font-bold tracking-[-0.02em] text-slate-900`}
            style={{ fontSize: "clamp(1.6rem, 3vw, 2.45rem)" }}
          >
            Policy Analytics, Live MTM &amp;{" "}
            <span className="text-[var(--theme-primary)]">Excel Speed</span>
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
            From Risk Management Policy compliance charts to one-click bulk
            Excel uploads with row-by-row error reporting.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 1: RMP Hedging Gap Interactive Chart (7 cols) */}
          <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  RMP Hedging Gap Analysis
                </h3>
                <p className="text-xs text-slate-500">
                  Current Hedging % vs. Prescribed Hedging % (as per RMP)
                </p>
              </div>
              <div className="flex rounded-lg border border-slate-200 bg-white p-0.5">
                {(["Gross", "Net"] as const).map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBasis(b)}
                    className={`rounded-md px-3 py-1 text-xs font-bold transition-colors ${
                      basis === b
                        ? "bg-blue-600 text-white"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {b} Basis
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {RMP_DATA[basis].map((row) => {
                const gap = row.current - row.prescribed;
                return (
                  <div key={row.month}>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-800">
                        {row.month} 2026
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-slate-500">
                          Target {row.prescribed}%
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            gap >= 0
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-rose-100 text-rose-700"
                          }`}
                        >
                          {gap >= 0 ? `+${gap}%` : `${gap}%`} Gap
                        </span>
                      </div>
                    </div>
                    <div className="relative h-3.5 w-full overflow-hidden rounded-full bg-slate-200">
                      <motion.div
                        initial={reduceMotion ? false : { width: 0 }}
                        animate={{ width: `${row.current}%` }}
                        transition={{ duration: 0.4 }}
                        className="h-full rounded-full bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-secondary)]"
                      />
                      <div
                        className="absolute inset-y-0 w-0.5 bg-slate-900"
                        style={{ left: `${row.prescribed}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Card 2: Daily Exposure Settlement Modes (5 cols) */}
          <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-[#020617] via-[#0a1a3f] to-[#153b80] p-6 text-white lg:col-span-5">
            <h3 className="text-base font-bold">Daily Exposure Settlement</h3>
            <p className="mt-1 text-xs text-blue-200/80">
              Settle exposures across 4 mechanisms simultaneously with real-time
              auto-calculation.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2">
              {SETTLEMENT_MODES.map((mode) => {
                const active = mode.id === settlementMode;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setSettlementMode(mode.id)}
                    className={`rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition-all ${
                      active
                        ? "border-sky-300 bg-sky-500/20 text-sky-200"
                        : "border-white/15 bg-white/[0.05] text-blue-100/80 hover:bg-white/[0.1]"
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 rounded-2xl border border-white/15 bg-white/[0.06] p-4">
              <div className="text-xs font-bold text-sky-300">
                {activeSettlement.label}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-blue-100/85">
                {activeSettlement.desc}
              </p>
            </div>
          </div>

          {/* Card 3: MTM Valuation Table (7 cols) */}
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-6 py-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Mark-to-Market (MTM) Valuation
                </h3>
                <p className="text-xs text-slate-500">
                  Live INR MTM across active forwards · One-click Excel export
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold text-blue-700">
                <Download className="h-3.5 w-3.5" />
                Download Data (.xlsx)
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-xs">
                <thead className="bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Deal Ref</th>
                    <th className="px-3 py-3">Pair</th>
                    <th className="px-3 py-3">Type</th>
                    <th className="px-3 py-3">O/S Amt</th>
                    <th className="px-3 py-3">Booked</th>
                    <th className="px-3 py-3">Curr. Fwd</th>
                    <th className="px-5 py-3 text-right">MTM (INR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {FX_MTM_SAMPLE.map((row) => (
                    <tr key={row.deal} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3 font-bold text-slate-900">
                        {row.deal}
                      </td>
                      <td className="px-3 py-3 text-slate-700">{row.pair}</td>
                      <td className="px-3 py-3 font-sans text-slate-600">
                        {row.type}
                      </td>
                      <td className="px-3 py-3 text-slate-700">{row.os}</td>
                      <td className="px-3 py-3 text-slate-600">{row.booked}</td>
                      <td className="px-3 py-3 text-slate-600">
                        {row.current}
                      </td>
                      <td
                        className={`px-5 py-3 text-right font-bold ${
                          row.positive ? "text-emerald-600" : "text-rose-600"
                        }`}
                      >
                        {row.mtm}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-slate-100 bg-slate-50/60 px-6 py-3 text-[11px] text-slate-500">
              Also includes <strong className="text-slate-700">RP Forms</strong>{" "}
              (nested multi-currency rates),{" "}
              <strong className="text-slate-700">Conversion Summary</strong>,
              and <strong className="text-slate-700">USD Summary</strong> with
              Year / FY toggle.
            </div>
          </div>

          {/* Card 4: Bulk Excel Upload Preview (5 cols) */}
          <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <FileSpreadsheet className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Excel Bulk Workflows
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Available across all 9 registers
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-slate-600 border border-slate-200">
                <Upload className="h-3 w-3 text-blue-600" />
                .xlsx
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3">
                <div className="text-xl font-bold text-emerald-700">42</div>
                <div className="text-[11px] font-semibold text-emerald-800">
                  Rows Uploaded
                </div>
              </div>
              <div className="rounded-2xl border border-rose-200 bg-rose-50 p-3">
                <div className="text-xl font-bold text-rose-700">2</div>
                <div className="text-[11px] font-semibold text-rose-800">
                  Rows Need Fix
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowErrors((v) => !v)}
              className="mt-3 text-xs font-bold text-blue-600 hover:text-blue-700"
            >
              {showErrors
                ? "Hide Row-by-Row Validation Details"
                : "View Row-by-Row Validation Details"}
            </button>

            {showErrors && (
              <div className="mt-2.5 space-y-2">
                <div className="flex items-start gap-2 rounded-xl border border-rose-200/80 bg-white p-2.5 text-[11px] text-slate-700">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
                  <span>
                    <strong>Row 14:</strong> Invalid Delivery Date format (use
                    YYYY-MM-DD).
                  </span>
                </div>
                <div className="flex items-start gap-2 rounded-xl border border-rose-200/80 bg-white p-2.5 text-[11px] text-slate-700">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
                  <span>
                    <strong>Row 29:</strong> Bank code not mapped to selected
                    Business Unit.
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FxGovernanceSection() {
  const reduceMotion = useReducedMotion();
  const [sampleId, setSampleId] = useState(FX_MAKER_CHECKER_SAMPLES[0].id);
  const [decision, setDecision] = useState<"pending" | "approved" | "rejected">(
    "pending"
  );
  const [roleId, setRoleId] = useState(FX_RBAC_ROLES[0].id);
  const [pairQuery, setPairQuery] = useState("");

  const sample =
    FX_MAKER_CHECKER_SAMPLES.find((s) => s.id === sampleId) ??
    FX_MAKER_CHECKER_SAMPLES[0];
  const activeRole =
    FX_RBAC_ROLES.find((r) => r.id === roleId) ?? FX_RBAC_ROLES[0];

  const filteredPairs = FX_CURRENCY_PAIRS.filter((p) =>
    p.toLowerCase().includes(pairQuery.trim().toLowerCase())
  );

  return (
    <section
      id="governance"
      className="border-t border-slate-200/80 bg-slate-50 py-16 sm:py-20"
    >
      <div className="px-4 sm:px-6 lg:px-16">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Governance &amp; RBAC</span>
          </div>
          <h2
            className={`${headingFont.className} font-bold tracking-[-0.02em] text-slate-900`}
            style={{ fontSize: "clamp(1.6rem, 3vw, 2.45rem)" }}
          >
            Maker-Checker Approvals &amp;{" "}
            <span className="text-[var(--theme-primary)]">Granular Control</span>
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
            Every edit is reviewed field-by-field before going live—try the
            interactive approval drawer below.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Maker-Checker Interactive Diff Drawer */}
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <GitCompareArrows className="h-5 w-5 text-blue-600" />
                <div>
                  <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                    Side-by-Side Comparison Drawer
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    {sample.module} · {sample.submittedBy}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {FX_MAKER_CHECKER_SAMPLES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setSampleId(s.id);
                      setDecision("pending");
                    }}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
                      sampleId === s.id
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Diff Table */}
            <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full min-w-[440px] text-left text-xs">
                <thead className="bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-4 py-2.5">Field</th>
                    <th className="px-4 py-2.5">Original Value</th>
                    <th className="px-4 py-2.5">New Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sample.diffs.map((d) => (
                    <tr
                      key={d.field}
                      className={d.changed ? "bg-sky-50/40" : "bg-white"}
                    >
                      <td
                        className={`px-4 py-3 font-semibold ${
                          d.changed ? "text-blue-700" : "text-slate-700"
                        }`}
                      >
                        {d.field}
                      </td>
                      <td
                        className={`px-4 py-3 font-mono ${
                          d.changed
                            ? "text-rose-500 line-through"
                            : "text-slate-500"
                        }`}
                      >
                        {d.oldVal}
                      </td>
                      <td
                        className={`px-4 py-3 font-mono font-bold ${
                          d.changed ? "text-emerald-600" : "text-slate-600"
                        }`}
                      >
                        {d.newVal}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Action Bar */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-bold">
                <span className="text-slate-500">Status:</span>
                {decision === "pending" && (
                  <span className="rounded-full bg-sky-100 px-3 py-1 text-sky-700">
                    Pending Review
                  </span>
                )}
                {decision === "approved" && (
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-700">
                    Approved &amp; Applied
                  </span>
                )}
                {decision === "rejected" && (
                  <span className="rounded-full bg-rose-100 px-3 py-1 text-rose-700">
                    Rejected
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                {decision === "pending" ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setDecision("rejected")}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-700 transition-colors hover:bg-rose-100"
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      Reject
                    </button>
                    <button
                      type="button"
                      onClick={() => setDecision("approved")}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-emerald-700"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Approve Edit
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setDecision("pending")}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-200"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset Demo
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* 3-Tier RBAC Hierarchy */}
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-5">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-blue-600" />
              <div>
                <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                  Multi-Tenant Role Hierarchy
                </h3>
                <p className="text-[11px] text-slate-500">
                  Super Admin → Admin → User
                </p>
              </div>
            </div>

            <div className="mt-4 flex gap-1.5 rounded-xl bg-slate-100 p-1">
              {FX_RBAC_ROLES.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRoleId(r.id)}
                  className={`flex-1 rounded-lg px-2 py-2 text-xs font-bold transition-all ${
                    roleId === r.id
                      ? "bg-white text-blue-700 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {r.role}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeRole.id}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="mt-5"
              >
                <span className="rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold text-blue-700">
                  {activeRole.scope}
                </span>
                <ul className="mt-4 space-y-2.5">
                  {activeRole.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <div className="mt-5 rounded-2xl border border-slate-100 bg-slate-50 p-3.5 text-[11px] text-slate-600">
              Granular <strong className="text-slate-800">View / Add / Edit / Delete</strong>{" "}
              checkboxes across Dashboard, Export, Import, Daily Exposure, Forward, Cancellation, PCFC, EEFC, MTM &amp; RP.
            </div>
          </div>
        </div>

    
      </div>
    </section>
  );
}
