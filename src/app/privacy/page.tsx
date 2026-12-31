"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Cookie,
  Copy,
  Database,
  Eye,
  Lock,
  Mail,
  Pause,
  Play,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserCheck,
} from "lucide-react";

const PRIVACY_STATS = [
  {
    value: "0%",
    label: "Ad Tracking",
    sub: "No third-party ad pixels",
    grad: "from-indigo-50/90 via-white to-blue-50/70 border-indigo-200/80",
    numColor: "text-indigo-600",
    icon: Eye,
    iconBg: "bg-indigo-600",
  },
  {
    value: "TLS",
    label: "Encrypted Transit",
    sub: "HTTPS across all routes",
    grad: "from-cyan-50/90 via-white to-sky-50/70 border-cyan-200/80",
    numColor: "text-cyan-600",
    icon: Lock,
    iconBg: "bg-cyan-600",
  },
  {
    value: "Min",
    label: "Data Footprint",
    sub: "Only voluntary Connect notes",
    grad: "from-emerald-50/90 via-white to-teal-50/70 border-emerald-200/80",
    numColor: "text-emerald-600",
    icon: Database,
    iconBg: "bg-emerald-600",
  },
  {
    value: "100%",
    label: "Your Control",
    sub: "Delete or update anytime",
    grad: "from-violet-50/90 via-white to-purple-50/70 border-violet-200/80",
    numColor: "text-violet-600",
    icon: UserCheck,
    iconBg: "bg-violet-600",
  },
];

const DATA_FLOW_STEPS = [
  {
    id: "submit",
    step: "01",
    label: "You Send a Note",
    icon: Send,
    color: "#6366f1",
    title: "Voluntary input only.",
    desc: "Only the name, email, and optional phone or short note you type into the Connect form is captured—nothing is collected silently in the background.",
    tags: ["Name & Email", "Optional Note", "No Hidden Forms"],
  },
  {
    id: "transit",
    step: "02",
    label: "Encrypted Transit",
    icon: Lock,
    color: "#06b6d4",
    title: "Protected over HTTPS.",
    desc: "Your submission travels over encrypted TLS/HTTPS directly to the lab endpoint without passing through third-party ad networks or data brokers.",
    tags: ["TLS 1.3", "Zero Brokers", "Scoped API"],
  },
  {
    id: "inbox",
    step: "03",
    label: "Direct Lab Inbox",
    icon: Server,
    color: "#10b981",
    title: "Used solely to reply.",
    desc: "Your note is read only to answer your question or share a walkthrough link. It is never added to spam lists or marketing campaigns.",
    tags: ["Direct Reply", "No Spam Lists", "Private"],
  },
  {
    id: "control",
    step: "04",
    label: "Delete Anytime",
    icon: Trash2,
    color: "#8b5cf6",
    title: "Full removal on request.",
    desc: "Want your note removed after the conversation? Email support@techsahayata.com and it will be cleared promptly.",
    tags: ["Fast Removal", "Zero Lock-In", "Transparent"],
  },
];

const PRIVACY_PILLARS = [
  {
    id: "what-we-collect",
    num: "01",
    title: "Information You Share",
    icon: Database,
    accent: "from-indigo-600 to-blue-500",
    cardBg: "from-indigo-50/75 via-white to-blue-50/50 border-indigo-200/80",
    pill: "bg-indigo-100/80 text-indigo-700 border-indigo-200",
    summary:
      "TechSahayata collects minimal information—only what you voluntarily share when sending a note.",
    points: [
      "Name and email address submitted via the Connect form.",
      "Optional phone number or short message if you choose to include it.",
      "Basic technical metadata (browser/device type) for reliable page rendering.",
    ],
  },
  {
    id: "how-we-use",
    num: "02",
    title: "How Notes Are Used",
    icon: Eye,
    accent: "from-blue-600 to-cyan-500",
    cardBg: "from-sky-50/75 via-white to-cyan-50/50 border-sky-200/80",
    pill: "bg-sky-100/80 text-sky-700 border-sky-200",
    summary:
      "Your details are used strictly to read your message, respond, and keep showcase demos running smoothly.",
    points: [
      "Replying to questions or walkthrough requests sent through Connect.",
      "Monitoring demo stability and fixing UI or performance issues.",
      "Never sold, rented, or used for third-party ad targeting.",
    ],
  },
  {
    id: "security",
    num: "03",
    title: "Security & Boundaries",
    icon: Lock,
    accent: "from-emerald-600 to-teal-500",
    cardBg: "from-emerald-50/75 via-white to-teal-50/50 border-emerald-200/80",
    pill: "bg-emerald-100/80 text-emerald-700 border-emerald-200",
    summary:
      "Modern transport security and scoped access keep submitted notes protected.",
    points: [
      "HTTPS encrypted transport across all pages and API routes.",
      "Minimal data retention—notes are kept only as long as needed to reply.",
      "No third-party marketing trackers or invasive fingerprinting.",
    ],
  },
  {
    id: "cookies",
    num: "04",
    title: "Cookies & Local Storage",
    icon: Cookie,
    accent: "from-amber-500 to-orange-500",
    cardBg: "from-amber-50/75 via-white to-orange-50/50 border-amber-200/80",
    pill: "bg-amber-100/80 text-amber-700 border-amber-200",
    summary:
      "Lightweight browser storage is used only for UI state and smooth navigation.",
    points: [
      "Essential state for modals, filters, and interactive showcase controls.",
      "You can clear or disable cookies anytime in your browser settings.",
    ],
  },
];

const PRIVACY_FAQS = [
  {
    q: "Do you store data if I just browse the platforms?",
    a: "No personal details are collected while browsing. Only basic server/browser request metadata is handled to serve pages cleanly.",
  },
  {
    q: "How quickly can I delete a note I sent on Connect?",
    a: "Email support@techsahayata.com with the email address you used, and your note will be removed promptly.",
  },
  {
    q: "Are third-party analytics or ad trackers installed?",
    a: "No invasive ad pixels or cross-site marketing trackers are used across the TechSahayata showcase.",
  },
];

export default function PrivacyPage() {
  const reduceMotion = useReducedMotion();
  const [activeFlow, setActiveFlow] = useState(0);
  const [isAutoFlow, setIsAutoFlow] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!isAutoFlow || reduceMotion) return;
    const id = setInterval(() => {
      setActiveFlow((prev) => (prev + 1) % DATA_FLOW_STEPS.length);
    }, 4500);
    return () => clearInterval(id);
  }, [isAutoFlow, reduceMotion]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("support@techsahayata.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  const currentStep = DATA_FLOW_STEPS[activeFlow];
  const StepIcon = currentStep.icon;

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
        className="pointer-events-none absolute -right-24 top-40 h-96 w-96 rounded-full bg-emerald-400/15 blur-[110px]"
      />

      {/* Split Studio Hero + Live Obsidian Privacy Console */}
      <section className="relative z-10 mx-auto w-full px-4 pb-10 pt-12 sm:px-6 lg:px-10 sm:pt-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white/90 px-4 py-1.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-700 shadow-xs backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              PERSONAL TECH LAB · DATA &amp; PRIVACY
            </span>

            <h1 className="mt-5 font-[family-name:var(--font-heading)] text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              Privacy built on{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-emerald-500 bg-clip-text text-transparent">
                clear boundaries.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Simple, transparent privacy practices for TechSahayata’s showcase
              platforms and Connect notes—no hidden tracking, no data resale.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-xs font-medium text-slate-600 shadow-2xs">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                Minimal Data
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-xs font-medium text-slate-600 shadow-2xs">
                <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                Effective: 2024
              </span>
              {PRIVACY_PILLARS.map((p) => (
                <a
                  key={p.id}
                  href={`#${p.id}`}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200/80 bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-indigo-300 hover:text-indigo-700"
                >
                  <span className="font-[family-name:var(--font-mono)] text-[10px] text-indigo-500">
                    {p.num}
                  </span>
                  {p.title}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right: Obsidian Privacy Shield Console */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-[28px] border border-slate-800 bg-[#060813] p-6 text-white shadow-[0_24px_60px_rgba(2,6,23,0.24)]">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-emerald-500/20 blur-3xl"
              />
              {/* Animated Scanline */}
              {!reduceMotion && (
                <motion.div
                  aria-hidden
                  animate={{ y: ["-100%", "400%"] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-emerald-400/[0.06] to-transparent"
                />
              )}

              <div className="relative flex items-center justify-between border-b border-white/10 pb-3.5">
                <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-400">
                  PRIVACY.GUARD // ACTIVE
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  VERIFIED
                </span>
              </div>

              <div className="relative mt-5 flex items-center gap-4">
                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/25">
                  {!reduceMotion && (
                    <motion.span
                      aria-hidden
                      animate={{ scale: [1, 1.3, 1], opacity: [0.45, 0, 0.45] }}
                      transition={{ duration: 2.6, repeat: Infinity }}
                      className="absolute inset-0 rounded-2xl border border-emerald-400"
                    />
                  )}
                  <ShieldCheck className="relative h-7 w-7" />
                </div>
                <div>
                  <div className="font-[family-name:var(--font-heading)] text-lg font-bold">
                    Zero-Tracker Architecture
                  </div>
                  <div className="text-xs text-slate-400">
                    Voluntary Connect notes only
                  </div>
                </div>
              </div>

              <div className="relative mt-5 space-y-2 font-[family-name:var(--font-mono)] text-xs">
                {[
                  { k: "AD_PIXELS", v: "0 DETECTED", c: "text-emerald-300" },
                  { k: "TRANSPORT", v: "TLS 1.3 HTTPS", c: "text-cyan-300" },
                  { k: "DATA_RESALE", v: "DISABLED", c: "text-indigo-300" },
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

        {/* 4 Pastel-Glass Metric Pills */}
        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          {PRIVACY_STATS.map((stat) => {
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
      </section>

      {/* Interactive Obsidian Data Lifecycle Bar (Auto-cycling + Pausable) */}
      <section className="relative z-10 mx-auto w-full px-4 pb-10 sm:px-6 lg:px-10">
        <div className="overflow-hidden rounded-[28px] border border-slate-800 bg-[#060813] p-5 text-white shadow-[0_24px_60px_rgba(2,6,23,0.2)] sm:p-7">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-400">
                  INTERACTIVE DATA LIFECYCLE
                </span>
                <button
                  type="button"
                  onClick={() => setIsAutoFlow((v) => !v)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-slate-300 hover:bg-white/[0.12]"
                >
                  {isAutoFlow ? <Pause className="h-2.5 w-2.5" /> : <Play className="h-2.5 w-2.5" />}
                  {isAutoFlow ? "Auto" : "Paused"}
                </button>
              </div>
              <h2 className="mt-1 font-[family-name:var(--font-heading)] text-xl font-bold sm:text-2xl">
                What happens when you send a note?
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {DATA_FLOW_STEPS.map((st, idx) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    setActiveFlow(idx);
                    setIsAutoFlow(false);
                  }}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                    activeFlow === idx
                      ? "bg-white text-slate-950 shadow-sm"
                      : "border border-white/15 bg-white/[0.05] text-slate-300 hover:bg-white/[0.1]"
                  }`}
                >
                  <span className="font-[family-name:var(--font-mono)] text-[10px] opacity-70">
                    {st.step}
                  </span>
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep.id}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="mt-5 grid grid-cols-1 items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5 md:grid-cols-12"
            >
              <div className="flex items-center gap-4 md:col-span-8">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-lg"
                  style={{ backgroundColor: currentStep.color }}
                >
                  <StepIcon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-white">
                    {currentStep.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    {currentStep.desc}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 md:col-span-4 md:justify-end">
                {currentStep.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-medium text-cyan-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Animated Step Progress Rail */}
          <div className="mt-4 grid grid-cols-4 gap-2">
            {DATA_FLOW_STEPS.map((st, idx) => (
              <div
                key={st.id}
                className="h-1 overflow-hidden rounded-full bg-white/10"
              >
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    idx === activeFlow
                      ? "w-full bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400"
                      : idx < activeFlow
                        ? "w-full bg-white/30"
                        : "w-0"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy Pillars Grid */}
      <section className="relative z-10 mx-auto w-full px-4 pb-12 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {PRIVACY_PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.id}
                id={item.id}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`relative overflow-hidden rounded-[26px] border bg-gradient-to-br p-6 shadow-[0_14px_40px_-18px_rgba(15,23,42,0.12)] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_48px_-16px_rgba(79,70,229,0.16)] sm:p-7 ${item.cardBg}`}
              >
                <div
                  aria-hidden
                  className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${item.accent}`}
                />
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent} text-white shadow-sm`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                        Section {item.num}
                      </span>
                      <h2 className="font-[family-name:var(--font-heading)] text-lg font-bold text-slate-950 sm:text-xl">
                        {item.title}
                      </h2>
                    </div>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold ${item.pill}`}
                  >
                    {item.num}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {item.points.map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 rounded-xl border border-white/90 bg-white/80 px-3 py-2 text-xs font-medium leading-relaxed text-slate-700 shadow-2xs sm:text-[13px]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        {/* Quick Interactive Privacy FAQs */}
        <div className="mt-8 rounded-[26px] border border-slate-200/90 bg-white/90 p-6 shadow-sm backdrop-blur-xl sm:p-7">
          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-600">
                Quick Answers
              </span>
              <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-slate-950">
                Common Privacy Questions
              </h3>
            </div>
            <Link
              href="/terms"
              className="text-xs font-semibold text-indigo-600 hover:underline"
            >
              Read Terms →
            </Link>
          </div>
          <div className="mt-4 space-y-2.5">
            {PRIVACY_FAQS.map((faq, idx) => {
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

        {/* Contact Strip with One-Click Copy */}
        <div className="mt-6 rounded-[26px] border border-slate-200/90 bg-white/90 p-6 shadow-sm backdrop-blur-xl sm:flex sm:items-center sm:justify-between sm:p-7">
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-emerald-500 text-white">
              <Mail className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-slate-950">
                Questions or Data Removal?
              </h3>
              <p className="text-sm text-slate-600">
                Email{" "}
                <a
                  href="mailto:support@techsahayata.com"
                  className="font-semibold text-indigo-600 hover:underline"
                >
                  support@techsahayata.com
                </a>{" "}
                anytime for quick removal or clarification.
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-0">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied Email</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
            <Link
              href="/connect"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-slate-800"
            >
              <span>Open Connect</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Dark Obsidian Closing Card */}
      <section className="relative z-10 mx-auto w-full px-4 pb-20 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[30px] border border-slate-800 bg-[#060813] px-6 py-10 text-center text-white shadow-[0_24px_65px_rgba(2,6,23,0.22)] sm:px-10 sm:py-12">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-44 w-[420px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/20 via-emerald-500/20 to-cyan-500/20 blur-3xl"
          />
          <div className="relative z-10 mx-auto max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
              TechSahayata Lab
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight sm:text-3xl">
              Built with clean boundaries.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              Explore the platform showcase or reach out directly via Connect.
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
