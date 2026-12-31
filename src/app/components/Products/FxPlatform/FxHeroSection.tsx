"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BellRing,
  CheckCircle2,
  ChevronRight,
  Landmark,
  Play,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { Fredoka } from "next/font/google";
import Link from "next/link";
import { useState } from "react";
import { FX_CURRENCY_PAIRS } from "./fxData";

const heroFont = Fredoka({
  subsets: ["latin"],
  weight: ["600", "700"],
});

type CurrencyFilter = "USD" | "EUR" | "GBP";
type PeriodFilter = "FY" | "CY";

const KPI_SNAPSHOTS: Record<
  `${CurrencyFilter}_${PeriodFilter}`,
  {
    exportPct: number;
    exportAmt: string;
    importPct: number;
    importAmt: string;
    netPct: number;
    mtm: string;
    prescribed: number;
    maturityNote: string;
  }
> = {
  USD_FY: {
    exportPct: 72,
    exportAmt: "$4.8M",
    importPct: 64,
    importAmt: "$2.9M",
    netPct: 69,
    mtm: "+₹18.4L",
    prescribed: 65,
    maturityNote: "3 USD forwards ($620K) due in 15 days",
  },
  USD_CY: {
    exportPct: 68,
    exportAmt: "$3.9M",
    importPct: 59,
    importAmt: "$2.4M",
    netPct: 64,
    mtm: "+₹14.2L",
    prescribed: 65,
    maturityNote: "2 USD forwards ($410K) due in 15 days",
  },
  EUR_FY: {
    exportPct: 61,
    exportAmt: "€2.1M",
    importPct: 54,
    importAmt: "€1.3M",
    netPct: 58,
    mtm: "+₹6.9L",
    prescribed: 60,
    maturityNote: "1 EUR forward (€250K) due in 15 days",
  },
  EUR_CY: {
    exportPct: 56,
    exportAmt: "€1.7M",
    importPct: 51,
    importAmt: "€1.1M",
    netPct: 54,
    mtm: "+₹4.1L",
    prescribed: 60,
    maturityNote: "1 EUR settlement (€180K) due in 9 days",
  },
  GBP_FY: {
    exportPct: 78,
    exportAmt: "£1.2M",
    importPct: 62,
    importAmt: "£0.7M",
    netPct: 71,
    mtm: "+₹5.3L",
    prescribed: 65,
    maturityNote: "No GBP maturities in the next 15 days",
  },
  GBP_CY: {
    exportPct: 74,
    exportAmt: "£1.0M",
    importPct: 60,
    importAmt: "£0.6M",
    netPct: 67,
    mtm: "+₹3.8L",
    prescribed: 65,
    maturityNote: "1 GBP forward (£120K) due in 13 days",
  },
};

const RING_RADIUS = 52;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function FxHeroSection() {
  const reduceMotion = useReducedMotion();
  const [currency, setCurrency] = useState<CurrencyFilter>("USD");
  const [period, setPeriod] = useState<PeriodFilter>("FY");

  const snap = KPI_SNAPSHOTS[`${currency}_${period}`];
  const isCompliant = snap.netPct >= snap.prescribed;
  const gap = Math.abs(snap.netPct - snap.prescribed);
  const strokeDashoffset =
    RING_CIRCUMFERENCE - (snap.netPct / 100) * RING_CIRCUMFERENCE;

  return (
    <section
      id="overview"
      className="relative overflow-hidden text-white"
      style={{
        background:
          "linear-gradient(165deg, #020617 0%, #06132e 45%, #0d275a 80%, #153b80 100%)",
      }}
    >
      {/* Low-opacity background image */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1645226880663-81561dcab0ae?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')",
        }}
      />
      {/* Subtle dark-blue tint to keep text legible */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(165deg, rgba(2,6,23,0.72) 0%, rgba(6,19,46,0.58) 45%, rgba(13,39,90,0.68) 80%, rgba(21,59,128,0.78) 100%)",
        }}
      />
      {/* Ambient background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-0 h-[400px] w-[400px] rounded-full bg-sky-500/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 h-[280px] w-[280px] rounded-full bg-blue-600/20 blur-[100px]"
      />

      <div className="relative z-10  px-4 pb-12 pt-20 sm:px-6 sm:pb-16 sm:pt-28 lg:px-22">
        {/* Breadcrumb - minimal on mobile */}
        <div className="mb-5 flex items-center gap-1.5 text-xs font-medium text-blue-200/80 sm:mb-6">
          <Link
            href="/platforms"
            className="inline-flex items-center gap-1 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Platforms</span>
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-blue-300/60" />
          <span className="font-semibold text-sky-300">FX Platform</span>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-white/[0.06] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-sky-200 backdrop-blur-sm">
              <Landmark className="h-3.5 w-3.5 text-sky-300" />
              <span>FX Treasury &amp; Hedging</span>
            </div>

            <h1
              className={`${heroFont.className} font-bold leading-[1.08] tracking-[-0.02em] text-white`}
              style={{ fontSize: "clamp(1.85rem, 3.8vw, 3.1rem)" }}
            >
              FX Exposure &amp; Hedging—
              <span className="text-sky-300">Simplified.</span>
            </h1>

            <p className="mt-3 max-w-lg text-sm leading-relaxed text-blue-100/85 sm:mt-4 sm:text-base">
              Track exports, imports, forward contracts, live MTM, and RMP
              compliance in one clean, audit-ready workspace.
            </p>

            {/* Compact feature highlights */}
            <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
              {[
                { label: "20+ Currency Pairs", icon: TrendingUp },
                { label: "Live RMP Tracking", icon: ShieldCheck },
                { label: "Maker-Checker", icon: CheckCircle2 },
              ].map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-xs font-medium text-blue-100"
                >
                  <item.icon className="h-3.5 w-3.5 text-sky-300" />
                  {item.label}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
              <Link
                href="/demo"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--theme-primary)] via-blue-500 to-[var(--theme-secondary)] px-6 py-2.5 text-sm font-bold text-white shadow-[0_10px_28px_rgba(37,99,235,0.4)] transition-all hover:-translate-y-0.5 hover:brightness-110 sm:flex-initial"
              >
                <span>Request Demo</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#demo-video"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.07] px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-sky-300/50 hover:bg-white/[0.12] sm:flex-initial"
              >
                <Play className="h-3.5 w-3.5 fill-current text-sky-300" />
                <span>Watch Video</span>
              </a>
            </div>
          </motion.div>

          {/* Right Clean Interactive Dashboard Card */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="rounded-3xl border border-white/15 bg-slate-950/60 p-4 shadow-[0_24px_70px_rgba(2,6,23,0.6)] backdrop-blur-xl sm:p-6">
              {/* Header + Animated Switchers */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5 sm:pb-4">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                  <span className="text-xs font-bold tracking-wide text-white sm:text-sm">
                    Hedge Overview
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {/* Currency tabs with sliding indicator */}
                  <div className="flex rounded-full border border-white/10 bg-white/[0.05] p-0.5">
                    {(["USD", "EUR", "GBP"] as CurrencyFilter[]).map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCurrency(c)}
                        className={`relative rounded-full px-3 py-1 text-[11px] font-bold transition-colors ${
                          currency === c
                            ? "text-white"
                            : "text-blue-200/70 hover:text-white"
                        }`}
                      >
                        {currency === c && (
                          <motion.span
                            layoutId="currency-pill"
                            transition={{ type: "spring", stiffness: 420, damping: 30 }}
                            className="absolute inset-0 rounded-full bg-blue-600 shadow-sm"
                          />
                        )}
                        <span className="relative z-10">{c}</span>
                      </button>
                    ))}
                  </div>

                  {/* Period toggle */}
                  <div className="flex rounded-full border border-white/10 bg-white/[0.05] p-0.5">
                    {(["FY", "CY"] as PeriodFilter[]).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPeriod(p)}
                        className={`relative rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
                          period === p
                            ? "text-slate-950"
                            : "text-blue-200/70 hover:text-white"
                        }`}
                      >
                        {period === p && (
                          <motion.span
                            layoutId="period-pill"
                            transition={{ type: "spring", stiffness: 420, damping: 30 }}
                            className="absolute inset-0 rounded-full bg-sky-400 shadow-sm"
                          />
                        )}
                        <span className="relative z-10">{p}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Animated Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${currency}_${period}`}
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="mt-5"
                >
                  {/* Main Hero Metric: Ring Gauge + Status */}
                  <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-6">
                    {/* Circular Hedge Progress Gauge */}
                    <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
                      <svg
                        className="h-full w-full -rotate-90"
                        viewBox="0 0 120 120"
                      >
                        <circle
                          cx="60"
                          cy="60"
                          r={RING_RADIUS}
                          fill="none"
                          stroke="rgba(255,255,255,0.08)"
                          strokeWidth="10"
                        />
                        <motion.circle
                          cx="60"
                          cy="60"
                          r={RING_RADIUS}
                          fill="none"
                          stroke="url(#hedgeGradient)"
                          strokeWidth="10"
                          strokeLinecap="round"
                          strokeDasharray={RING_CIRCUMFERENCE}
                          initial={
                            reduceMotion
                              ? { strokeDashoffset }
                              : { strokeDashoffset: RING_CIRCUMFERENCE }
                          }
                          animate={{ strokeDashoffset }}
                          transition={{ duration: 0.7, ease: "easeOut" }}
                        />
                        <defs>
                          <linearGradient
                            id="hedgeGradient"
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="0%"
                          >
                            <stop offset="0%" stopColor="#3b82f6" />
                            <stop offset="100%" stopColor="#38bdf8" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <div className="absolute flex flex-col items-center text-center">
                        <span className="text-3xl font-bold tracking-tight text-white">
                          {snap.netPct}%
                        </span>
                        <span className="text-[10px] font-medium uppercase tracking-wider text-blue-200/75">
                          Net Hedged
                        </span>
                      </div>
                    </div>

                    {/* Right Side Summary */}
                    <div className="w-full flex-1 text-center sm:text-left">
                      <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold sm:mb-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            isCompliant
                              ? "bg-emerald-500/20 text-emerald-300"
                              : "bg-amber-500/20 text-amber-300"
                          }`}
                        >
                          {isCompliant
                            ? `✓ On Target (+${gap}%)`
                            : `Gap to Policy (-${gap}%)`}
                        </span>
                      </div>

                      <p className="mt-1 text-xs text-blue-200/75 sm:text-sm">
                        Policy target:{" "}
                        <span className="font-semibold text-white">
                          {snap.prescribed}%
                        </span>{" "}
                        for {currency} ({period})
                      </p>

                      {/* 3 Clean Inline Stats */}
                      <div className="mt-4 grid grid-cols-3 gap-2">
                        <div className="rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2.5">
                          <span className="block text-[10px] font-medium text-blue-200/70">
                            Exports
                          </span>
                          <span className="mt-0.5 block text-base font-bold text-white sm:text-lg">
                            {snap.exportPct}%
                          </span>
                          <span className="hidden text-[10px] text-sky-300 sm:block">
                            {snap.exportAmt}
                          </span>
                        </div>

                        <div className="rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2.5">
                          <span className="block text-[10px] font-medium text-blue-200/70">
                            Imports
                          </span>
                          <span className="mt-0.5 block text-base font-bold text-white sm:text-lg">
                            {snap.importPct}%
                          </span>
                          <span className="hidden text-[10px] text-sky-300 sm:block">
                            {snap.importAmt}
                          </span>
                        </div>

                        <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-2.5">
                          <span className="block text-[10px] font-medium text-emerald-200/80">
                            MTM
                          </span>
                          <span className="mt-0.5 block text-base font-bold text-emerald-300 sm:text-lg">
                            {snap.mtm}
                          </span>
                          <span className="hidden text-[10px] text-emerald-200/70 sm:block">
                            Unrealized
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Subtle Maturity Alert - hidden on very small screens to stay minimal */}
                  <div className="mt-4 hidden items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs text-blue-200/85 sm:flex">
                    <BellRing className="h-3.5 w-3.5 shrink-0 text-sky-300" />
                    <span>{snap.maturityNote}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Currency Pairs Marquee */}
      <div className="relative z-10 overflow-hidden border-t border-white/10 bg-slate-950/60 py-2.5">
        <div className="marquee-track flex w-max items-center gap-3 whitespace-nowrap">
          {[...FX_CURRENCY_PAIRS, ...FX_CURRENCY_PAIRS].map((pair, idx) => (
            <span
              key={`${pair}-${idx}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-sky-200 sm:text-[11px]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              {pair}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
