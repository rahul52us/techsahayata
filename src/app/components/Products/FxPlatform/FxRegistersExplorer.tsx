"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Calculator,
  CheckCircle2,
  Database,
  Layers,
} from "lucide-react";
import { Fredoka } from "next/font/google";
import { useState } from "react";
import { FX_REGISTERS } from "./fxData";

const headingFont = Fredoka({
  subsets: ["latin"],
  weight: ["600", "700"],
});

function ForwardCancellationMiniCalc() {
  const [amount, setAmount] = useState(100000);
  const [bookedRate, setBookedRate] = useState(84.2);
  const [spotBooked, setSpotBooked] = useState(83.65);
  const [premium, setPremium] = useState(0.25);
  const [cashTom, setCashTom] = useState(0.05);

  const washRate = 1; // INR pair auto-set to 1
  const netCancelRate = spotBooked + premium - cashTom;
  const pnlInr = (bookedRate - netCancelRate) * amount * washRate;
  const isGain = pnlInr >= 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Calculator className="h-4 w-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-slate-900">
              Auto-Calculation Preview
            </h4>
            <p className="text-[11px] text-slate-500">
              USDINR · Wash Rate auto-set to 1
            </p>
          </div>
        </div>
        <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky-700">
          Interactive
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <label className="block">
          <span className="text-[11px] font-semibold text-slate-600">
            Cancel Amount (USD)
          </span>
          <input
            type="number"
            value={amount}
            min={1000}
            step={5000}
            onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-semibold text-slate-900 outline-none focus:border-blue-500"
          />
        </label>
        <label className="block">
          <span className="text-[11px] font-semibold text-slate-600">
            Booked Rate
          </span>
          <input
            type="number"
            value={bookedRate}
            step={0.05}
            onChange={(e) => setBookedRate(Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-semibold text-slate-900 outline-none focus:border-blue-500"
          />
        </label>
        <label className="block">
          <span className="text-[11px] font-semibold text-slate-600">
            Spot Booked
          </span>
          <input
            type="number"
            value={spotBooked}
            step={0.05}
            onChange={(e) => setSpotBooked(Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-semibold text-slate-900 outline-none focus:border-blue-500"
          />
        </label>
        <label className="block">
          <span className="text-[11px] font-semibold text-slate-600">
            Fwd Premium / Cash-Tom
          </span>
          <div className="mt-1 flex gap-1.5">
            <input
              type="number"
              value={premium}
              step={0.05}
              onChange={(e) => setPremium(Number(e.target.value))}
              aria-label="Forward Premium"
              className="w-1/2 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 font-mono text-xs font-semibold text-slate-900 outline-none focus:border-blue-500"
            />
            <input
              type="number"
              value={cashTom}
              step={0.01}
              onChange={(e) => setCashTom(Number(e.target.value))}
              aria-label="Cash/Tom Spot"
              className="w-1/2 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 font-mono text-xs font-semibold text-slate-900 outline-none focus:border-blue-500"
            />
          </div>
        </label>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-slate-200/80 bg-slate-950 p-3.5 text-white">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-200/80">
            Net Cancel Rate
          </span>
          <div className="mt-0.5 font-mono text-lg font-bold text-sky-300">
            ₹{netCancelRate.toFixed(2)}
          </div>
        </div>
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-200/80">
            Estimated P&amp;L (INR)
          </span>
          <div
            className={`mt-0.5 font-mono text-lg font-bold ${
              isGain ? "text-emerald-400" : "text-rose-400"
            }`}
          >
            {isGain ? "+" : "-"}₹{Math.abs(Math.round(pnlInr)).toLocaleString("en-IN")}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FxRegistersExplorer() {
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(FX_REGISTERS[0].id);

  const active =
    FX_REGISTERS.find((r) => r.id === activeId) ?? FX_REGISTERS[0];

  return (
    <section
      id="registers"
      className="border-y border-slate-200/80 bg-slate-50 py-16 sm:py-20"
    >
      <div className="px-4 sm:px-6 lg:px-16">
        {/* Heading */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-700">
            <Database className="h-3.5 w-3.5" />
            <span>6 Core FX Registers</span>
          </div>
          <h2
            className={`${headingFont.className} font-bold tracking-[-0.02em] text-slate-900`}
            style={{ fontSize: "clamp(1.6rem, 3vw, 2.45rem)" }}
          >
            Every Register, Connected &amp;{" "}
            <span className="text-[var(--theme-primary)]">Easy to Track</span>
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            Switch between modules to explore exposure types, auto-calculations,
            and live record status counts.
          </p>
        </motion.div>

        {/* Interactive Segmented Tab Rail */}
        <div className="mt-9 flex justify-center">
          <div className="flex max-w-full gap-1.5 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs">
            {FX_REGISTERS.map((reg) => {
              const isActive = reg.id === activeId;
              return (
                <button
                  key={reg.id}
                  type="button"
                  onClick={() => setActiveId(reg.id)}
                  className={`relative shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                    isActive
                      ? "text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="fx-register-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-secondary)] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{reg.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Register Detail Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
            className="mt-7 grid grid-cols-1 items-start gap-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-12"
          >
            {/* Left Info */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-700">
                <Layers className="h-3.5 w-3.5" />
                {active.label} · {active.badge}
              </div>

              <h3
                className={`${headingFont.className} mt-3 text-xl font-bold text-slate-900 sm:text-2xl`}
              >
                {active.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {active.description}
              </p>

              {/* Exposure Type Badges */}
              <div className="mt-4 flex flex-wrap gap-2">
                {active.exposureTypes.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-blue-200/80 bg-blue-50/70 px-2.5 py-1 text-xs font-semibold text-blue-800"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Capabilities */}
              <ul className="mt-5 space-y-2.5">
                {active.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Interactive Preview */}
            <div className="space-y-4 lg:col-span-6">
              {/* Quick-Access Status Counts */}
              <div className="grid grid-cols-4 gap-2.5">
                {[
                  { label: "Total", value: active.counts.total, cls: "bg-slate-900 text-white" },
                  { label: "Pending", value: active.counts.pending, cls: "bg-sky-50 text-sky-700 border border-sky-200" },
                  { label: "Approved", value: active.counts.approved, cls: "bg-emerald-50 text-emerald-700 border border-emerald-200" },
                  { label: "Rejected", value: active.counts.rejected, cls: "bg-rose-50 text-rose-700 border border-rose-200" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className={`rounded-2xl p-3 text-center ${stat.cls}`}
                  >
                    <div className="text-lg font-bold sm:text-xl">
                      {stat.value}
                    </div>
                    <div className="text-[10px] font-bold uppercase tracking-wider opacity-85">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Either Mini Calc (Cancellation) or Sample Records Table */}
              {active.hasCalculator ? (
                <ForwardCancellationMiniCalc />
              ) : (
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70">
                  <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5">
                    <span className="text-xs font-bold text-slate-800">
                      Sample {active.label} Entries
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Illustrative Data
                    </span>
                  </div>
                  <div className="divide-y divide-slate-200/80">
                    {active.previewRows.map((row) => (
                      <div
                        key={row.ref}
                        className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm transition-colors hover:bg-white"
                      >
                        <div>
                          <div className="font-mono text-xs font-bold text-slate-900">
                            {row.ref}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {row.meta}
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs font-bold text-slate-800">
                            {row.amount}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                              row.status === "Approved"
                                ? "bg-emerald-100 text-emerald-700"
                                : row.status === "Pending"
                                ? "bg-sky-100 text-sky-700"
                                : "bg-blue-100 text-blue-700"
                            }`}
                          >
                            {row.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
