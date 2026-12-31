"use client";

import {
  PORTFOLIO_CATEGORIES,
  PRODUCT_PORTFOLIO,
  type PortfolioCategory,
  type PortfolioProduct,
} from "@/app/platforms/productsData";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  CalendarDays,
  Check,
  Dumbbell,
  GitBranch,
  GraduationCap,
  Landmark,
  Layers,
  Plane,
  Search,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Users,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";
import { useProductReducedMotion } from "./useProductReducedMotion";

const ICON_MAP: Record<PortfolioProduct["iconName"], LucideIcon> = {
  ShoppingBag,
  GraduationCap,
  Building2,
  GitBranch,
  Plane,
  Wrench,
  Stethoscope,
  Landmark,
  CalendarDays,
  Users,
  BookOpen,
  Dumbbell,
};

const VISIBLE_PLATFORMS = PRODUCT_PORTFOLIO.filter(
  (p) => p.slug !== "vendorflow"
);

type CardPalette = {
  border: string;
  surface: string;
  hover: string;
  subtitle: string;
  pill: string;
  cta: string;
};

const CARD_PALETTES: CardPalette[] = [
  {
    border: "border-rose-200/85",
    surface:
      "bg-gradient-to-br from-rose-100/85 via-rose-50/70 to-orange-100/75",
    hover: "hover:border-rose-300 hover:shadow-[0_24px_55px_-20px_rgba(244,63,94,0.3)]",
    subtitle: "text-rose-600",
    pill: "border-rose-200/80 bg-rose-50/70 text-rose-700",
    cta: "bg-rose-50 text-rose-700 border-rose-200/80 group-hover:from-rose-500 group-hover:to-orange-500",
  },
  {
    border: "border-indigo-200/85",
    surface:
      "bg-gradient-to-br from-indigo-100/85 via-indigo-50/70 to-violet-100/75",
    hover: "hover:border-indigo-300 hover:shadow-[0_24px_55px_-20px_rgba(99,102,241,0.3)]",
    subtitle: "text-indigo-600",
    pill: "border-indigo-200/80 bg-indigo-50/70 text-indigo-700",
    cta: "bg-indigo-50 text-indigo-700 border-indigo-200/80 group-hover:from-indigo-600 group-hover:to-violet-600",
  },
  {
    border: "border-blue-200/85",
    surface:
      "bg-gradient-to-br from-blue-100/85 via-blue-50/70 to-cyan-100/75",
    hover: "hover:border-blue-300 hover:shadow-[0_24px_55px_-20px_rgba(59,130,246,0.3)]",
    subtitle: "text-blue-600",
    pill: "border-blue-200/80 bg-blue-50/70 text-blue-700",
    cta: "bg-blue-50 text-blue-700 border-blue-200/80 group-hover:from-blue-600 group-hover:to-cyan-500",
  },
  {
    border: "border-teal-200/85",
    surface:
      "bg-gradient-to-br from-teal-100/85 via-teal-50/70 to-emerald-100/75",
    hover: "hover:border-teal-300 hover:shadow-[0_24px_55px_-20px_rgba(20,184,166,0.3)]",
    subtitle: "text-teal-600",
    pill: "border-teal-200/80 bg-teal-50/70 text-teal-700",
    cta: "bg-teal-50 text-teal-700 border-teal-200/80 group-hover:from-teal-500 group-hover:to-emerald-500",
  },
  {
    border: "border-amber-200/85",
    surface:
      "bg-gradient-to-br from-amber-100/85 via-amber-50/70 to-orange-100/75",
    hover: "hover:border-amber-300 hover:shadow-[0_24px_55px_-20px_rgba(245,158,11,0.28)]",
    subtitle: "text-amber-700",
    pill: "border-amber-200/80 bg-amber-50/70 text-amber-800",
    cta: "bg-amber-50 text-amber-800 border-amber-200/80 group-hover:from-amber-500 group-hover:to-orange-500",
  },
  {
    border: "border-emerald-200/85",
    surface:
      "bg-gradient-to-br from-emerald-100/85 via-emerald-50/70 to-cyan-100/75",
    hover: "hover:border-emerald-300 hover:shadow-[0_24px_55px_-20px_rgba(16,185,129,0.3)]",
    subtitle: "text-emerald-700",
    pill: "border-emerald-200/80 bg-emerald-50/70 text-emerald-800",
    cta: "bg-emerald-50 text-emerald-800 border-emerald-200/80 group-hover:from-emerald-500 group-hover:to-teal-500",
  },
  {
    border: "border-violet-200/85",
    surface:
      "bg-gradient-to-br from-violet-100/85 via-violet-50/70 to-fuchsia-100/75",
    hover: "hover:border-violet-300 hover:shadow-[0_24px_55px_-20px_rgba(139,92,246,0.3)]",
    subtitle: "text-violet-700",
    pill: "border-violet-200/80 bg-violet-50/70 text-violet-800",
    cta: "bg-violet-50 text-violet-700 border-violet-200/80 group-hover:from-violet-600 group-hover:to-fuchsia-500",
  },
  {
    border: "border-fuchsia-200/85",
    surface:
      "bg-gradient-to-br from-fuchsia-100/85 via-fuchsia-50/70 to-pink-100/75",
    hover: "hover:border-fuchsia-300 hover:shadow-[0_24px_55px_-20px_rgba(217,70,239,0.28)]",
    subtitle: "text-fuchsia-700",
    pill: "border-fuchsia-200/80 bg-fuchsia-50/70 text-fuchsia-800",
    cta: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200/80 group-hover:from-fuchsia-500 group-hover:to-indigo-600",
  },
  {
    border: "border-cyan-200/85",
    surface:
      "bg-gradient-to-br from-cyan-100/85 via-cyan-50/70 to-sky-100/75",
    hover: "hover:border-cyan-300 hover:shadow-[0_24px_55px_-20px_rgba(6,182,212,0.3)]",
    subtitle: "text-cyan-700",
    pill: "border-cyan-200/80 bg-cyan-50/70 text-cyan-800",
    cta: "bg-cyan-50 text-cyan-700 border-cyan-200/80 group-hover:from-cyan-500 group-hover:to-blue-600",
  },
  {
    border: "border-sky-200/85",
    surface:
      "bg-gradient-to-br from-sky-100/85 via-sky-50/70 to-indigo-100/75",
    hover: "hover:border-sky-300 hover:shadow-[0_24px_55px_-20px_rgba(14,165,233,0.3)]",
    subtitle: "text-sky-700",
    pill: "border-sky-200/80 bg-sky-50/70 text-sky-800",
    cta: "bg-sky-50 text-sky-700 border-sky-200/80 group-hover:from-sky-500 group-hover:to-indigo-600",
  },
];

const TELEMETRY_PRESETS = [
  [58, 74, 88, 70, 94, 82, 90],
  [64, 80, 72, 92, 85, 96, 88],
  [50, 82, 65, 95, 76, 88, 92],
  [72, 60, 86, 78, 91, 74, 95],
] as const;

function PlatformCard({
  platform,
  index,
  reduceMotion,
}: {
  platform: PortfolioProduct;
  index: number;
  reduceMotion: boolean;
}) {
  const Icon = ICON_MAP[platform.iconName] || Layers;
  const palette = CARD_PALETTES[index % CARD_PALETTES.length];
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);
  const rx = useSpring(0, { stiffness: 180, damping: 22 });
  const ry = useSpring(0, { stiffness: 180, damping: 22 });
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mx}px ${my}px, rgba(99, 102, 241, 0.1), transparent 70%)`;

  const onPointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mx.set(x);
    my.set(y);
    ry.set((x / rect.width - 0.5) * 6);
    rx.set(-(y / rect.height - 0.5) * 6);
  };

  const onPointerLeave = () => {
    mx.set(-300);
    my.set(-300);
    rx.set(0);
    ry.set(0);
  };

  const cardNumber = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      layout
      initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduceMotion ? undefined : { opacity: 0, scale: 0.92 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 24,
        delay: index * 0.035,
      }}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      style={{
        rotateX: reduceMotion ? 0 : rx,
        rotateY: reduceMotion ? 0 : ry,
        transformPerspective: 1000,
      }}
      className="h-full"
    >
      <Link
        href={platform.route}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className={`group relative flex h-full flex-col overflow-hidden rounded-[26px] border shadow-2xs ring-1 ring-inset ring-white/80 backdrop-blur-md transition-all duration-200 ${palette.border} ${palette.surface} ${palette.hover}`}
      >
        {/* Soft Colored Corner Glow matching Platform Accent */}
        <div
          aria-hidden
          className={`pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-gradient-to-br opacity-[0.22] blur-2xl transition-opacity duration-300 group-hover:opacity-[0.36] ${platform.accentGradient}`}
        />

        {/* Cursor Spotlight */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlight }}
        />

        {/* Shine Sweep */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/65 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />

        {/* Top Accent Gradient Hairline */}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 top-0 h-[3.5px] bg-gradient-to-r opacity-95 ${platform.accentGradient}`}
        />

        {/* Mini App Window Chrome */}
        <div className="relative z-10 flex items-center justify-between border-b border-slate-900/5 bg-white/55 px-4 py-2 backdrop-blur-sm">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/85" />
            <span className="h-2 w-2 rounded-full bg-amber-400/85" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/85" />
            <span className="ml-1.5 max-w-[140px] truncate font-[family-name:var(--font-mono)] text-[10px] font-semibold text-slate-600">
              /{platform.slug}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 font-[family-name:var(--font-mono)] text-[9px] font-bold text-emerald-700">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            {cardNumber}
          </span>
        </div>

        {/* Seamless Card Body */}
        <div className="relative z-10 flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="flex items-center justify-between gap-3">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md transition-transform duration-300 group-hover:rotate-3 group-hover:scale-110 ${platform.accentGradient}`}
              >
                <Icon className="h-5 w-5" strokeWidth={2} />
              </div>

              <span className="rounded-full border border-white/90 bg-white/85 px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-slate-700 shadow-2xs">
                {platform.category}
              </span>
            </div>

            <h3 className="mt-4 font-[family-name:var(--font-heading)] text-xl font-bold tracking-tight text-slate-950">
              {platform.name}
            </h3>
            <p className={`mt-1 text-xs font-bold ${palette.subtitle}`}>
              {platform.subtitle}
            </p>
            <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600">
              {platform.description}
            </p>

            {/* Compact 2-Tag Highlight Strip */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {platform.features.slice(0, 2).map((feat) => (
                <span
                  key={feat}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/90 bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-slate-700 shadow-2xs"
                >
                  <Check className="h-3 w-3 shrink-0 text-emerald-600" strokeWidth={3} />
                  <span>{feat}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Floating Frosted White Footer Dock */}
          <div className="mt-5 flex items-center justify-between rounded-2xl border border-white/90 bg-white/85 px-3.5 py-2.5 shadow-2xs backdrop-blur-md">
            <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-slate-700">
              <span
                className={`h-2 w-2 rounded-full bg-gradient-to-r ${platform.accentGradient}`}
              />
              {platform.idealFor?.[0] ?? "Cloud Module"}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r px-4 py-1.5 text-xs font-bold text-white shadow-sm transition-all duration-200 group-hover:brightness-110 group-hover:shadow-md ${platform.accentGradient}`}
            >
              <span>Explore</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>

        {/* Subtle Watermark Icon */}
        <Icon
          aria-hidden
          className="pointer-events-none absolute -bottom-3 -right-3 h-24 w-24 text-slate-900/[0.04] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
          strokeWidth={1.4}
        />
      </Link>
    </motion.div>
  );
}

export default function ProductsOverviewClient() {
  const reduceMotion = useProductReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | PortfolioCategory
  >("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activePreviewIdx, setActivePreviewIdx] = useState<number>(0);
  const [previewPaused, setPreviewPaused] = useState<boolean>(false);

  useEffect(() => {
    if (reduceMotion || previewPaused || VISIBLE_PLATFORMS.length <= 1) return;
    const timer = setInterval(() => {
      setActivePreviewIdx((prev) => (prev + 1) % VISIBLE_PLATFORMS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [reduceMotion, previewPaused]);

  const activePreview =
    VISIBLE_PLATFORMS[activePreviewIdx] ?? VISIBLE_PLATFORMS[0];
  const ActivePreviewIcon = ICON_MAP[activePreview.iconName] || Layers;
  const activeBars =
    TELEMETRY_PRESETS[activePreviewIdx % TELEMETRY_PRESETS.length];

  const filteredPlatforms = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return VISIBLE_PLATFORMS.filter((platform) => {
      const matchesCategory =
        selectedCategory === "All" || platform.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        platform.name.toLowerCase().includes(query) ||
        platform.subtitle.toLowerCase().includes(query) ||
        platform.description.toLowerCase().includes(query) ||
        platform.category.toLowerCase().includes(query) ||
        platform.features.some((f) => f.toLowerCase().includes(query))
      );
    });
  }, [selectedCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: VISIBLE_PLATFORMS.length };
    for (const p of VISIBLE_PLATFORMS) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, []);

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
        className="pointer-events-none absolute -right-24 -top-24 h-[520px] w-[660px] rounded-full bg-gradient-to-tr from-blue-500/18 via-indigo-500/15 to-cyan-400/18 blur-3xl"
      />

      {/* ==================== SPLIT HERO (5/7) ==================== */}
      <section className="relative z-10 pb-8 pt-8 sm:pb-10 sm:pt-12">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column (5 cols): Headline + Integrated Search & Filter */}
            <div className="lg:col-span-5">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 rounded-full border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-white to-cyan-50/90 px-4 py-1.5 shadow-sm"
              >
                <span className="h-2 w-2 animate-pulse rounded-full bg-indigo-600 shadow-[0_0_8px_#4f46e5]" />
                <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-slate-800">
                  Personal Tech Lab · Platform Showcase
                </span>
              </motion.div>

              <motion.h1
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="mt-4 font-[family-name:var(--font-heading)] text-4xl font-bold tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-[3.3rem] lg:leading-[1.05]"
              >
                Modular platforms
                <br />
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                  engineered with AI.
                </span>
              </motion.h1>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="mt-3.5 max-w-lg text-[15px] font-medium leading-relaxed text-slate-600 sm:text-base"
              >
                Full-stack cloud systems spanning HR, education, travel,
                healthcare, events, and Voice AI automation.
              </motion.p>

              {/* Integrated Search Input */}
              <div className="relative mt-6 max-w-md">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search platforms, AI, or features..."
                  aria-label="Search platforms or features"
                  className="w-full rounded-2xl border border-slate-200/90 bg-white/95 py-3 pl-10 pr-9 text-sm font-medium text-slate-900 placeholder-slate-400 shadow-2xs transition-all focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/12"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-800"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Sliding Spring Category Pills */}
              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                {PORTFOLIO_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  const count = categoryCounts[category] || 0;

                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      aria-pressed={active}
                      className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors duration-150 ${
                        active
                          ? "text-white"
                          : "border border-slate-200/90 bg-white/90 text-slate-700 hover:border-indigo-300 hover:text-indigo-700"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="platform-category-pill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 shadow-sm"
                        />
                      )}
                      <span className="relative z-10">{category}</span>
                      <span
                        className={`relative z-10 rounded-full px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] leading-none ${
                          active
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

            {/* Right Column (7 cols): Auto-Cycling All-Platforms Obsidian Preview Deck */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              onMouseEnter={() => setPreviewPaused(true)}
              onMouseLeave={() => setPreviewPaused(false)}
              className="lg:col-span-7"
            >
              <div className="relative overflow-hidden rounded-[28px] border border-slate-800/90 bg-[#060813] text-white shadow-[0_32px_90px_-24px_rgba(6,8,19,0.58)]">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-indigo-500/20 blur-3xl"
                />

                {/* Top Chrome & Cycling Controls */}
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0b1020]/90 px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="hidden items-center gap-1.5 sm:flex">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    </div>
                    <button
                      type="button"
                      onClick={() => setPreviewPaused((prev) => !prev)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-emerald-300 transition-colors hover:border-emerald-400/50 hover:bg-emerald-500/20"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          previewPaused
                            ? "bg-amber-400"
                            : "animate-pulse bg-emerald-400"
                        }`}
                      />
                      {previewPaused ? "Paused (Click to Play)" : "Auto-Showcase"}
                    </button>
                  </div>

                  {/* Smooth 3.5s Countdown Progress Line */}
                  {!reduceMotion && !previewPaused && (
                    <motion.span
                      key={`progress-${activePreviewIdx}`}
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 3.5, ease: "linear" }}
                      className="pointer-events-none absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-indigo-500 via-blue-400 to-cyan-400"
                    />
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActivePreviewIdx(
                          (prev) =>
                            (prev - 1 + VISIBLE_PLATFORMS.length) %
                            VISIBLE_PLATFORMS.length
                        )
                      }
                      aria-label="Previous platform"
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-slate-300">
                      {String(activePreviewIdx + 1).padStart(2, "0")} /{" "}
                      {String(VISIBLE_PLATFORMS.length).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setActivePreviewIdx(
                          (prev) => (prev + 1) % VISIBLE_PLATFORMS.length
                        )
                      }
                      aria-label="Next platform"
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Live Cycling Platform Body */}
                <div className="relative z-10 p-6 sm:p-7">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePreview.slug}
                      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                          <div
                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${activePreview.accentGradient}`}
                          >
                            <ActivePreviewIcon className="h-5 w-5" />
                          </div>
                          <div>
                            <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-300">
                              {activePreview.category}
                            </span>
                            <h2 className="mt-0.5 font-[family-name:var(--font-heading)] text-xl font-bold text-white sm:text-2xl">
                              {activePreview.name}
                            </h2>
                            <p className="mt-0.5 text-xs font-medium text-slate-400">
                              {activePreview.subtitle}
                            </p>
                          </div>
                        </div>

                        <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-emerald-300">
                          {activePreview.idealFor?.[0] ?? "Cloud Suite"}
                        </span>
                      </div>

                      {/* Rotating Internal Preview Layouts per Platform */}
                      {activePreviewIdx % 3 === 0 && (
                        <div className="grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:grid-cols-12">
                          <div className="space-y-2 sm:col-span-7">
                            <span className="block font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                              Execution Pipeline
                            </span>
                            {activePreview.features.slice(0, 3).map((feat, fIdx) => (
                              <div
                                key={feat}
                                className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0b1020]/90 px-3 py-2"
                              >
                                <span
                                  className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-gradient-to-br font-[family-name:var(--font-mono)] text-[10px] font-bold text-white ${activePreview.accentGradient}`}
                                >
                                  0{fIdx + 1}
                                </span>
                                <span className="truncate text-xs font-semibold text-slate-100">
                                  {feat}
                                </span>
                              </div>
                            ))}
                          </div>
                          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0b1020]/90 p-3.5 sm:col-span-5">
                            <div className="flex items-center justify-between">
                              <span className="font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-wider text-cyan-300">
                                Cloud Sync
                              </span>
                              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                            </div>
                            <div className="my-3 flex h-12 items-end gap-1.5">
                              {activeBars.map((h, i) => (
                                <motion.div
                                  key={`${activePreview.slug}-b-${i}`}
                                  initial={reduceMotion ? undefined : { height: 0 }}
                                  animate={{ height: `${h}%` }}
                                  transition={{ duration: 0.45, delay: i * 0.04 }}
                                  className={`flex-1 rounded-t bg-gradient-to-t ${activePreview.accentGradient}`}
                                />
                              ))}
                            </div>
                            <p className="font-[family-name:var(--font-mono)] text-[10px] text-emerald-300">
                              99.9% Uptime · Ready
                            </p>
                          </div>
                        </div>
                      )}

                      {activePreviewIdx % 3 === 1 && (
                        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                          <div className="mb-3 flex items-center justify-between">
                            <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                              Modular Capabilities
                            </span>
                            <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-emerald-300">
                              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                              Active Suite
                            </span>
                          </div>

                          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                            {activePreview.features.slice(0, 3).map((feat, fIdx) => (
                              <motion.div
                                key={feat}
                                initial={
                                  reduceMotion ? undefined : { opacity: 0, y: 6 }
                                }
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.25, delay: fIdx * 0.08 }}
                                className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0b1020]/90 p-3"
                              >
                                <div className="flex items-center justify-between">
                                  <span
                                    className={`inline-flex h-5 w-5 items-center justify-center rounded-md bg-gradient-to-br font-[family-name:var(--font-mono)] text-[10px] font-bold text-white ${activePreview.accentGradient}`}
                                  >
                                    0{fIdx + 1}
                                  </span>
                                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                                </div>
                                <p className="mt-2 line-clamp-2 text-xs font-semibold leading-snug text-slate-100">
                                  {feat}
                                </p>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      )}

                      {activePreviewIdx % 3 === 2 && (
                        <div className="rounded-2xl border border-white/10 bg-[#0b1020]/90 p-4">
                          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
                            <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.14em] text-cyan-300">
                              System Stream · {activePreview.slug}
                            </span>
                            <span className="font-[family-name:var(--font-mono)] text-[10px] text-emerald-300">
                              ● All Checks Passing
                            </span>
                          </div>
                          <div className="space-y-2">
                            {activePreview.features.slice(0, 3).map((feat, fIdx) => (
                              <div
                                key={feat}
                                className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-3.5 py-2"
                              >
                                <span className="truncate text-xs font-medium text-slate-200">
                                  {feat}
                                </span>
                                <span className="shrink-0 rounded-full bg-emerald-500/15 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[9px] font-semibold text-emerald-300">
                                  {fIdx === 0 ? "Synced" : fIdx === 1 ? "Live" : "Active"}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Description & CTA */}
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <p className="max-w-md text-xs leading-relaxed text-slate-400">
                          {activePreview.description}
                        </p>

                        <Link
                          href={activePreview.route}
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r ${activePreview.accentGradient} px-5 py-2.5 text-xs font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5`}
                        >
                          <span>Inspect Platform</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Sleek 10-Platform Mini Icon Dock */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {VISIBLE_PLATFORMS.map((p, idx) => {
                        const DockIcon = ICON_MAP[p.iconName] || Layers;
                        const isActive = idx === activePreviewIdx;
                        return (
                          <button
                            key={p.slug}
                            type="button"
                            onClick={() => setActivePreviewIdx(idx)}
                            aria-label={`Preview ${p.name}`}
                            title={p.name}
                            className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border transition-all duration-200 ${
                              isActive
                                ? `scale-110 border-transparent bg-gradient-to-br ${p.accentGradient} text-white shadow-md`
                                : "border-white/10 bg-white/[0.04] text-slate-400 hover:border-white/25 hover:bg-white/10 hover:text-white"
                            }`}
                          >
                            <DockIcon className="h-3.5 w-3.5" />
                          </button>
                        );
                      })}
                    </div>

                    <span className="font-[family-name:var(--font-mono)] text-[10px] font-medium text-slate-500">
                      Click any icon
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================== PLATFORMS GRID ==================== */}
      <section
        id="platforms-grid"
        className="relative z-10 pb-16 pt-2 sm:pb-24 sm:pt-4"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          {filteredPlatforms.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredPlatforms.map((platform, index) => (
                  <PlatformCard
                    key={platform.slug}
                    platform={platform}
                    index={index}
                    reduceMotion={reduceMotion}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="mt-4 rounded-3xl border border-dashed border-slate-300 bg-white/90 px-6 py-12 text-center">
              <p className="text-sm font-semibold text-slate-700">
                No platforms matched &ldquo;{searchQuery}&rdquo; in{" "}
                {selectedCategory}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-indigo-600 px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-indigo-700"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
