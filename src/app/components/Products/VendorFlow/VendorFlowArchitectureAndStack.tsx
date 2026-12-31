"use client";

import { VENDORFLOW_ARCHITECTURE_PILLARS } from "@/app/platforms/productsData";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronRight,
  Database,
  FileArchive,
  History,
  Inbox,
  Lock,
  Sparkles,
  UserCheck,
  Webhook,
} from "lucide-react";
import { Fredoka } from "next/font/google";
import { useState } from "react";
import SectionHeading from "../../common/SectionHeading";

const heroFont = Fredoka({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const archLayers = [
  {
    id: "01",
    label: "Ingestion & Channels",
    nodes: [
      {
        title: "Vendor Self-Service Portal",
        detail:
          "Secure invitation links for external onboarding & compliance forms.",
        icon: UserCheck,
      },
      {
        title: "Company Email Integrations",
        detail:
          "Org-specific IMAP/SMTP servers with automated attachment extraction.",
        icon: Inbox,
      },
    ],
  },
  {
    id: "02",
    label: "Multi-Tenant Core",
    nodes: [
      {
        title: "Multi-Tenant Data Isolation",
        detail:
          "Isolated workspaces with custom branding, themes, and data boundaries.",
        icon: Database,
      },
      {
        title: "Role-Based Access & Workflows",
        detail:
          "Configurable approval hierarchies, field editability, and RBAC.",
        icon: Lock,
      },
      {
        title: "Real-Time & Audit History",
        detail:
          "Live notifications, sequential doc IDs, and level-by-level snapshots.",
        icon: History,
      },
    ],
  },
  {
    id: "03",
    label: "Storage & Connectivity",
    nodes: [
      {
        title: "Flexible Document Storage",
        detail:
          "MongoDB GridFS, Cloudflare R2, or S3-compatible object storage.",
        icon: FileArchive,
      },
      {
        title: "Webhook Automation",
        detail:
          "Event-driven HTTP webhooks on approval/rejection with fallback routing.",
        icon: Webhook,
      },
    ],
  },
];

export default function VendorFlowArchitectureAndStack() {
  const [activePillarTitle, setActivePillarTitle] = useState(
    VENDORFLOW_ARCHITECTURE_PILLARS[0].title
  );
  const reduceMotion = useReducedMotion();

  const selectedPillar =
    VENDORFLOW_ARCHITECTURE_PILLARS.find(
      (p) => p.title === activePillarTitle
    ) || VENDORFLOW_ARCHITECTURE_PILLARS[0];

  return (
    <section
      id="architecture"
      className="relative w-full scroll-mt-20 overflow-hidden bg-gradient-to-b from-[#040b1e] via-[#081533] to-[#050c1d] px-3.5 py-10 text-white sm:px-5 sm:py-14 md:px-6 lg:px-8 lg:py-14 xl:px-10"
    >
      {/* Subtle blueprint dot grid + top ambient glow */}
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
      {/* Playful floating tech bits */}
      {!reduceMotion && (
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          {[
            { text: "✦", x: "6%", y: "16%", delay: 0 },
            { text: "{ }", x: "92%", y: "20%", delay: 0.7 },
            { text: "API", x: "88%", y: "74%", delay: 1.3 },
          ].map((bit) => (
            <motion.span
              key={bit.text}
              animate={{ opacity: [0.18, 0.45, 0.18], y: [0, -8, 0] }}
              transition={{ duration: 4.5, delay: bit.delay, repeat: Infinity, ease: "easeInOut" }}
              style={{ left: bit.x, top: bit.y }}
              className="absolute font-mono text-sm font-bold text-sky-300"
            >
              {bit.text}
            </motion.span>
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        {/* Playful Dark Header */}
        <div className="mb-8 border-b border-white/10 pb-6 sm:mb-10">
          <SectionHeading
            size="compact"
            theme="dark"
            eyebrow="Architecture & Governance"
            title="Enterprise-Ready Architecture for"
            highlight="Modern Organizations."
            description="External channels, multi-tenant workflows, storage backends, and webhooks connected in one isolated pipeline."
          />
        </div>

        {/* Open 3-Layer Schematic (No Boxes) */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[1fr_auto_1.25fr_auto_1fr] lg:items-start lg:gap-0">
          {archLayers.map((layer, layerIdx) => (
            <div key={layer.id} className="contents">
              {/* Layer Column */}
              <div className="relative">
                {/* Layer Heading */}
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-sky-400">
                    {layer.id}
                  </span>
                  <span className="h-px w-4 bg-sky-400/40" />
                  <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-blue-100/80">
                    {layer.label}
                  </h3>
                </div>

                {/* Vertical Spine + Nodes */}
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
                        {/* Glowing Icon Node */}
                        <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sky-400/30 bg-[#081533] text-sky-300 shadow-[0_0_20px_-4px_rgba(56,189,248,0.35)] transition-all duration-200 group-hover:scale-105 group-hover:border-sky-300 group-hover:text-white sm:h-10 sm:w-10">
                          <Icon className="h-4 w-4" />
                        </div>

                        {/* Text */}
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

              {/* Desktop Animated Flow Connector */}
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

        {/* Clean Hairline Governance & Pillars Strip (No Boxed Pills) */}
        <div className="mt-8 border-t border-white/10 pt-5 sm:mt-10 sm:pt-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
            {/* Wrapping Underline Tabs */}
            <div
              role="tablist"
              aria-label="Architecture Pillars"
              className="flex flex-wrap gap-x-4 gap-y-2 lg:max-w-3xl lg:gap-x-5"
            >
              {VENDORFLOW_ARCHITECTURE_PILLARS.map((pillar) => {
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
                        layoutId="archPillarUnderline"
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

            {/* Active Pillar Description */}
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