"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Layers, Sparkles } from "lucide-react";
import { Fredoka } from "next/font/google";
import { useState } from "react";
import SectionHeading from "../../common/SectionHeading";
import { ToolSahayataMediaFrame } from "./ToolSahayataLiveMockups";
import {
  TOOLSAHAYATA_DEEP_SECTIONS,
  TOOL_DIRECTORY_CATEGORIES,
  type ToolSahayataDeepSection,
} from "./toolsahayataData";

const headingFont = Fredoka({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const ACCENT_MAP: Record<
  ToolSahayataDeepSection["accent"],
  { pill: string; checkBg: string; checkText: string; tag: string; stat: string }
> = {
  blue: {
    pill: "border-blue-200 bg-blue-50 text-blue-700",
    checkBg: "bg-blue-100",
    checkText: "text-blue-600",
    tag: "border-blue-100 bg-blue-50/70 text-blue-700",
    stat: "from-blue-600 to-sky-500",
  },
  sky: {
    pill: "border-sky-200 bg-sky-50 text-sky-700",
    checkBg: "bg-sky-100",
    checkText: "text-sky-600",
    tag: "border-sky-100 bg-sky-50/70 text-sky-700",
    stat: "from-sky-500 to-cyan-500",
  },
  indigo: {
    pill: "border-indigo-200 bg-indigo-50 text-indigo-700",
    checkBg: "bg-indigo-100",
    checkText: "text-indigo-600",
    tag: "border-indigo-100 bg-indigo-50/70 text-indigo-700",
    stat: "from-indigo-600 to-blue-500",
  },
  emerald: {
    pill: "border-emerald-200 bg-emerald-50 text-emerald-700",
    checkBg: "bg-emerald-100",
    checkText: "text-emerald-600",
    tag: "border-emerald-100 bg-emerald-50/70 text-emerald-700",
    stat: "from-emerald-500 to-teal-500",
  },
  amber: {
    pill: "border-amber-200 bg-amber-50 text-amber-800",
    checkBg: "bg-amber-100",
    checkText: "text-amber-700",
    tag: "border-amber-200/70 bg-amber-50/70 text-amber-800",
    stat: "from-amber-500 to-orange-500",
  },
  cyan: {
    pill: "border-cyan-200 bg-cyan-50 text-cyan-800",
    checkBg: "bg-cyan-100",
    checkText: "text-cyan-700",
    tag: "border-cyan-200/70 bg-cyan-50/70 text-cyan-800",
    stat: "from-cyan-500 to-blue-600",
  },
  rose: {
    pill: "border-rose-200 bg-rose-50 text-rose-700",
    checkBg: "bg-rose-100",
    checkText: "text-rose-600",
    tag: "border-rose-100 bg-rose-50/70 text-rose-700",
    stat: "from-rose-500 to-orange-500",
  },
};

function FeatureShowcaseRow({
  section,
  index,
}: {
  section: ToolSahayataDeepSection;
  index: number;
}) {
  const [imgIdx, setImgIdx] = useState(0);
  const reduceMotion = useReducedMotion();
  const isReversed = index % 2 === 1;
  const accent = ACCENT_MAP[section.accent];
  const currentImg = section.images[imgIdx] ?? section.images[0];

  return (
    <motion.article
      id={section.id}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
      className="grid grid-cols-1 items-center gap-7 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_18px_50px_-24px_rgba(15,23,42,0.14)] sm:p-7 lg:grid-cols-12 lg:gap-10 lg:p-9"
    >
      {/* Text Column */}
      <div
        className={`lg:col-span-5 ${isReversed ? "lg:order-2" : "lg:order-1"}`}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wider sm:text-[11px] ${accent.pill}`}
          >
            <Sparkles className="h-3 w-3" />
            {section.eyebrow}
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-bold text-slate-600 sm:text-[11px]">
            {section.badge}
          </span>
        </div>

        <h3
          className={`${headingFont.className} mt-3.5 text-xl font-bold leading-[1.15] tracking-tight text-slate-900 sm:text-2xl lg:text-[26px]`}
        >
          {section.title}{" "}
          <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-indigo-600 bg-clip-text text-transparent">
            {section.highlight}
          </span>
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {section.description}
        </p>

        <ul className="mt-4 space-y-2">
          {section.capabilities.map((cap) => (
            <li key={cap} className="flex items-start gap-2.5">
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${accent.checkBg} ${accent.checkText}`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
              </span>
              <span className="text-xs font-medium leading-relaxed text-slate-700 sm:text-[13px]">
                {cap}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {section.techTags.map((tag) => (
            <span
              key={tag}
              className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${accent.tag}`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Image Showcase Column */}
      <div
        className={`relative lg:col-span-7 ${
          isReversed ? "lg:order-1" : "lg:order-2"
        }`}
      >
        <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-950/95 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.32)]">
          {/* Browser Chrome Header */}
          <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-slate-900 px-3.5 py-2 sm:px-4">
            <div className="flex min-w-0 items-center gap-1.5">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-rose-400" />
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400" />
              <span className="ml-2 truncate font-mono text-[10px] text-sky-200/75 sm:text-[11px]">
                {currentImg.routeLabel}
              </span>
            </div>

            <span
              className={`shrink-0 rounded-full bg-gradient-to-r px-2.5 py-0.5 text-[10px] font-bold text-white shadow-xs ${accent.stat}`}
            >
              {section.statValue} · {section.statLabel}
            </span>
          </div>

          {/* Crisp Screenshot / Live UI Mockup */}
          <ToolSahayataMediaFrame item={currentImg} />

          {/* Switcher if multiple screenshots exist */}
          {section.images.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5 border-t border-white/10 bg-slate-900/95 px-3.5 py-2">
              <span className="mr-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Screens:
              </span>
              {section.images.map((img, i) => (
                <button
                  key={img.label}
                  type="button"
                  onClick={() => setImgIdx(i)}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                    imgIdx === i
                      ? "bg-gradient-to-r from-blue-600 to-sky-500 text-white"
                      : "bg-white/[0.08] text-blue-100/75 hover:bg-white/[0.15] hover:text-white"
                  }`}
                >
                  {img.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function ToolSahayataFeatureSections() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? TOOL_DIRECTORY_CATEGORIES
      : TOOL_DIRECTORY_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <>
      {/* DEDICATED SECTION PER FEATURE WITH PROPER IMAGES */}
      <section
        id="feature-deep-dive"
        className="relative w-full scroll-mt-20 overflow-hidden bg-gradient-to-b from-[#fffdfa] via-[#f5f9ff] to-[#fffdfa] px-3.5 py-10 sm:px-5 sm:py-14 md:px-6 lg:px-8 lg:py-16 xl:px-10"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -right-24 top-20 h-80 w-80 rounded-full bg-sky-200/30 blur-[110px]" />
          <div className="absolute -left-24 bottom-20 h-80 w-80 rounded-full bg-amber-200/25 blur-[110px]" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px]">
          <div className="mx-auto mb-8 max-w-3xl sm:mb-12">
            <SectionHeading
              size="compact"
              eyebrow="Feature-by-Feature Deep Dive"
              title="Every Core Module."
              highlight="Dedicated & Visual."
              description="Explore dedicated sections for each major pillar of ToolSahayata — complete with real product interfaces and exact technical capabilities."
            />
          </div>

          <div className="space-y-6 sm:space-y-8">
            {TOOLSAHAYATA_DEEP_SECTIONS.map((section, idx) => (
              <FeatureShowcaseRow
                key={section.id}
                section={section}
                index={idx}
              />
            ))}
          </div>
        </div>
      </section>

      {/* COMPLETE TOOL DIRECTORY (ALL 60+ TOOLS ACROSS CATEGORIES) */}
      <section
        id="tool-directory"
        className="relative w-full scroll-mt-20 overflow-hidden bg-white px-3.5 py-10 sm:px-5 sm:py-14 md:px-6 lg:px-8 lg:py-16 xl:px-10"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="mx-auto mb-7 max-w-3xl sm:mb-9">
            <SectionHeading
              size="compact"
              eyebrow="Complete Tool Directory"
              title="60+ Built-In Utilities Across"
              highlight="Every Workflow."
              description="Browse every category available inside ToolSahayata — from PDF editing and AI OCR to binary encoding, visualization, and resume building."
            />
          </div>

          {/* Filter Pills */}
          <div className="mb-6 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                selectedCategory === "all"
                  ? "bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-sm"
                  : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-300"
              }`}
            >
              All Categories ({TOOL_DIRECTORY_CATEGORIES.length})
            </button>
            {TOOL_DIRECTORY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                  selectedCategory === cat.id
                    ? "bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-sm"
                    : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-300"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Category Cards Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCategories.map((cat) => (
              <div
                key={cat.id}
                className="flex flex-col rounded-2xl border border-slate-200/90 bg-slate-50/60 p-5 transition-all hover:border-blue-300 hover:bg-white hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                      <Layers className="h-4 w-4" />
                    </span>
                    <h3 className="text-sm font-bold text-slate-900">
                      {cat.name}
                    </h3>
                  </div>
                  <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold text-blue-700">
                    {cat.count} tools
                  </span>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-slate-500">
                  {cat.summary}
                </p>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {cat.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
