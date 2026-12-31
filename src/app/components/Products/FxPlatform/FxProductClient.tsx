"use client";

import { ArrowRight, Landmark } from "lucide-react";
import { Fredoka } from "next/font/google";
import Link from "next/link";
import { useEffect, useState } from "react";
import ProductFaqSection from "../../common/ProductFaqSection";
import FxAboutSection from "./FxAboutSection";
import {
  FxAnalyticsSection,
  FxGovernanceSection,
  FxLifecycleSection,
} from "./FxAnalyticsAndGovernance";
import FxHeroSection from "./FxHeroSection";
import FxRegistersExplorer from "./FxRegistersExplorer";
import FxVideoSection from "./FxVideoSection";
import { FX_FAQS, FX_QUICK_NAV } from "./fxData";

const headingFont = Fredoka({
  subsets: ["latin"],
  weight: ["600", "700"],
});

export default function FxProductClient() {
  const [activeId, setActiveId] = useState("overview");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.4] }
    );

    FX_QUICK_NAV.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="w-full overflow-x-clip bg-white text-slate-900">
      <FxHeroSection />

      {/* Compact Sticky Quick-Jump Bar */}
      <div className="sticky top-[0] z-30 border-b border-slate-200/90 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex items-center justify-between gap-4 overflow-x-auto px-4 py-2.5 sm:px-6 lg:px-10">
          <div className="hidden items-center gap-2 text-xs font-bold text-slate-900 md:flex">
            <Landmark className="h-4 w-4 text-blue-600" />
            <span>FX Platform</span>
          </div>
          <nav
            aria-label="Page sections"
            className="flex items-center gap-1.5"
          >
            {FX_QUICK_NAV.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <Link
            href="/demo"
            className="hidden shrink-0 items-center gap-1 rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-blue-700 lg:inline-flex"
          >
            <span>Demo</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>

      <FxAboutSection />
      <FxVideoSection />
      <FxLifecycleSection />
      <FxRegistersExplorer />
      <FxAnalyticsSection />
      <FxGovernanceSection />

      <ProductFaqSection
        id="faq"
        eyebrow="FX Platform FAQ"
        title="Frequently Asked"
        highlight="Questions."
        description="Everything treasury heads, exporters, importers, and IT admins ask before getting started."
        faqs={FX_FAQS}
        quickHighlights={[
          {
            question: "Supports Excel bulk uploads?",
            answer:
              "Yes—sample templates, validation modal, and full dataset exports across all core registers.",
          },
          {
            question: "Includes Maker-Checker governance?",
            answer:
              "Yes—side-by-side field-level comparison before approving or rejecting edits.",
          },
        ]}
      />

      {/* Bottom CTA Banner */}
      <section className="mx-auto max-w-[1200px] px-4 pb-16 pt-4 sm:px-6 sm:pb-20 lg:px-10">
        <div
          className="relative overflow-hidden rounded-3xl border border-slate-800 p-8 text-center text-white shadow-xl sm:p-12"
          style={{
            background:
              "linear-gradient(135deg, #020617 0%, #0a1a3f 50%, #153b80 100%)",
          }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sky-400/20 blur-3xl"
          />
          <h2
            className={`${headingFont.className} relative z-10 font-bold text-white`}
            style={{ fontSize: "clamp(1.5rem, 3vw, 2.35rem)" }}
          >
            Ready to Retire Your FX Spreadsheets?
          </h2>
          <p className="relative z-10 mx-auto mt-3 max-w-xl text-sm leading-relaxed text-blue-100/85 sm:text-base">
            Book a personalized walkthrough of the FX Management Platform—see
            live RMP analytics, bulk Excel validation, and maker-checker
            approvals in action.
          </p>
          <div className="relative z-10 mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/demo"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--theme-primary)] via-blue-500 to-[var(--theme-secondary)] px-7 py-2.5 text-sm font-bold text-white shadow-[0_12px_30px_rgba(37,99,235,0.45)] transition-all hover:-translate-y-0.5 hover:brightness-110"
            >
              <span>Request a Live Demo</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/connect"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.08] px-7 py-2.5 text-sm font-bold text-white backdrop-blur-md transition-all hover:border-white/45 hover:bg-white/[0.14]"
            >
              <span>Connect in Chat</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
