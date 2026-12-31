"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronRight,
  Clock,
  Cloud,
  Cpu,
  Database,
  Globe,
  ScanText,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import SectionHeading from "../../common/SectionHeading";
import { TOOLSAHAYATA_ARCHITECTURE_PILLARS } from "./toolsahayataData";

const archLayers = [
  {
    id: "01",
    label: "Frontend & Local Engine",
    nodes: [
      {
        title: "Next.js 16 Utility Workspace",
        detail:
          "60+ tools across 12 categories with dark mode, global search, and live preview drawers.",
        icon: Globe,
      },
      {
        title: "Client-Side Privacy Processing",
        detail:
          "Local execution for Base64/Binary, QR codes, Regex, formatters, AES crypto & ONNX BG removal.",
        icon: ShieldCheck,
      },
    ],
  },
  {
    id: "02",
    label: "Node, Python & AI Core",
    nodes: [
      {
        title: "Express REST + SSE API Server",
        detail:
          "Streams real-time PDF conversion progress, handles JWT auth, tasks, buckets & workflows.",
        icon: Cpu,
      },
      {
        title: "Python pdf2docx + LibreOffice",
        detail:
          "Reconstructs layouts, compresses embedded DOCX images, and generates inline PDF previews.",
        icon: Database,
      },
      {
        title: "AI OCR & Document Q&A",
        detail:
          "Extracts paragraphs, tables, engine7 fields & words with natural-language Q&A.",
        icon: ScanText,
      },
    ],
  },
  {
    id: "03",
    label: "Storage & Automation",
    nodes: [
      {
        title: "MongoDB & Cloudinary Storage",
        detail:
          "Stores saved workflows, Kanban tasks, attachments & QR file share batches reliably.",
        icon: Cloud,
      },
      {
        title: "Scheduled Cron Jobs",
        detail:
          "Hourly cleanup deletes expired QR shares; daily 00:01 UTC cron promotes due Future tasks.",
        icon: Clock,
      },
    ],
  },
];

export default function ToolSahayataArchitectureAndStack() {
  const [activePillarTitle, setActivePillarTitle] = useState(
    TOOLSAHAYATA_ARCHITECTURE_PILLARS[0].title
  );
  const reduceMotion = useReducedMotion();

  const selectedPillar =
    TOOLSAHAYATA_ARCHITECTURE_PILLARS.find(
      (p) => p.title === activePillarTitle
    ) || TOOLSAHAYATA_ARCHITECTURE_PILLARS[0];

  return (
    <section
      id="architecture"
      className="relative w-full scroll-mt-20 overflow-hidden bg-gradient-to-b from-[#040b1e] via-[#081533] to-[#050c1d] px-3.5 py-10 text-white sm:px-5 sm:py-14 md:px-6 lg:px-8 lg:py-14 xl:px-10"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(148, 163, 184, 0.45) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[580px] -translate-x-1/2 rounded-full bg-sky-500/15 blur-[110px]"
      />
      {!reduceMotion && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {[
            { text: "PDF", x: "6%", y: "16%", delay: 0 },
            { text: "OCR", x: "92%", y: "20%", delay: 0.7 },
            { text: "QR", x: "88%", y: "74%", delay: 1.3 },
          ].map((bit) => (
            <motion.span
              key={bit.text}
              animate={{ opacity: [0.18, 0.45, 0.18], y: [0, -8, 0] }}
              transition={{
                duration: 4.5,
                delay: bit.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ left: bit.x, top: bit.y }}
              className="absolute font-mono text-sm font-bold text-sky-300"
            >
              {bit.text}
            </motion.span>
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        <div className="mb-8 border-b border-white/10 pb-6 sm:mb-10">
          <SectionHeading
            size="compact"
            theme="dark"
            eyebrow="Architecture & Tech Stack"
            title="Hybrid Architecture Engineered for"
            highlight="Speed & Privacy."
            description="Client-side browser utilities, Node/Express SSE APIs, Python document engines, AI OCR, Cloudinary, and automated cron jobs working as one."
          />
        </div>

        {/* 3-Layer Schematic */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[1fr_auto_1.25fr_auto_1fr] lg:items-start lg:gap-0">
          {archLayers.map((layer, layerIdx) => (
            <div key={layer.id} className="contents">
              <div className="relative">
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-sky-400">
                    {layer.id}
                  </span>
                  <span className="h-px w-4 bg-sky-400/40" />
                  <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-blue-100/80">
                    {layer.label}
                  </h3>
                </div>

                <div className="relative space-y-4 pl-0 before:absolute before:bottom-3 before:left-[17px] before:top-3 before:w-px before:bg-gradient-to-b before:from-sky-400/40 before:via-white/15 before:to-transparent sm:space-y-5 sm:before:left-[19px]">
                  {layer.nodes.map((node, nodeIdx) => {
                    const Icon = node.icon;
                    return (
                      <motion.div
                        key={node.title}
                        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{
                          duration: 0.35,
                          delay: layerIdx * 0.1 + nodeIdx * 0.06,
                        }}
                        className="group relative flex items-start gap-3.5 rounded-xl py-1 pr-2 transition-colors hover:bg-white/[0.03] sm:gap-4"
                      >
                        <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sky-400/30 bg-[#081533] text-sky-300 shadow-[0_0_20px_-4px_rgba(56,189,248,0.35)] transition-all duration-200 group-hover:scale-105 group-hover:border-sky-300 group-hover:text-white sm:h-10 sm:w-10">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 pt-0.5">
                          <h4 className="text-sm font-bold text-white transition-colors group-hover:text-sky-200">
                            {node.title}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-blue-100/65">
                            {node.detail}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {layerIdx < archLayers.length - 1 && (
                <div
                  aria-hidden
                  className="hidden lg:flex lg:flex-col lg:items-center lg:justify-center lg:px-5 lg:pt-14"
                >
                  <div className="relative flex w-14 items-center">
                    <span className="h-px w-full bg-gradient-to-r from-sky-400/20 via-sky-400/60 to-sky-400/20" />
                    {!reduceMotion && (
                      <motion.span
                        animate={{ x: [0, 44], opacity: [0, 1, 0] }}
                        transition={{
                          duration: 1.8,
                          repeat: Infinity,
                          repeatDelay: 0.6,
                          delay: layerIdx * 0.5,
                          ease: "easeInOut",
                        }}
                        className="absolute left-0 h-1.5 w-3 rounded-full bg-sky-300 blur-[1px]"
                      />
                    )}
                    <ChevronRight className="-ml-1.5 h-4 w-4 shrink-0 text-sky-400/80" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Hairline Pillars Strip */}
        <div className="mt-8 border-t border-white/10 pt-5 sm:mt-10 sm:pt-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
            <div
              role="tablist"
              aria-label="Architecture Pillars"
              className="flex flex-wrap gap-x-4 gap-y-2 lg:max-w-3xl lg:gap-x-5"
            >
              {TOOLSAHAYATA_ARCHITECTURE_PILLARS.map((pillar) => {
                const isActive = pillar.title === activePillarTitle;
                return (
                  <button
                    key={pillar.title}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActivePillarTitle(pillar.title)}
                    className={`relative shrink-0 pb-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? "text-sky-300"
                        : "text-blue-100/55 hover:text-blue-100/90"
                    }`}
                  >
                    {pillar.title}
                    {isActive && (
                      <motion.span
                        layoutId="tsArchPillarUnderline"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 400, damping: 32 }
                        }
                        className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-sky-400"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="min-h-[44px] lg:max-w-md lg:border-l lg:border-white/10 lg:pl-6">
              <AnimatePresence mode="wait">
                <motion.p
                  key={selectedPillar.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="text-xs leading-relaxed text-blue-100/85 sm:text-sm"
                >
                  <span className="font-semibold text-white">
                    {selectedPillar.title}:
                  </span>{" "}
                  {selectedPillar.description}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
