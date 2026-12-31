"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Cpu,
  Database,
  FileText,
  Gavel,
  Layers,
  Lock,
  Mail,
  RefreshCcw,
  Shield,
  Sparkles,
  XCircle,
} from "lucide-react";

const TERMS_SECTIONS = [
  {
    id: "lab-overview",
    num: "01",
    category: "Lab",
    title: "Lab Overview",
    icon: Cpu,
    accent: "from-indigo-600 to-blue-500",
    cardBg: "from-indigo-50/75 via-white to-blue-50/50 border-indigo-200/80",
    pill: "bg-indigo-100/80 text-indigo-700 border-indigo-200",
    summary:
      "TechSahayata is an independent personal tech lab showcasing modular SaaS builds, web applications, and AI/automation experiments.",
    points: [
      "All platforms and web previews are presented as live engineering showcases.",
      "Nothing on this site constitutes a commercial agency pitch or binding service contract.",
    ],
  },
  {
    id: "acceptable-use",
    num: "02",
    category: "Usage",
    title: "Acceptable Use",
    icon: Shield,
    accent: "from-blue-600 to-cyan-500",
    cardBg: "from-sky-50/75 via-white to-cyan-50/50 border-sky-200/80",
    pill: "bg-sky-100/80 text-sky-700 border-sky-200",
    summary:
      "You agree to explore the showcase platforms and interactive demos responsibly and lawfully.",
    points: [
      "Do not attempt to probe, overload, scrape, or disrupt demo APIs or servers.",
      "Do not upload harmful, illegal, or unauthorized content into sandbox forms.",
      "Respect intellectual property and third-party rights across all previews.",
    ],
  },
  {
    id: "sandbox-demos",
    num: "03",
    category: "Sandbox",
    title: "Demo & Sandbox Environments",
    icon: Layers,
    accent: "from-cyan-600 to-teal-500",
    cardBg: "from-cyan-50/75 via-white to-teal-50/50 border-cyan-200/80",
    pill: "bg-cyan-100/80 text-cyan-700 border-cyan-200",
    summary:
      "Interactive dashboards and sample portals are provided for live exploration and UI walkthroughs.",
    points: [
      "Sample data in demo portals may be reset periodically without notice.",
      "Avoid entering sensitive production credentials or confidential data into public demos.",
    ],
  },
  {
    id: "intellectual-property",
    num: "04",
    category: "Legal",
    title: "Intellectual Property",
    icon: Lock,
    accent: "from-violet-600 to-purple-500",
    cardBg: "from-violet-50/75 via-white to-purple-50/50 border-violet-200/80",
    pill: "bg-violet-100/80 text-violet-700 border-violet-200",
    summary:
      "Original UI designs, system architecture, and TechSahayata brand assets remain the property of the lab.",
    points: [
      "Visual previews and case notes are for viewing and evaluation only.",
      "Third-party frameworks and icons remain subject to their respective open-source licenses.",
    ],
  },
  {
    id: "privacy-link",
    num: "05",
    category: "Usage",
    title: "Data & Privacy",
    icon: Database,
    accent: "from-emerald-600 to-teal-500",
    cardBg: "from-emerald-50/75 via-white to-teal-50/50 border-emerald-200/80",
    pill: "bg-emerald-100/80 text-emerald-700 border-emerald-200",
    summary:
      "Any details shared through the Connect page are handled strictly according to our Privacy Policy.",
    points: [
      "Notes sent via Connect are used only to respond to your message.",
      "Zero third-party ad tracking or data resale.",
    ],
  },
  {
    id: "updates-liability",
    num: "06",
    category: "Legal",
    title: "Updates & Liability",
    icon: RefreshCcw,
    accent: "from-rose-500 to-pink-500",
    cardBg: "from-rose-50/75 via-white to-pink-50/50 border-rose-200/80",
    pill: "bg-rose-100/80 text-rose-700 border-rose-200",
    summary:
      "Platforms and terms may evolve as new builds are added or retired.",
    points: [
      "All showcases are provided \"as is\" without uptime or commercial SLA guarantees.",
      "TechSahayata is not liable for indirect or incidental damages from demo usage.",
    ],
  },
];

const SCENARIO_CHECKS = [
  {
    id: "preview",
    label: "Explore live UI previews",
    allowed: true,
    note: "All platform showcases and web builds are open for interactive exploration.",
  },
  {
    id: "chat",
    label: "Send a note on Connect",
    allowed: true,
    note: "Use Connect anytime to ask about architecture, modules, or walkthroughs.",
  },
  {
    id: "scrape",
    label: "Scrape or stress-test APIs",
    allowed: false,
    note: "Automated scraping, load testing, or probing demo endpoints is not permitted.",
  },
  {
    id: "secrets",
    label: "Enter real production passwords",
    allowed: false,
    note: "Sandboxes are public previews—never enter real credentials or private keys.",
  },
];

const TERMS_FAQS = [
  {
    q: "Can I explore the live platforms without creating a paid account?",
    a: "Yes. All showcase pages and interactive previews are open for browsing and walkthrough exploration.",
  },
  {
    q: "Are demo dashboards permanent?",
    a: "No. Sample records in sandbox previews may be refreshed periodically as new builds are tested.",
  },
];

const TERMS_STATS = [
  {
    value: "Open",
    label: "Live Previews",
    sub: "Explore without paywalls",
    grad: "from-indigo-50/90 via-white to-blue-50/70 border-indigo-200/80",
    numColor: "text-indigo-600",
    icon: Layers,
    iconBg: "bg-indigo-600",
  },
  {
    value: "0",
    label: "Commercial SLAs",
    sub: "Independent lab sandbox",
    grad: "from-cyan-50/90 via-white to-sky-50/70 border-cyan-200/80",
    numColor: "text-cyan-600",
    icon: Cpu,
    iconBg: "bg-cyan-600",
  },
  {
    value: "100%",
    label: "Lab Owned",
    sub: "Original UI & brand assets",
    grad: "from-violet-50/90 via-white to-purple-50/70 border-violet-200/80",
    numColor: "text-violet-600",
    icon: Lock,
    iconBg: "bg-violet-600",
  },
  {
    value: "India",
    label: "Governing Law",
    sub: "Clear legal jurisdiction",
    grad: "from-emerald-50/90 via-white to-teal-50/70 border-emerald-200/80",
    numColor: "text-emerald-600",
    icon: Gavel,
    iconBg: "bg-emerald-600",
  },
];

const CATEGORIES = ["All", "Lab", "Usage", "Sandbox", "Legal"] as const;

export default function TermsPage() {
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const [selectedScenario, setSelectedScenario] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const visibleSections =
    filter === "All"
      ? TERMS_SECTIONS
      : TERMS_SECTIONS.filter((s) => s.category === filter);

  const scenario = SCENARIO_CHECKS[selectedScenario];

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("support@techsahayata.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f8faff] text-slate-900">
      {/* Subtle Grid & Ambient Pastel Glow */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.04)_1px,transparent_1px)] bg-[size:44px_44px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-indigo-400/15 blur-[110px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-40 h-96 w-96 rounded-full bg-cyan-400/15 blur-[110px]"
      />

      {/* Split Studio Hero + Obsidian Lab Charter Card */}
      <section className="relative z-10 mx-auto w-full px-4 pb-10 pt-12 sm:px-6 lg:px-10 sm:pt-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white/90 px-4 py-1.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.16em] text-indigo-700 shadow-xs backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
              PERSONAL TECH LAB · TERMS &amp; NOTES
            </span>

            <h1 className="mt-5 font-[family-name:var(--font-heading)] text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              Terms &amp;{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
                Usage Notes.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Clear guidelines for exploring TechSahayata’s showcase platforms,
              live web builds, and interactive sandbox previews.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-xs font-medium text-slate-600 shadow-2xs">
                <FileText className="h-3.5 w-3.5 text-indigo-600" />
                Effective: 2024
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-xs font-medium text-slate-600 shadow-2xs">
                <Sparkles className="h-3.5 w-3.5 text-cyan-600" />
                Governing Law: India
              </span>
            </div>
          </motion.div>

          {/* Right: Obsidian Lab Charter Console */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-[28px] border border-slate-800 bg-[#060813] p-6 text-white shadow-[0_24px_60px_rgba(2,6,23,0.24)]">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-indigo-500/20 blur-3xl"
              />
              {!reduceMotion && (
                <motion.div
                  aria-hidden
                  animate={{ y: ["-100%", "400%"] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-cyan-400/[0.06] to-transparent"
                />
              )}

              <div className="relative flex items-center justify-between border-b border-white/10 pb-3.5">
                <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-300">
                  LAB.CHARTER // v2.0
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/15 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-cyan-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
                  SHOWCASE
                </span>
              </div>

              <div className="relative mt-5 flex items-center gap-4">
                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/25">
                  {!reduceMotion && (
                    <motion.span
                      aria-hidden
                      animate={{ scale: [1, 1.3, 1], opacity: [0.45, 0, 0.45] }}
                      transition={{ duration: 2.6, repeat: Infinity }}
                      className="absolute inset-0 rounded-2xl border border-cyan-400"
                    />
                  )}
                  <FileText className="relative h-7 w-7" />
                </div>
                <div>
                  <div className="font-[family-name:var(--font-heading)] text-lg font-bold">
                    Open Sandbox Exploration
                  </div>
                  <div className="text-xs text-slate-400">
                    No commercial pitch · Independent lab
                  </div>
                </div>
              </div>

              <div className="relative mt-5 space-y-2 font-[family-name:var(--font-mono)] text-xs">
                {[
                  { k: "MODE", v: "PERSONAL TECH LAB", c: "text-cyan-300" },
                  { k: "PREVIEWS", v: "OPEN ACCESS", c: "text-emerald-300" },
                  { k: "JURISDICTION", v: "INDIA", c: "text-indigo-300" },
                ].map((row) => (
                  <div
                    key={row.k}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2"
                  >
                    <span className="text-slate-400">{row.k}</span>
                    <span className={`font-semibold ${row.c}`}>{row.v}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4 Pastel-Glass Summary Pills */}
        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          {TERMS_STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br p-4 text-left shadow-sm backdrop-blur-md transition-transform hover:-translate-y-0.5 ${stat.grad}`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-[family-name:var(--font-heading)] text-2xl font-extrabold sm:text-3xl ${stat.numColor}`}
                  >
                    {stat.value}
                  </span>
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-xl text-white shadow-xs ${stat.iconBg}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <div className="mt-2 text-xs font-bold text-slate-900 sm:text-sm">
                  {stat.label}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-600">
                  {stat.sub}
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Category Filter Dock */}
        <div className="mt-8 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 p-1.5 shadow-sm backdrop-blur-md">
            {CATEGORIES.map((cat) => {
              const count =
                cat === "All"
                  ? TERMS_SECTIONS.length
                  : TERMS_SECTIONS.filter((s) => s.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                    filter === cat
                      ? "bg-slate-950 text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] ${
                      filter === cat
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Obsidian Scenario Checker */}
      <section className="relative z-10 mx-auto w-full px-4 pb-10 sm:px-6 lg:px-10">
        <div className="overflow-hidden rounded-[28px] border border-slate-800 bg-[#060813] p-5 text-white shadow-[0_24px_60px_rgba(2,6,23,0.2)] sm:p-7">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-300">
                INTERACTIVE BOUNDARY CHECK
              </span>
              <h2 className="mt-1 font-[family-name:var(--font-heading)] text-xl font-bold sm:text-2xl">
                Quick Sandbox Rules
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SCENARIO_CHECKS.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setSelectedScenario(idx)}
                  className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                    selectedScenario === idx
                      ? "bg-white text-slate-950 shadow-sm"
                      : "border border-white/15 bg-white/[0.05] text-slate-300 hover:bg-white/[0.1]"
                  }`}
                >
                  {sc.label}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={scenario.id}
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className={`mt-5 flex flex-col justify-between gap-4 rounded-2xl border p-4 sm:flex-row sm:items-center sm:p-5 ${
                scenario.allowed
                  ? "border-emerald-500/25 bg-emerald-500/[0.07]"
                  : "border-rose-500/25 bg-rose-500/[0.07]"
              }`}
            >
              <div className="flex items-start gap-3">
                {scenario.allowed ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                ) : (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                )}
                <div>
                  <div className="text-sm font-bold text-white">
                    {scenario.label}
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {scenario.note}
                  </p>
                </div>
              </div>
              <span
                className={`shrink-0 self-start rounded-full px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-wider sm:self-center ${
                  scenario.allowed
                    ? "bg-emerald-500/20 text-emerald-300"
                    : "bg-rose-500/20 text-rose-300"
                }`}
              >
                {scenario.allowed ? "Allowed ✓" : "Not Permitted ✕"}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="relative z-10 mx-auto w-full px-4 pb-14 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {visibleSections.map((sec) => {
            const Icon = sec.icon;
            return (
              <motion.article
                key={sec.id}
                id={sec.id}
                layout
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`group relative overflow-hidden rounded-[26px] border bg-gradient-to-br p-6 shadow-[0_14px_40px_-18px_rgba(15,23,42,0.12)] backdrop-blur-xl transition-all hover:-translate-y-0.5 sm:p-7 ${sec.cardBg}`}
              >
                <div
                  aria-hidden
                  className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${sec.accent}`}
                />
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${sec.accent} text-white shadow-sm`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                        Section {sec.num} · {sec.category}
                      </span>
                      <h2 className="font-[family-name:var(--font-heading)] text-lg font-bold text-slate-950 sm:text-xl">
                        {sec.title}
                      </h2>
                    </div>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold ${sec.pill}`}
                  >
                    {sec.num}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  {sec.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {sec.points.map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 rounded-xl border border-white/90 bg-white/80 px-3 py-2 text-xs font-medium leading-relaxed text-slate-700 shadow-2xs sm:text-[13px]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-500" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        {/* Quick Accordion + Governing Law */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="rounded-[26px] border border-slate-200/90 bg-white/90 p-6 shadow-sm backdrop-blur-xl lg:col-span-7 sm:p-7">
            <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.14em] text-indigo-600">
              Quick Clarifications
            </span>
            <h3 className="mt-1 font-[family-name:var(--font-heading)] text-xl font-bold text-slate-950">
              Usage Questions
            </h3>
            <div className="mt-4 space-y-2.5">
              {TERMS_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50/70"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left text-sm font-semibold text-slate-900"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                          isOpen ? "rotate-180 text-indigo-600" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden border-t border-slate-200/70 bg-white px-4 py-3 text-xs leading-relaxed text-slate-600 sm:text-sm"
                        >
                          {faq.a}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            <div className="rounded-[26px] border border-slate-200/90 bg-white/90 p-6 shadow-sm backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-cyan-400">
                  <Gavel className="h-5 w-5" />
                </span>
                <div>
                  <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                    Jurisdiction
                  </span>
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-slate-950">
                    Governing Law
                  </h3>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                These usage notes are governed by the laws of India.
              </p>
            </div>

            <div className="rounded-[26px] border border-slate-200/90 bg-white/90 p-6 shadow-sm backdrop-blur-xl">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-white">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                      Questions
                    </span>
                    <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-slate-950">
                      Reach Out
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-600" />
                      <span className="text-emerald-700">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Write to{" "}
                <a
                  href="mailto:support@techsahayata.com"
                  className="font-semibold text-indigo-600 hover:underline"
                >
                  support@techsahayata.com
                </a>{" "}
                or read our{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-indigo-600 hover:underline"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Obsidian Closing Card */}
      <section className="relative z-10 mx-auto w-full px-4 pb-20 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[30px] border border-slate-800 bg-[#060813] px-6 py-10 text-center text-white shadow-[0_24px_65px_rgba(2,6,23,0.22)] sm:px-10 sm:py-12">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-44 w-[420px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/20 via-cyan-500/20 to-violet-500/20 blur-3xl"
          />
          <div className="relative z-10 mx-auto max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-300">
              TechSahayata Lab
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight sm:text-3xl">
              Want to explore the live builds?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              Jump back into the platform showcase or send a quick note in chat.
            </p>
            <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Link
                href="/platforms"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:brightness-110"
              >
                <span>Explore Platforms</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/connect"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.07] px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-white/[0.14]"
              >
                <span>Connect in Chat</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
