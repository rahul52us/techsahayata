"use client";

import {
  ABOUT_LAB_HERO,
  LAB_METRICS,
  LAB_PILLARS,
  LAB_PRINCIPLES,
  LabPrinciple,
} from "@/app/about/aboutData";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Cpu,
  Globe,
  Heart,
  Layers,
  Lightbulb,
  MessageCircle,
  Shield,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const PRINCIPLE_ICON_MAP: Record<LabPrinciple["iconName"], React.ElementType> = {
  lightbulb: Lightbulb,
  code: Code2,
  shield: Shield,
  zap: Zap,
  heart: Heart,
  layers: Layers,
};

const CARD_PALETTES = [
  {
    border: "border-indigo-200/85",
    surface:
      "bg-gradient-to-br from-indigo-100/75 via-white/90 to-violet-100/65",
    glow: "bg-indigo-400/25",
    hover:
      "hover:border-indigo-300 hover:shadow-[0_24px_60px_-18px_rgba(99,102,241,0.28)]",
    tag: "text-indigo-600",
    gradient: "from-indigo-600 via-blue-600 to-violet-600",
  },
  {
    border: "border-cyan-200/85",
    surface:
      "bg-gradient-to-br from-cyan-100/75 via-white/90 to-sky-100/65",
    glow: "bg-cyan-400/25",
    hover:
      "hover:border-cyan-300 hover:shadow-[0_24px_60px_-18px_rgba(6,182,212,0.28)]",
    tag: "text-cyan-600",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    border: "border-emerald-200/85",
    surface:
      "bg-gradient-to-br from-emerald-100/75 via-white/90 to-teal-100/65",
    glow: "bg-emerald-400/25",
    hover:
      "hover:border-emerald-300 hover:shadow-[0_24px_60px_-18px_rgba(16,185,129,0.28)]",
    tag: "text-emerald-600",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    border: "border-rose-200/85",
    surface:
      "bg-gradient-to-br from-rose-100/75 via-white/90 to-orange-100/65",
    glow: "bg-rose-400/25",
    hover:
      "hover:border-rose-300 hover:shadow-[0_24px_60px_-18px_rgba(244,63,94,0.26)]",
    tag: "text-rose-600",
    gradient: "from-rose-500 to-orange-500",
  },
  {
    border: "border-violet-200/85",
    surface:
      "bg-gradient-to-br from-violet-100/75 via-white/90 to-fuchsia-100/65",
    glow: "bg-violet-400/25",
    hover:
      "hover:border-violet-300 hover:shadow-[0_24px_60px_-18px_rgba(139,92,246,0.28)]",
    tag: "text-violet-600",
    gradient: "from-violet-600 to-fuchsia-500",
  },
  {
    border: "border-amber-200/85",
    surface:
      "bg-gradient-to-br from-amber-100/75 via-white/90 to-orange-100/65",
    glow: "bg-amber-400/25",
    hover:
      "hover:border-amber-300 hover:shadow-[0_24px_60px_-18px_rgba(245,158,11,0.26)]",
    tag: "text-amber-600",
    gradient: "from-amber-500 to-orange-500",
  },
];

const ORBIT_NODES = [
  {
    id: "nextjs",
    title: "Next.js & React",
    shortLabel: "Frontend",
    category: "INTERFACE LAYER",
    description:
      "App Router architecture with server-rendered speed, clean routing, and responsive layouts across all devices.",
    stats: [
      { label: "SPEED", value: "Edge SSR" },
      { label: "ROUTING", value: "App Router" },
      { label: "UI", value: "Responsive" },
    ],
    icon: Globe,
    color: "from-cyan-500 to-blue-600",
    glow: "shadow-[0_0_24px_rgba(34,211,238,0.55)]",
    angleDeg: -90,
  },
  {
    id: "typescript",
    title: "Strict TypeScript",
    shortLabel: "Type Safety",
    category: "RELIABILITY",
    description:
      "End-to-end typed schemas and props across every platform, ensuring clean refactoring and zero runtime surprises.",
    stats: [
      { label: "SAFETY", value: "Strict Mode" },
      { label: "CONTRACTS", value: "Typed APIs" },
      { label: "DX", value: "Zero Guess" },
    ],
    icon: Code2,
    color: "from-indigo-500 to-violet-600",
    glow: "shadow-[0_0_24px_rgba(99,102,241,0.55)]",
    angleDeg: -30,
  },
  {
    id: "motion",
    title: "Tailwind & Motion",
    shortLabel: "Motion Craft",
    category: "EXPERIENCE",
    description:
      "Spring-driven Framer Motion transitions, 3D hover tilt, and pastel-glass tokens that keep every screen alive.",
    stats: [
      { label: "PHYSICS", value: "60fps Spring" },
      { label: "THEME", value: "Light + Dark" },
      { label: "A11Y", value: "Reduced Motion" },
    ],
    icon: Sparkles,
    color: "from-violet-500 to-fuchsia-500",
    glow: "shadow-[0_0_24px_rgba(168,85,247,0.55)]",
    angleDeg: 30,
  },
  {
    id: "apis",
    title: "Modular Cloud APIs",
    shortLabel: "Backend",
    category: "SYSTEM CORE",
    description:
      "Multi-tenant backend workflows with role-based permissions, clean state sync, and structured audit trails.",
    stats: [
      { label: "ACCESS", value: "Role-Based" },
      { label: "ISOLATION", value: "Multi-Tenant" },
      { label: "SYNC", value: "Real-Time" },
    ],
    icon: Terminal,
    color: "from-emerald-500 to-teal-600",
    glow: "shadow-[0_0_24px_rgba(16,185,129,0.55)]",
    angleDeg: 90,
  },
  {
    id: "ai",
    title: "Applied AI & Voice",
    shortLabel: "Applied AI",
    category: "INTELLIGENCE",
    description:
      "Practical AI helpers—face verification attendance, voice AI agents, and smart PDF tools—built for real workflows.",
    stats: [
      { label: "VOICE", value: "Automated" },
      { label: "VISION", value: "Liveness AI" },
      { label: "DOCS", value: "Smart PDF" },
    ],
    icon: Cpu,
    color: "from-amber-500 to-orange-500",
    glow: "shadow-[0_0_24px_rgba(245,158,11,0.55)]",
    angleDeg: 150,
  },
  {
    id: "security",
    title: "Privacy & Edge Scale",
    shortLabel: "Cloud Edge",
    category: "FOUNDATION",
    description:
      "Clean data boundaries, encrypted transport, and resilient edge deployments engineered for dependable uptime.",
    stats: [
      { label: "PRIVACY", value: "Scoped Data" },
      { label: "UPTIME", value: "Cloud Ready" },
      { label: "BUILD", value: "Modular" },
    ],
    icon: Shield,
    color: "from-rose-500 to-pink-600",
    glow: "shadow-[0_0_24px_rgba(244,63,94,0.55)]",
    angleDeg: 210,
  },
];

const STACK_GROUPS = [
  {
    id: "frontend",
    label: "Frontend & Motion",
    summary: "Fast, accessible interfaces with smooth spring physics.",
    items: [
      {
        name: "Next.js",
        role: "App Router & SSR",
        detail: "Server-first routing & fast page transitions.",
      },
      {
        name: "React",
        role: "Modular UI",
        detail: "Composable, state-driven interface blocks.",
      },
      {
        name: "TypeScript",
        role: "Strict Safety",
        detail: "End-to-end typed models & zero guesswork.",
      },
      {
        name: "Tailwind & Motion",
        role: "Design & Physics",
        detail: "Crisp design tokens with 60fps spring animations.",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend & APIs",
    summary: "Modular multi-tenant APIs, auth, and event-driven services.",
    items: [
      {
        name: "Node.js",
        role: "Async Runtime",
        detail: "High-throughput REST services & workers.",
      },
      {
        name: "Express / NestJS",
        role: "API Architecture",
        detail: "Structured controllers, middleware & validation.",
      },
      {
        name: "Webhooks & REST",
        role: "Event Sync",
        detail: "Reliable integrations & real-time callbacks.",
      },
      {
        name: "JWT & OAuth 2.0",
        role: "Role-Based Auth",
        detail: "Scoped permissions across teams & workspaces.",
      },
    ],
  },
  {
    id: "databases",
    label: "Databases & Storage",
    summary: "Relational, document & caching layers.",
    items: [
      {
        name: "PostgreSQL & MySQL",
        role: "Relational DBs",
        detail: "ACID-compliant schemas for multi-tenant systems.",
      },
      {
        name: "MongoDB",
        role: "Document Store",
        detail: "Flexible JSON collections for dynamic payloads.",
      },
      {
        name: "Redis",
        role: "Cache & Queues",
        detail: "Sub-millisecond caching & rate-limiting.",
      },
      {
        name: "Prisma & Cloudinary",
        role: "ORM & Media CDN",
        detail: "Type-safe queries plus optimized image/video delivery.",
      },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    summary: "CI/CD pipelines & resilient edge hosting.",
    items: [
      {
        name: "Vercel & Edge",
        role: "Global Hosting",
        detail: "Instant preview deployments & edge routing.",
      },
      {
        name: "Docker",
        role: "Containers",
        detail: "Consistent isolated builds across environments.",
      },
      {
        name: "AWS & Linux",
        role: "Cloud Infra",
        detail: "S3 storage, EC2 instances & managed services.",
      },
      {
        name: "Git & CI/CD",
        role: "Automation",
        detail: "Type checks, lint gates & automated releases.",
      },
    ],
  },
  {
    id: "ai",
    label: "AI & Automation",
    summary: "Voice agents, face auth & doc utilities.",
    items: [
      {
        name: "Voice AI Agents",
        role: "Call Workflows",
        detail: "Automated inbound & outbound voice pipelines.",
      },
      {
        name: "Face Liveness AI",
        role: "Attendance Auth",
        detail: "Fast anti-spoof verification for daily check-ins.",
      },
      {
        name: "LLM & Prompt Flows",
        role: "Smart Assistants",
        detail: "Context-aware summaries & structured outputs.",
      },
      {
        name: "PDF & Doc Tools",
        role: "Doc Processing",
        detail: "Merge, split, and smart document utilities.",
      },
    ],
  },
];

function PrincipleCard({
  item,
  index,
  reduceMotion,
}: {
  item: LabPrinciple;
  index: number;
  reduceMotion: boolean;
}) {
  const palette = CARD_PALETTES[index % CARD_PALETTES.length];
  const Icon = PRINCIPLE_ICON_MAP[item.iconName];
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);
  const rx = useSpring(0, { stiffness: 180, damping: 22 });
  const ry = useSpring(0, { stiffness: 180, damping: 22 });
  const spotlight = useMotionTemplate`radial-gradient(260px circle at ${mx}px ${my}px, rgba(99, 102, 241, 0.12), transparent 70%)`;

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mx.set(x);
    my.set(y);
    ry.set((x / rect.width - 0.5) * 5);
    rx.set(-(y / rect.height - 0.5) * 5);
  };

  const onPointerLeave = () => {
    mx.set(-300);
    my.set(-300);
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 24,
        delay: (index % 3) * 0.06,
      }}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      style={{
        rotateX: reduceMotion ? 0 : rx,
        rotateY: reduceMotion ? 0 : ry,
        transformPerspective: 1000,
      }}
      className="h-full"
    >
      <div
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] border p-6 shadow-2xs ring-1 ring-inset ring-white/95 backdrop-blur-md transition-all duration-300 ${palette.border} ${palette.surface} ${palette.hover}`}
      >
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r opacity-90 ${palette.gradient}`}
        />
        <div
          aria-hidden
          className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-55 blur-3xl transition-opacity duration-300 group-hover:opacity-95 ${palette.glow}`}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlight }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-sm transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3 ${palette.gradient}`}
            >
              <Icon className="h-5 w-5" />
            </div>
            <span
              className={`font-[family-name:var(--font-mono)] text-xs font-bold ${palette.tag}`}
            >
              {item.number}
            </span>
          </div>

          <h3 className="mt-5 font-[family-name:var(--font-heading)] text-lg font-bold tracking-tight text-slate-950">
            {item.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            {item.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function AboutPageClient() {
  const reduceMotion = useReducedMotion() ?? false;
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [deckPaused, setDeckPaused] = useState(false);
  const [inspectedTech, setInspectedTech] = useState(
    STACK_GROUPS[0].items[0]
  );
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [orbitPaused, setOrbitPaused] = useState(false);

  useEffect(() => {
    if (reduceMotion || orbitPaused) return;
    const timer = setInterval(() => {
      setActiveStepIdx((prev) => (prev + 1) % ORBIT_NODES.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [reduceMotion, orbitPaused]);

  const activeOrbit = ORBIT_NODES[activeStepIdx] ?? ORBIT_NODES[0];

  useEffect(() => {
    if (reduceMotion || deckPaused || LAB_PILLARS.length <= 1) return;
    const timer = setInterval(() => {
      setActivePillarIdx((prev) => (prev + 1) % LAB_PILLARS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [reduceMotion, deckPaused]);

  const activePillar = LAB_PILLARS[activePillarIdx] ?? LAB_PILLARS[0];

  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-gradient-to-b from-white via-white to-indigo-50/35 text-slate-950">
      {/* Continuous 48px Architectural Grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:48px_48px] opacity-35"
      />

      {/* Breathing Ambient Mesh Auras */}
      <motion.div
        aria-hidden
        animate={
          reduceMotion
            ? undefined
            : { scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-24 -top-24 h-[520px] w-[660px] rounded-full bg-gradient-to-tr from-blue-500/20 via-indigo-500/18 to-cyan-400/20 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={
          reduceMotion
            ? undefined
            : { scale: [1.05, 1, 1.05], opacity: [0.45, 0.8, 0.45] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-32 top-80 h-[440px] w-[520px] rounded-full bg-gradient-to-br from-emerald-400/15 via-cyan-400/12 to-violet-500/15 blur-3xl"
      />

      {/* ==================== SPLIT HERO (5/7) ==================== */}
      <section className="relative z-10 pb-10 pt-8 sm:pb-12 sm:pt-12">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column (5 cols) */}
            <div className="lg:col-span-5">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 rounded-full border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-white to-cyan-50/90 px-4 py-1.5 shadow-sm"
              >
                <span className="h-2 w-2 animate-pulse rounded-full bg-indigo-600 shadow-[0_0_8px_#4f46e5]" />
                <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-slate-800">
                  {ABOUT_LAB_HERO.eyebrow}
                </span>
              </motion.div>

              <motion.h1
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="mt-4 font-[family-name:var(--font-heading)] text-4xl font-bold tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]"
              >
                {ABOUT_LAB_HERO.headlineTop}
                <br />
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                  {ABOUT_LAB_HERO.headlineHighlight}
                </span>
              </motion.h1>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="mt-3.5 max-w-lg text-[15px] font-medium leading-relaxed text-slate-600 sm:text-base"
              >
                {ABOUT_LAB_HERO.description}
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.14 }}
                className="mt-6 flex flex-wrap items-center gap-3"
              >
                <Link
                  href={ABOUT_LAB_HERO.primaryCta.href}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 px-5 py-2.5 text-xs font-bold text-white shadow-md transition-transform hover:-translate-y-0.5"
                >
                  <span>{ABOUT_LAB_HERO.primaryCta.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={ABOUT_LAB_HERO.secondaryCta.href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/95 px-5 py-2.5 text-xs font-bold text-slate-800 shadow-2xs transition-all hover:border-indigo-300 hover:text-indigo-700"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>{ABOUT_LAB_HERO.secondaryCta.label}</span>
                </Link>
              </motion.div>

              {/* 3 Compact Highlight Chips */}
              <div className="mt-6 grid max-w-md grid-cols-3 gap-2.5">
                {ABOUT_LAB_HERO.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-slate-200/80 bg-white/85 px-3 py-2.5 shadow-2xs backdrop-blur-sm"
                  >
                    <p className="font-[family-name:var(--font-mono)] text-[9.5px] font-semibold uppercase tracking-wider text-slate-400">
                      {item.label}
                    </p>
                    <p className="mt-0.5 truncate font-[family-name:var(--font-heading)] text-xs font-bold text-slate-900">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column (7 cols): Interactive Auto-Cycling Obsidian Lab Deck */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              onMouseEnter={() => setDeckPaused(true)}
              onMouseLeave={() => setDeckPaused(false)}
              className="lg:col-span-7"
            >
              <div className="relative overflow-hidden rounded-[28px] border border-slate-800/90 bg-[#060813] text-white shadow-[0_32px_90px_-24px_rgba(6,8,19,0.58)]">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-indigo-500/20 blur-3xl"
                />

                {/* Top Chrome Bar */}
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0b1020]/95 px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="hidden items-center gap-1.5 sm:flex">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    </div>
                    <button
                      type="button"
                      onClick={() => setDeckPaused((prev) => !prev)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-emerald-300 transition-colors hover:border-emerald-400/50 hover:bg-emerald-500/20"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          deckPaused
                            ? "bg-amber-400"
                            : "animate-pulse bg-emerald-400"
                        }`}
                      />
                      {deckPaused ? "Paused" : "Lab Focus"}
                    </button>
                  </div>

                  {/* Interactive Pillar Switcher Tabs */}
                  <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-0.5">
                    {LAB_PILLARS.map((pillar, idx) => {
                      const active = idx === activePillarIdx;
                      return (
                        <button
                          key={pillar.id}
                          type="button"
                          onClick={() => setActivePillarIdx(idx)}
                          className={`relative cursor-pointer rounded-full px-2.5 py-1 text-[10.5px] font-semibold transition-colors ${
                            active
                              ? "text-white"
                              : "text-slate-400 hover:text-white"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="about-lab-pillar"
                              transition={{
                                type: "spring",
                                stiffness: 360,
                                damping: 28,
                              }}
                              className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                            />
                          )}
                          <span className="relative z-10">
                            {pillar.tabLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="hidden items-center gap-1.5 sm:flex">
                    <button
                      type="button"
                      onClick={() =>
                        setActivePillarIdx(
                          (prev) =>
                            (prev - 1 + LAB_PILLARS.length) % LAB_PILLARS.length
                        )
                      }
                      aria-label="Previous pillar"
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActivePillarIdx(
                          (prev) => (prev + 1) % LAB_PILLARS.length
                        )
                      }
                      aria-label="Next pillar"
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {!reduceMotion && !deckPaused && (
                    <motion.span
                      key={`about-progress-${activePillarIdx}`}
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 4.5, ease: "linear" }}
                      className="pointer-events-none absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-indigo-500 via-blue-400 to-cyan-400"
                    />
                  )}
                </div>

                {/* Live Cycling Lab Pillar Body */}
                <div className="relative z-10 p-6 sm:p-7">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePillar.id}
                      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="max-w-lg">
                          <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-300">
                            {activePillar.eyebrow}
                          </span>
                          <h2 className="mt-1.5 font-[family-name:var(--font-heading)] text-xl font-bold leading-snug text-white sm:text-2xl">
                            {activePillar.title}
                          </h2>
                          <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-[13.5px]">
                            {activePillar.description}
                          </p>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-right">
                          <span className="block font-[family-name:var(--font-mono)] text-[9.5px] uppercase tracking-wider text-slate-400">
                            {activePillar.metricLabel}
                          </span>
                          <span className="font-[family-name:var(--font-heading)] text-lg font-extrabold text-cyan-300">
                            {activePillar.metricValue}
                          </span>
                        </div>
                      </div>

                      {/* Animated Signal Telemetry Bars */}
                      <div className="flex h-11 items-end gap-1.5 rounded-2xl border border-white/10 bg-[#0b1020]/90 px-4 py-2.5">
                        {[42, 74, 58, 92, 66, 84, 50, 78, 62, 88].map(
                          (pct, barIdx) => (
                            <motion.div
                              key={`${activePillar.id}-bar-${barIdx}`}
                              initial={{ height: "20%" }}
                              animate={
                                reduceMotion
                                  ? { height: `${pct}%` }
                                  : {
                                      height: [
                                        `${Math.max(24, pct - 18)}%`,
                                        `${pct}%`,
                                        `${Math.max(24, pct - 12)}%`,
                                      ],
                                    }
                              }
                              transition={{
                                duration: 2.2,
                                repeat: Infinity,
                                delay: barIdx * 0.1,
                                ease: "easeInOut",
                              }}
                              className="flex-1 rounded-full bg-gradient-to-t from-indigo-600 via-blue-500 to-cyan-400"
                            />
                          )
                        )}
                      </div>

                      <div className="grid grid-cols-1 gap-2.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                        {activePillar.points.map((pt, pIdx) => (
                          <motion.div
                            key={pt}
                            initial={
                              reduceMotion ? false : { opacity: 0, x: -6 }
                            }
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.2, delay: pIdx * 0.06 }}
                            className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0b1020]/90 px-3.5 py-2.5"
                          >
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 text-white">
                              <Check className="h-3 w-3" />
                            </span>
                            <span className="text-xs font-semibold text-slate-100 sm:text-[13px]">
                              {pt}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================== LAB METRICS STRIP ==================== */}
      <section className="relative z-10 py-6 sm:py-8">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LAB_METRICS.map((metric, idx) => {
              const pal = CARD_PALETTES[idx % CARD_PALETTES.length];
              const MetricIcon = [Layers, Globe, Sparkles, Zap][idx % 4];
              return (
                <motion.div
                  key={metric.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 24,
                    delay: idx * 0.06,
                  }}
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] border p-5 shadow-2xs ring-1 ring-inset ring-white/95 backdrop-blur-md transition-all ${pal.border} ${pal.surface} ${pal.hover}`}
                >
                  <div
                    aria-hidden
                    className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r opacity-90 ${pal.gradient}`}
                  />
                  <div className="flex items-start justify-between gap-3">
                    <p
                      className={`bg-gradient-to-r bg-clip-text font-[family-name:var(--font-heading)] text-3xl font-extrabold tracking-tight text-transparent ${pal.gradient}`}
                    >
                      {metric.value}
                    </p>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3 ${pal.gradient}`}
                    >
                      <MetricIcon className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="mt-3">
                    <p className="font-[family-name:var(--font-heading)] text-sm font-bold text-slate-950">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-slate-600">
                      {metric.sublabel}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== ASYMMETRIC BENTO STACK MATRIX ==================== */}
      <section className="relative z-10 py-8 sm:py-10">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-indigo-600">
                <span className="h-2 w-2 rounded-full bg-indigo-600" />
                Full-Stack &amp; Database Matrix
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                Every layer behind the lab, at a glance.
              </h2>
            </div>
            <span className="font-[family-name:var(--font-mono)] text-xs font-medium text-slate-500">
              Frontend · APIs · Databases · Cloud · AI
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {STACK_GROUPS.map((group, idx) => {
              const pal = CARD_PALETTES[idx % CARD_PALETTES.length];
              const GroupIcon = [Code2, Terminal, Layers, Globe, Cpu][idx % 5];
              const spanClass = idx < 2 ? "lg:col-span-6" : "lg:col-span-4";
              return (
                <motion.div
                  key={group.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    type: "spring",
                    stiffness: 250,
                    damping: 24,
                    delay: idx * 0.06,
                  }}
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-[26px] border p-6 shadow-2xs ring-1 ring-inset ring-white/95 backdrop-blur-md transition-all ${spanClass} ${pal.border} ${pal.surface} ${pal.hover}`}
                >
                  <div
                    aria-hidden
                    className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r opacity-90 ${pal.gradient}`}
                  />
                  <div
                    aria-hidden
                    className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-50 blur-3xl transition-opacity duration-300 group-hover:opacity-90 ${pal.glow}`}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3 ${pal.gradient}`}
                        >
                          <GroupIcon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-[family-name:var(--font-heading)] text-base font-bold text-slate-950">
                            {group.label}
                          </h3>
                          <p className="line-clamp-1 text-xs text-slate-500">
                            {group.summary}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-full bg-white/90 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-bold shadow-2xs ${pal.tag}`}
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-2.5">
                      {group.items.map((tech) => {
                        const isInspected = inspectedTech.name === tech.name;
                        return (
                          <button
                            key={tech.name}
                            type="button"
                            onMouseEnter={() => setInspectedTech(tech)}
                            onClick={() => setInspectedTech(tech)}
                            className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left shadow-2xs transition-all ${
                              isInspected
                                ? `${pal.border} bg-white ring-2 ring-indigo-500/20`
                                : "border-white/90 bg-white/85 hover:border-indigo-200 hover:bg-white"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1.5">
                              <p className="truncate font-[family-name:var(--font-heading)] text-xs font-bold text-slate-950">
                                {tech.name}
                              </p>
                              <span
                                className={`h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r ${pal.gradient} ${
                                  isInspected ? "opacity-100" : "opacity-50"
                                }`}
                              />
                            </div>
                            <p
                              className={`mt-0.5 truncate font-[family-name:var(--font-mono)] text-[9.5px] font-semibold ${pal.tag}`}
                            >
                              {tech.role}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Interactive Obsidian Tech Inspector Console */}
          <div className="relative mt-5 overflow-hidden rounded-2xl border border-slate-800/90 bg-[#060813] px-5 py-4 text-white shadow-[0_18px_45px_-18px_rgba(6,8,19,0.5)]">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-indigo-500 via-cyan-400 to-blue-500"
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={inspectedTech.name}
                  initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="flex flex-wrap items-center gap-2.5"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10.5px] font-bold text-cyan-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
                    {inspectedTech.name}
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-slate-400">
                    [{inspectedTech.role}]
                  </span>
                  <span className="text-slate-600">→</span>
                  <p className="text-xs font-medium text-slate-200 sm:text-[13px]">
                    {inspectedTech.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
              <span className="hidden font-[family-name:var(--font-mono)] text-[10px] text-slate-500 sm:inline">
                STACK.INSPECT · Hover any chip
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== HOME-STYLE ANGLED OBSIDIAN WORKFLOW BAND ==================== */}
      <section className="relative z-10 my-6 overflow-hidden bg-[#060813] text-white">
        {/* Top Angled Glowing Horizon */}
        <div className="relative w-full bg-white">
          <svg
            aria-hidden
            viewBox="0 0 1440 64"
            preserveAspectRatio="none"
            className="block h-10 w-full sm:h-14"
          >
            <defs>
              <linearGradient
                id="aboutWorkflowTopHorizon"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <polygon points="0,54 1440,8 1440,64 0,64" fill="#060813" />
            <line
              x1="0"
              y1="54"
              x2="1440"
              y2="8"
              stroke="url(#aboutWorkflowTopHorizon)"
              strokeWidth="2"
            />
          </svg>
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:48px_48px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-[580px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-indigo-500/15 via-cyan-500/15 to-violet-500/15 blur-3xl"
        />

        <div
          onMouseEnter={() => setOrbitPaused(true)}
          onMouseLeave={() => setOrbitPaused(false)}
          className="relative z-10 mx-auto max-w-[1380px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
        >
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
                Connected Engineering Core
              </span>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                One modular stack{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  powering every build.
                </span>
              </h2>
            </div>
            <span className="font-[family-name:var(--font-mono)] text-xs text-slate-400">
              Click any node to inspect
            </span>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Interactive Constellation Mesh / Circuit Graph */}
            <div className="relative mx-auto h-[360px] w-full max-w-[460px] rounded-[26px] border border-white/10 bg-[#0b1020]/70 p-4 shadow-inner sm:h-[390px] lg:col-span-6">
              {/* Subtle Mesh Dot Grid */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[26px] bg-[radial-gradient(rgba(148,163,184,0.16)_1px,transparent_1px)] bg-[size:20px_20px]"
              />

              {/* Constellation SVG Edges */}
              <svg
                aria-hidden
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                {(() => {
                  const coords = [
                    { x: 24, y: 20 },
                    { x: 76, y: 20 },
                    { x: 18, y: 52 },
                    { x: 82, y: 52 },
                    { x: 28, y: 82 },
                    { x: 72, y: 82 },
                  ];
                  const edges: [number, number][] = [
                    [0, 1],
                    [0, 2],
                    [1, 3],
                    [2, 3],
                    [2, 4],
                    [3, 5],
                    [4, 5],
                    [0, 3],
                    [1, 2],
                  ];
                  return edges.map(([a, b]) => {
                    const p1 = coords[a];
                    const p2 = coords[b];
                    const isConnected =
                      a === activeStepIdx || b === activeStepIdx;
                    return isConnected ? (
                      <motion.line
                        key={`${a}-${b}`}
                        x1={p1.x}
                        y1={p1.y}
                        x2={p2.x}
                        y2={p2.y}
                        stroke="#38bdf8"
                        strokeWidth="0.65"
                        strokeDasharray="2.5 2.5"
                        animate={
                          reduceMotion
                            ? undefined
                            : { strokeDashoffset: [0, -10] }
                        }
                        transition={{
                          duration: 1.2,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                    ) : (
                      <line
                        key={`${a}-${b}`}
                        x1={p1.x}
                        y1={p1.y}
                        x2={p2.x}
                        y2={p2.y}
                        stroke="rgba(255,255,255,0.09)"
                        strokeWidth="0.4"
                      />
                    );
                  });
                })()}
              </svg>

              {/* 6 Interactive Constellation Nodes */}
              {[
                { left: "24%", top: "20%" },
                { left: "76%", top: "20%" },
                { left: "18%", top: "52%" },
                { left: "82%", top: "52%" },
                { left: "28%", top: "82%" },
                { left: "72%", top: "82%" },
              ].map((pos, idx) => {
                const node = ORBIT_NODES[idx];
                if (!node) return null;
                const Icon = node.icon;
                const isActive = idx === activeStepIdx;
                return (
                  <div
                    key={node.id}
                    style={{ left: pos.left, top: pos.top }}
                    className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                  >
                    <motion.button
                      type="button"
                      onClick={() => setActiveStepIdx(idx)}
                      whileHover={reduceMotion ? undefined : { scale: 1.1 }}
                      className="group flex cursor-pointer flex-col items-center"
                    >
                      <span
                        className={`relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border transition-all duration-300 sm:h-14 sm:w-14 ${
                          isActive
                            ? `border-white/50 bg-gradient-to-br ${node.color} text-white ${node.glow}`
                            : "border-white/15 bg-[#060813]/95 text-slate-200 hover:border-cyan-400/60 hover:text-white"
                        }`}
                      >
                        {!isActive && (
                          <span
                            aria-hidden
                            className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-20 transition-opacity group-hover:opacity-45 ${node.color}`}
                          />
                        )}
                        <Icon className="relative z-10 h-5 w-5" />
                      </span>
                      <span
                        className={`mt-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold transition-colors ${
                          isActive
                            ? "bg-white/15 text-white shadow-sm"
                            : "bg-[#060813]/70 text-slate-400 group-hover:text-slate-100"
                        }`}
                      >
                        {node.shortLabel}
                      </span>
                    </motion.button>
                  </div>
                );
              })}
            </div>

            {/* Right: Live Lab Node Inspector Card */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[26px] border border-white/15 bg-white/[0.04] p-6 backdrop-blur-md sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-slate-400">
                    LAB.NODE // 0{activeStepIdx + 1}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveStepIdx(
                          (prev) =>
                            (prev - 1 + ORBIT_NODES.length) % ORBIT_NODES.length
                        )
                      }
                      aria-label="Previous node"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-slate-300">
                      {activeStepIdx + 1} / {ORBIT_NODES.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveStepIdx(
                          (prev) => (prev + 1) % ORBIT_NODES.length
                        )
                      }
                      aria-label="Next node"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeOrbit.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="mt-5"
                  >
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-wider text-white ${activeOrbit.color}`}
                    >
                      {activeOrbit.category}
                    </span>

                    <h3 className="mt-4 font-[family-name:var(--font-heading)] text-2xl font-bold text-white sm:text-3xl">
                      {activeOrbit.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {activeOrbit.description}
                    </p>

                    <div className="mt-6 grid grid-cols-3 gap-2.5">
                      {activeOrbit.stats.map((st) => (
                        <div
                          key={st.label}
                          className="rounded-xl border border-white/10 bg-[#0b1020]/90 p-3"
                        >
                          <span className="block font-[family-name:var(--font-mono)] text-[9.5px] uppercase tracking-wider text-slate-400">
                            {st.label}
                          </span>
                          <span className="mt-1 block font-[family-name:var(--font-heading)] text-xs font-bold text-cyan-300 sm:text-sm">
                            {st.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <Link
                    href="/platforms"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 px-4 py-2 text-xs font-bold text-white shadow-md transition-transform hover:-translate-y-0.5"
                  >
                    <span>Explore Platforms</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setOrbitPaused((p) => !p)}
                    className="inline-flex cursor-pointer items-center gap-1.5 font-[family-name:var(--font-mono)] text-[11px] text-slate-400 hover:text-white"
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        orbitPaused
                          ? "bg-amber-400"
                          : "animate-pulse bg-emerald-400"
                      }`}
                    />
                    {orbitPaused ? "Paused" : "Auto-cycling"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Angled Glowing Horizon */}
        <div className="relative w-full bg-white">
          <svg
            aria-hidden
            viewBox="0 0 1440 64"
            preserveAspectRatio="none"
            className="block h-10 w-full sm:h-14"
          >
            <polygon points="0,0 1440,0 1440,10 0,56" fill="#060813" />
            <line
              x1="0"
              y1="56"
              x2="1440"
              y2="10"
              stroke="url(#aboutWorkflowTopHorizon)"
              strokeWidth="2"
            />
          </svg>
        </div>
      </section>

      {/* ==================== CORE PRINCIPLES GRID ==================== */}
      <section className="relative z-10 pb-14 pt-6 sm:pb-18 sm:pt-8">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-indigo-600">
                <span className="h-2 w-2 rounded-full bg-indigo-600" />
                Engineering Principles
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                How every build is crafted.
              </h2>
            </div>
            <span className="font-[family-name:var(--font-mono)] text-xs font-medium text-slate-500">
              Clarity · Modularity · Speed
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {LAB_PRINCIPLES.map((item, index) => (
              <PrincipleCard
                key={item.id}
                item={item}
                index={index}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>

          {/* Closing Showcase Card (Home Obsidian #060813 Theme) */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="relative mt-12 overflow-hidden rounded-[28px] border border-slate-800/90 bg-[#060813] p-6 text-white shadow-[0_28px_80px_-24px_rgba(6,8,19,0.55)] sm:p-8 lg:px-10"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-blue-500/30 via-cyan-400 to-violet-500/30"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-indigo-500/18 via-cyan-500/18 to-violet-500/18 blur-3xl"
            />

            <div className="relative z-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 font-[family-name:var(--font-mono)] text-[10.5px] font-semibold uppercase tracking-wider text-cyan-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
                  Personal Tech Lab · Showcase
                </span>
                <h3 className="mt-3 font-[family-name:var(--font-heading)] text-xl font-bold tracking-tight text-white sm:text-2xl">
                  Explore the live platforms and web builds.
                </h3>
                <p className="mt-1.5 max-w-xl text-sm text-slate-300">
                  Browse interactive website previews or drop a quick note in
                  Connect.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <Link
                  href="/platforms/websites"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-bold text-white backdrop-blur-md transition-all hover:border-white/35 hover:bg-white/10"
                >
                  Explore Websites
                </Link>
                <Link
                  href="/connect"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 px-5 py-2.5 text-xs font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Connect in Chat</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
