"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { Fredoka } from "next/font/google";
import Link from "next/link";
import ProductFaqSection from "../../common/ProductFaqSection";
import { TOOLSAHAYATA_FAQS, TOOLSAHAYATA_LIVE_URL } from "./toolsahayataData";

const heroFont = Fredoka({
  subsets: ["latin"],
  weight: ["600", "700"],
});

export default function ToolSahayataFaqAndCta() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <ProductFaqSection
        id="faq"
        eyebrow="Got questions?"
        title="Frequently Asked"
        highlight="Questions."
        description="Answers to common questions about ToolSahayata's 60+ utilities, AI OCR & Q&A, workflow chaining, privacy, and scheduling."
        faqs={TOOLSAHAYATA_FAQS}
        quickHighlights={[
          {
            question: "Are tools free to use without signup?",
            answer:
              "Yes — conversions, OCR, QR, encoders & CV tools work right away.",
          },
          {
            question: "How long do QR share links stay active?",
            answer:
              "24 hours by default, then hourly cron auto-wipes files & links.",
          },
        ]}
        floatingBits={[
          { text: "PDF", x: "7%", y: "16%", delay: 0 },
          { text: "OCR", x: "90%", y: "20%", delay: 1.1 },
          { text: "{ }", x: "93%", y: "70%", delay: 0.6 },
          { text: "✦", x: "5%", y: "78%", delay: 1.6 },
        ]}
      />

      {/* FINAL CTA */}
      <section className="relative w-full overflow-hidden bg-white px-3.5 pb-12 pt-4 sm:px-5 sm:pb-16 sm:pt-6 md:px-6 lg:px-8 xl:px-10">
        <div className="mx-auto w-full max-w-[1440px]">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="relative overflow-hidden rounded-3xl border-2 border-blue-500/25 bg-[linear-gradient(145deg,#020617_0%,#0a1a3f_55%,#0f295c_100%)] px-5 py-10 text-center text-white shadow-[0_24px_65px_rgba(2,6,23,0.18)] sm:px-10 sm:py-14"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-0 h-56 w-[480px] -translate-x-1/2 rounded-full bg-sky-400/20 blur-[110px]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full border-[24px] border-sky-400/10"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full border-[22px] border-amber-300/10"
            />

            <div className="relative z-10 mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-white/[0.06] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300 sm:text-xs">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                Get Started
              </span>
              <h2
                className={`${heroFont.className} mt-3 font-bold tracking-tight text-white`}
                style={{ fontSize: "clamp(1.6rem, 2.5vw, 2.4rem)" }}
              >
                Ready to Replace 15 Tool Tabs With{" "}
                <span
                  style={{
                    background:
                      "linear-gradient(90deg, var(--theme-literal-fff7d6) 0%, var(--theme-warning) 55%, var(--theme-secondary) 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  ToolSahayata?
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-blue-100/85 sm:text-[15px]">
                Explore a live walkthrough of ToolSahayata or reach out via
                Connect to inspect the utility &amp; AI productivity
                architecture.
              </p>

              <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <Link
                  href={TOOLSAHAYATA_LIVE_URL}
                  className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--theme-primary)] via-blue-500 to-[var(--theme-secondary)] px-6 py-2.5 text-sm font-bold text-white shadow-[0_14px_35px_rgba(37,99,235,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02]"
                >
                  <span>Request a Demo</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/connect"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.08] px-6 py-2.5 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/[0.14]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Connect in Chat</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
