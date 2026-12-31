"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronRight, Layers, Sparkles } from "lucide-react";
import { Fredoka } from "next/font/google";
import Link from "next/link";
import HeroBg from "../../Homepage/HeroBg";
import VendorFlowDashboardMockup from "../VendorFlowDashboardMockup";

const heroFont = Fredoka({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const Sparkle = ({
  className = "",
  delay = 0,
  scale = 1,
}: {
  className?: string;
  delay?: number;
  scale?: number;
}) => (
  <motion.div
    aria-hidden
    className={`pointer-events-none absolute text-amber-300 drop-shadow-[0_0_12px_rgba(251,191,36,0.7)] ${className}`}
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: [0.65, 1, 0.65], scale: [scale * 0.9, scale * 1.1, scale * 0.9], rotate: [0, 12, 0] }}
    transition={{ duration: 3.4, delay, repeat: Infinity, ease: "easeInOut" }}
  >
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
    </svg>
  </motion.div>
);

export default function VendorFlowHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="overview"
      className="relative w-full scroll-mt-16 overflow-hidden text-white"
      style={{ backgroundColor: "var(--theme-header-background-start)" }}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[180%]">
        <HeroBg />
      </div>

      {/* Playful floating sparkles like homepage */}
      {!reduceMotion && (
        <>
          <Sparkle className="left-[6%] top-28 hidden sm:block" delay={0.2} scale={0.9} />
          <Sparkle className="left-[42%] top-20 hidden lg:block" delay={0.9} scale={0.7} />
          <Sparkle className="right-[6%] top-24 hidden sm:block" delay={1.4} scale={1.05} />
          <Sparkle className="right-[14%] bottom-28 hidden xl:block" delay={0.6} scale={0.75} />
        </>
      )}

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.15]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(186,230,253,0.55) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse 80% 80% at 65% 40%, black 0%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 80% at 65% 40%, black 0%, transparent 78%)",
        }}
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-20 bg-gradient-to-b from-transparent to-white sm:h-24"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-3.5 pb-12 pt-20 sm:px-5 sm:pb-14 sm:pt-24 md:px-6 lg:px-8 lg:pb-16 lg:pt-24 xl:px-10">
        {/* Breadcrumb */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-4 flex items-center gap-1.5 text-xs font-medium text-blue-200/75"
        >
          <Link href="/platforms" className="transition-colors hover:text-white">
            Products
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-blue-300/60" />
          <span className="font-semibold text-sky-300">VendorFlow</span>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-8">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-3.5 inline-flex max-w-full items-center gap-1.5 rounded-full border border-sky-400/25 bg-white/[0.06] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-sky-200 backdrop-blur-md sm:text-[11px] sm:tracking-[0.15em]"
            >
              <Sparkles className="h-3 w-3 shrink-0 text-sky-300 sm:h-3.5 sm:w-3.5" />
              <span className="truncate">VENDOR MANAGEMENT & WORKFLOW AUTOMATION</span>
            </motion.div>

            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className={`${heroFont.className} leading-[1.08] tracking-[-0.025em] text-white`}
              style={{ fontSize: "clamp(1.6rem, 2.5vw, 2.55rem)" }}
            >
              Every Vendor. Every Document. Every Approval.{" "}
              <span
                className="inline-block"
                style={{
                  background:
                    "linear-gradient(90deg, var(--theme-literal-fff7d6) 0%, var(--theme-warning) 50%, var(--theme-secondary) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                One Connected Platform.
              </span>
            </motion.h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-3.5 max-w-xl text-sm font-medium leading-relaxed text-blue-100/85 sm:text-[15px]"
            >
              VendorFlow transforms vendor onboarding, document processing, and
              multi-level approvals into configurable, automated business
              workflows.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-5 flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center sm:gap-3"
            >
              <Link
                href="/demo"
                className="group inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--theme-primary)] via-blue-500 to-[var(--theme-secondary)] px-5 py-2.5 text-sm font-bold text-white shadow-[0_14px_35px_rgba(37,99,235,0.42)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_42px_rgba(14,165,233,0.48)]"
              >
                <span>Request a Demo</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <a
                href="#platform-overview"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-5 py-2.5 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-white/[0.14]"
              >
                <Layers className="h-4 w-4 text-sky-300" />
                <span>Explore Features</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Interactive Dashboard Preview */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative lg:col-span-7"
          >
            {/* Cartoonish floating sticker callout + hand-drawn arrow */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12, rotate: -6 }}
              animate={reduceMotion ? { opacity: 1, rotate: -4 } : { opacity: 1, y: [0, -5, 0], rotate: [-4, -2, -4] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.45 },
                y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 4, repeat: Infinity, ease: "easeInOut" },
              }}
              className="pointer-events-none absolute -top-7 right-4 z-30 hidden sm:block lg:right-8"
            >
              <div className="relative rounded-2xl border-2 border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-extrabold text-amber-950 shadow-[0_10px_25px_rgba(245,158,11,0.3)]">
                Try clicking around!
                <span className="ml-1 text-orange-500">✦</span>
                <div className="absolute -bottom-2 left-6 h-3.5 w-3.5 rotate-45 border-b-2 border-r-2 border-amber-300 bg-amber-50" />
              </div>
              <svg
                viewBox="0 0 60 44"
                fill="none"
                className="ml-4 mt-1 h-8 w-11 text-amber-300 drop-shadow-[0_2px_6px_rgba(251,191,36,0.45)]"
              >
                <path
                  d="M12 4 C24 12, 26 24, 18 36"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M11 29 L18 38 L26 32"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>

            <VendorFlowDashboardMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
