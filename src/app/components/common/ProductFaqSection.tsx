"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HelpCircle, Plus, Workflow } from "lucide-react";
import { useState } from "react";
import DottedSpiralArrow from "./DottedSpiralArrow";
import SectionHeading from "./SectionHeading";

export interface ProductFaqItem {
  question: string;
  answer: string;
}

export interface ProductFaqQuickHighlight {
  question: string;
  answer: string;
}

interface ProductFaqSectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  highlight?: string;
  description?: string;
  faqs: ProductFaqItem[];
  quickHighlights?: [ProductFaqQuickHighlight, ProductFaqQuickHighlight];
  floatingBits?: { text: string; x: string; y: string; delay: number }[];
}

const DEFAULT_FLOATING_BITS = [
  { text: "FAQ", x: "7%", y: "16%", delay: 0 },
  { text: "01", x: "90%", y: "20%", delay: 1.1 },
  { text: "{ }", x: "93%", y: "70%", delay: 0.6 },
  { text: "✦", x: "5%", y: "78%", delay: 1.6 },
];

const DEFAULT_QUICK_HIGHLIGHTS: [
  ProductFaqQuickHighlight,
  ProductFaqQuickHighlight,
] = [
  {
    question: "How quickly can our team get started?",
    answer: "Guided setup and configurable templates get you live in days.",
  },
  {
    question: "Can it integrate with our existing tools?",
    answer: "Yes! Built with APIs, webhooks, and role-based access controls.",
  },
];

export default function ProductFaqSection({
  id = "faq",
  eyebrow = "Got questions?",
  title = "Frequently Asked",
  highlight = "Questions.",
  description = "Answers to common questions about features, setup, workflows, and integrations.",
  faqs,
  quickHighlights = DEFAULT_QUICK_HIGHLIGHTS,
  floatingBits = DEFAULT_FLOATING_BITS,
}: ProductFaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <section
      id={id}
      className="relative w-full scroll-mt-20 overflow-hidden bg-white px-3.5 py-10 sm:px-5 sm:py-14 md:px-6 lg:px-8 lg:py-16 xl:px-10"
    >
      {/* Playful background decorations */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `
              linear-gradient(to right, #111 1px, transparent 1px),
              linear-gradient(to bottom, #111 1px, transparent 1px)
            `,
            backgroundSize: "42px 42px",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,white_74%)]" />

        <motion.div
          animate={
            reduceMotion ? undefined : { x: [0, 20, 0], y: [0, -12, 0] }
          }
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-28 top-16 h-64 w-64 rounded-full border-[30px] border-amber-100/70"
        />

        <motion.div
          animate={
            reduceMotion ? undefined : { rotate: [0, 8, 0], y: [0, 16, 0] }
          }
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-28 bottom-12 h-72 w-72 rounded-[80px] border-[28px] border-sky-100/70"
        />

        <div
          className="absolute right-[6%] top-[10%] hidden h-36 w-36 opacity-[0.14] md:block"
          style={{
            backgroundImage:
              "radial-gradient(circle, #f59e0b 2px, transparent 2px)",
            backgroundSize: "16px 16px",
          }}
        />

        {!reduceMotion &&
          floatingBits.map((bit, index) => (
            <motion.span
              key={`${bit.text}-${index}`}
              animate={{
                opacity: [0.15, 0.4, 0.15],
                y: [0, -8, 0],
                rotate: [-3, 3, -3],
              }}
              transition={{
                duration: 4 + index,
                delay: bit.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ left: bit.x, top: bit.y }}
              className="absolute font-mono text-sm font-bold text-slate-800 sm:text-base"
            >
              {bit.text}
            </motion.span>
          ))}

        <svg
          className="absolute left-[4%] top-[42%] hidden h-20 w-20 opacity-20 md:block"
          viewBox="0 0 100 100"
          fill="none"
        >
          <path
            d="M5 50 C20 15, 35 85, 50 50 C65 15, 80 85, 95 50"
            stroke="#F59E0B"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
          <SectionHeading
            size="compact"
            eyebrow={eyebrow}
            title={title}
            highlight={highlight}
            description={description}
          />
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[0.65fr_1.35fr] lg:gap-10">
          {/* Left Playful Visual Card */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-3xl border-2 border-amber-200/80 bg-[#fffdfa] p-6 shadow-[0_20px_50px_-15px_rgba(245,158,11,0.18)]">
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-800">
                  <HelpCircle className="h-3.5 w-3.5" />
                  Quick Answers
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  <Workflow className="h-4 w-4" />
                </span>
              </div>

              <div className="space-y-3">
                <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-xs">
                  <p className="text-xs font-bold text-slate-800">
                    &ldquo;{quickHighlights[0].question}&rdquo;
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-slate-500">
                    {quickHighlights[0].answer}
                  </p>
                </div>

                <div className="ml-6 rounded-2xl border border-blue-200/80 bg-blue-50/70 p-3.5 shadow-xs">
                  <p className="text-xs font-bold text-blue-900">
                    &ldquo;{quickHighlights[1].question}&rdquo;
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-blue-700/80">
                    {quickHighlights[1].answer}
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <DottedSpiralArrow />
              </div>
            </div>
          </motion.div>

          {/* Right Accordion */}
          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <motion.div
                  key={faq.question}
                  whileHover={reduceMotion ? undefined : { y: -2 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className={`overflow-hidden rounded-2xl border-2 transition-colors ${
                    isOpen
                      ? "border-amber-300 bg-amber-50/40 shadow-[0_12px_30px_-12px_rgba(245,158,11,0.22)]"
                      : "border-slate-200 bg-white hover:border-blue-200"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left sm:px-5 sm:py-4"
                  >
                    <span className="text-sm font-bold text-slate-900 sm:text-[15px]">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                        isOpen
                          ? "rotate-45 bg-amber-400 text-amber-950"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      <Plus className="h-4 w-4" strokeWidth={2.5} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={
                          reduceMotion ? false : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          reduceMotion ? undefined : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-amber-200/60 px-4 pb-4 pt-2.5 text-[13px] leading-relaxed text-slate-600 sm:px-5 sm:pb-5 sm:pt-3 sm:text-sm">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
