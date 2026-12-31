"use client";

import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Fingerprint,
  Globe,
  Layers,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const FAQS = [
  {
    q: "What systems are featured in TechSahayata?",
    a: "A unified collection of full-stack cloud platforms—spanning HRMS & Payroll, School & Dental ERP, Travel CRM, Gym Management, Baethak Events, BusinessSahayata, and ToolSahayata.",
  },
  {
    q: "How are Voice AI and Face Verification used?",
    a: "Attendance and access modules use AI Face Verification with liveness detection for touchless check-ins, while conversational Voice AI handles automated reminders and booking confirmations.",
  },
  {
    q: "What's inside the Web & UI Showcase?",
    a: "Alongside full-stack cloud platforms, the showcase features responsive Next.js websites, interactive dashboards, and modern UI systems built across Health, EdTech, Travel, and SaaS.",
  },
  {
    q: "How are these platforms architected?",
    a: "Every project is engineered with clean modular code, role-based access control, automated PDF & WhatsApp pipelines, and real-time analytics dashboards.",
  },
  {
    q: "How are security, access, and cloud sync handled?",
    a: "Each system implements role-based access control (RBAC), encrypted cloud storage, automated backups, and sub-second API sync across modules.",
  },
];

const FAQ_META = [
  {
    tag: "PLATFORMS",
    href: "/platforms",
    cta: "Explore All Platforms",
    color: "#6366f1",
    accent: "from-indigo-500 to-blue-600",
    chips: ["HRMS & School ERP", "Travel & Dental", "Baethak Events"],
    icon: Building2,
  },
  {
    tag: "VOICE & FACE AI",
    href: "/platforms/hrms-portal",
    cta: "See AI Modules",
    color: "#a855f7",
    accent: "from-violet-600 to-fuchsia-500",
    chips: ["Liveness Detection", "24/7 Voice Calls", "Auto Check-In"],
    icon: Fingerprint,
  },
  {
    tag: "WEB SYSTEMS",
    href: "/platforms/websites",
    cta: "Open Web Showcase",
    color: "#06b6d4",
    accent: "from-cyan-500 to-blue-500",
    chips: ["Next.js App Router", "Framer Motion", "Responsive UI"],
    icon: Globe,
  },
  {
    tag: "ARCHITECTURE",
    href: "/about",
    cta: "About TechSahayata",
    color: "#10b981",
    accent: "from-emerald-500 to-teal-600",
    chips: ["Modular Code", "PDF & WhatsApp Sync", "Cloud Analytics"],
    icon: Layers,
  },
  {
    tag: "SECURITY & CLOUD",
    href: "/platforms/workflow-approval-management",
    cta: "See BusinessSahayata",
    color: "#38bdf8",
    accent: "from-sky-500 to-indigo-600",
    chips: ["Role-Based Access", "Encrypted Backups", "Real-Time Sync"],
    icon: ShieldCheck,
  },
];

export default function ContactFaqSpotlight() {
  const [openFaq, setOpenFaq] = useState<number>(0);

  const faqMx = useMotionValue(-300);
  const faqMy = useMotionValue(-300);
  const faqRx = useSpring(0, { stiffness: 160, damping: 22 });
  const faqRy = useSpring(0, { stiffness: 160, damping: 22 });
  const faqGlow = useMotionTemplate`radial-gradient(360px circle at ${faqMx}px ${faqMy}px, rgba(99, 102, 241, 0.16), transparent 65%)`;

  const activeIdx = openFaq;
  const activeFaq = FAQS[activeIdx] ?? FAQS[0];
  const activeMeta = FAQ_META[activeIdx] ?? FAQ_META[0];
  const ActiveMetaIcon = activeMeta.icon;

  return (
    <section className="relative overflow-hidden pb-14 pt-4 sm:pb-16 sm:pt-6">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-12 h-72 w-96 rounded-full bg-gradient-to-tr from-indigo-500/15 via-violet-500/10 to-cyan-400/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3.5 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-indigo-700 shadow-xs">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-indigo-600" />
              FAQ · Architecture Guide
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-[2.65rem]">
              Answers on how it{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
                all works.
              </span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Pick any topic below to explore the platforms, AI modules, and web
              architecture in detail.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 p-1.5 shadow-sm backdrop-blur-md">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              5 Topics
            </span>
            <Link
              href="/platforms/websites"
              className="rounded-full px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950"
            >
              Web Showcase
            </Link>
            <a
              href="#contact-form"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
            >
              Ask in Chat ↑
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* LEFT: Interactive Question Selector */}
          <div className="flex flex-col justify-center gap-2 lg:col-span-5">
            {FAQS.map((item, idx) => {
              const meta = FAQ_META[idx] ?? FAQ_META[0];
              const MetaIcon = meta.icon;
              const isSelected = idx === activeIdx;

              return (
                <button
                  key={item.q}
                  type="button"
                  onClick={() => setOpenFaq(idx)}
                  className={`group relative flex cursor-pointer items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all duration-200 ${
                    isSelected
                      ? "border-indigo-300 bg-white shadow-lg shadow-indigo-950/10"
                      : "border-slate-200/90 bg-white/85 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-white hover:shadow-md"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="contact-faq-spotlight-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className={`absolute inset-y-2.5 left-0 w-1 rounded-r-full bg-gradient-to-b ${meta.accent}`}
                    />
                  )}
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all ${
                      isSelected
                        ? `bg-gradient-to-br ${meta.accent} text-white shadow-md`
                        : "bg-slate-100 text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600"
                    }`}
                  >
                    <MetaIcon size={17} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <span
                      className="block font-[family-name:var(--font-mono)] text-[9px] font-semibold uppercase tracking-widest"
                      style={{ color: isSelected ? meta.color : "#64748b" }}
                    >
                      0{idx + 1} · {meta.tag}
                    </span>
                    <span className="mt-0.5 block font-[family-name:var(--font-heading)] text-sm font-bold leading-snug text-slate-950 sm:text-[15px]">
                      {item.q}
                    </span>
                  </div>
                  <ArrowRight
                    size={15}
                    className={`shrink-0 transition-all ${
                      isSelected
                        ? "translate-x-0 text-indigo-600 opacity-100"
                        : "-translate-x-1 text-slate-400 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* RIGHT: Dark Obsidian Spotlight Answer Stage */}
          <div className="lg:col-span-7">
            <motion.div
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - r.left;
                const y = e.clientY - r.top;
                faqMx.set(x);
                faqMy.set(y);
                faqRy.set((x / r.width - 0.5) * 6);
                faqRx.set(-(y / r.height - 0.5) * 6);
              }}
              onPointerLeave={() => {
                faqMx.set(-300);
                faqMy.set(-300);
                faqRx.set(0);
                faqRy.set(0);
              }}
              className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-800 bg-[#080c18] p-7 text-white shadow-2xl sm:p-9"
              style={{
                rotateX: faqRx,
                rotateY: faqRy,
                transformPerspective: 1100,
                boxShadow: `0 28px 80px -24px ${activeMeta.color}45`,
              }}
            >
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{ background: faqGlow }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_85%_85%_at_70%_20%,#000_30%,transparent_100%)]"
              />
              <motion.div
                aria-hidden
                animate={{ scale: [1, 1.12, 1], opacity: [0.2, 0.34, 0.2] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl transition-colors duration-500"
                style={{ backgroundColor: activeMeta.color }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                style={{
                  background: `linear-gradient(90deg, transparent, ${activeMeta.color}, transparent)`,
                }}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFaq.q}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="relative z-10 flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-slate-950"
                        style={{ backgroundColor: activeMeta.color }}
                      >
                        <ActiveMetaIcon size={12} />
                        {activeMeta.tag}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenFaq(
                              (activeIdx - 1 + FAQS.length) % FAQS.length
                            )
                          }
                          aria-label="Previous question"
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-xs text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
                        >
                          ←
                        </button>
                        <span className="whitespace-nowrap font-[family-name:var(--font-mono)] text-xs text-slate-400">
                          0{activeIdx + 1} / 0{FAQS.length}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenFaq((activeIdx + 1) % FAQS.length)
                          }
                          aria-label="Next question"
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-xs text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
                        >
                          →
                        </button>
                      </div>
                    </div>

                    <h3 className="mt-5 font-[family-name:var(--font-heading)] text-2xl font-bold leading-snug text-white sm:text-[1.75rem]">
                      {activeFaq.q}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {activeFaq.a}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {activeMeta.chips.map((chip, chipIdx) => (
                        <motion.span
                          key={chip}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.25,
                            delay: 0.06 * chipIdx,
                          }}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-slate-200"
                        >
                          <CheckCircle2
                            size={12}
                            style={{ color: activeMeta.color }}
                          />
                          {chip}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <Link
                      href={activeMeta.href}
                      className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${activeMeta.accent} px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5`}
                    >
                      {activeMeta.cta}
                      <ArrowUpRight size={15} />
                    </Link>
                    <div className="flex items-center gap-2">
                      {FAQS.map((f, dotIdx) => (
                        <button
                          key={f.q}
                          type="button"
                          onClick={() => setOpenFaq(dotIdx)}
                          aria-label={`View question ${dotIdx + 1}`}
                          className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                            dotIdx === activeIdx
                              ? "w-6 bg-white"
                              : "w-2 bg-white/25 hover:bg-white/50"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
