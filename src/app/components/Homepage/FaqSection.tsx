"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronRight,
  Code2,
  HelpCircle,
  Lightbulb,
  MessageCircle,
  Plus,
  Rocket,
  Sparkles,
  Zap,
} from "lucide-react";
import { useState } from "react";
import SectionHeading from "../common/SectionHeading";

const faqs = [
  {
    question: "What exactly does TechSahayata do?",
    answer:
      "TechSahayata helps turn ideas into engaging digital experiences. From websites and creative technology to learning experiences, we make technology easier, more useful, and more exciting.",
    icon: Rocket,
    tag: "Getting Started",
  },
  {
    question: "Do I need to understand technology to work with you?",
    answer:
      "Not at all! You can come to us with just an idea. We keep everything simple, explain things without confusing jargon, and help you understand the process along the way.",
    icon: Lightbulb,
    tag: "Simple & Easy",
  },
  {
    question: "Can you build something completely custom?",
    answer:
      "Absolutely. Every idea is different, so we can create custom solutions based on your goals, audience, style, and requirements instead of forcing you into a fixed template.",
    icon: Code2,
    tag: "Development",
  },
  {
    question: "How long does a project usually take?",
    answer:
      "It depends on the size and complexity of the project. A smaller project may take a few days, while larger experiences can take several weeks. We'll always give you a clear timeline before starting.",
    icon: Zap,
    tag: "Process",
  },
  {
    question: "Can I make changes after the project is completed?",
    answer:
      "Yes. Digital products evolve, and we can help with improvements, new features, design changes, performance updates, or anything else your project needs later.",
    icon: Sparkles,
    tag: "Support",
  },
  {
    question: "How can I get started?",
    answer:
      "Simply reach out and tell us what you're thinking about building. Even if your idea isn't fully planned yet, we can help shape it into something clear and achievable.",
    icon: MessageCircle,
    tag: "Let's Talk",
  },
];

const floatingBits = [
  { text: "</>", x: "8%", y: "18%", delay: 0 },
  { text: "01", x: "89%", y: "22%", delay: 1.2 },
  { text: "{ }", x: "94%", y: "68%", delay: 0.6 },
  { text: "✦", x: "5%", y: "75%", delay: 1.8 },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="relative w-full overflow-hidden bg-white px-4 py-20 sm:px-6 md:py-28 lg:px-22">
      {/* ============================================================= */}
      {/* Background decorations                                        */}
      {/* ============================================================= */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Grid */}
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

        {/* Faded grid mask */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,white_72%)]" />

        {/* Large abstract circles */}
        <motion.div
          animate={{
            x: [0, 25, 0],
            y: [0, -15, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-32 top-20 h-72 w-72 rounded-full border-[34px] border-amber-100/70"
        />

        <motion.div
          animate={{
            rotate: [0, 8, 0],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-28 bottom-10 h-72 w-72 rounded-[80px] border-[30px] border-orange-50"
        />

        {/* Yellow glow */}
        <motion.div
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[22%] top-[25%] h-52 w-52 rounded-full bg-amber-200/20 blur-[80px]"
        />

        {/* dotted shape */}
        <div
          className="absolute right-[5%] top-[10%] h-40 w-40 opacity-[0.12]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #f59e0b 2px, transparent 2px)",
            backgroundSize: "18px 18px",
          }}
        />

        <div
          className="absolute bottom-[5%] left-[7%] h-32 w-32 opacity-[0.1]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #111827 1.6px, transparent 1.6px)",
            backgroundSize: "15px 15px",
          }}
        />

        {/* little tech bits */}
        {floatingBits.map((bit, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0 }}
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
            style={{
              left: bit.x,
              top: bit.y,
            }}
            className="absolute font-mono text-sm font-bold text-stone-900 sm:text-base"
          >
            {bit.text}
          </motion.span>
        ))}

        {/* squiggle */}
        <svg
          className="absolute left-[4%] top-[38%] hidden h-24 w-24 opacity-20 md:block"
          viewBox="0 0 100 100"
          fill="none"
        >
          <motion.path
            d="M5 50 C20 15, 35 85, 50 50 C65 15, 80 85, 95 50"
            stroke="#F59E0B"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 2 }}
          />
        </svg>
      </div>

      {/* ============================================================= */}
      {/* Main content                                                   */}
      {/* ============================================================= */}

      <div className="relative z-10 ">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="mx-auto mb-12 max-w-2xl text-center md:mb-16"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-800 shadow-sm"
          >
            <HelpCircle className="h-4 w-4" />
            Got questions?
            <Sparkles className="h-3.5 w-3.5" />
          </motion.div>

          <SectionHeading
            title="Questions meet"
            highlight="answers."
            className="max-w-3xl"
          />

          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-stone-500 sm:text-lg">
            Everything you might be wondering, explained without the boring
            technical stuff.
          </p>
        </motion.div>

        {/* FAQ layout */}
        <div className="grid items-start gap-8 lg:grid-cols-[0.72fr_1.5fr] lg:gap-12">
          {/* Left visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative hidden lg:block"
          >
            <div className="sticky top-28">
              <div className="relative overflow-hidden rounded-[34px] border border-stone-200 bg-stone-950 p-8 text-white shadow-[0_25px_70px_rgba(0,0,0,0.12)]">
                {/* internal pattern */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.08]"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle, white 1px, transparent 1px)",
                    backgroundSize: "18px 18px",
                  }}
                />

                <motion.div
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 22,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -right-16 -top-20 h-52 w-52 rounded-full border border-dashed border-amber-400/30"
                />

                <div className="relative">
                  <div className="mb-20 flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.2em] text-stone-500">
                      FAQ.EXE
                    </span>

                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                      className="h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.8)]"
                    />
                  </div>

                  <motion.div
                    animate={{
                      y: [0, -8, 0],
                      rotate: [-2, 2, -2],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="mb-8 flex h-24 w-24 items-center justify-center rounded-[28px] bg-amber-400 text-stone-950 shadow-[0_18px_45px_rgba(245,158,11,0.25)]"
                  >
                    <span className="text-5xl font-black">?</span>
                  </motion.div>

                  <h3 className="max-w-xs text-3xl font-bold leading-tight">
                    Still a little
                    <span className="text-amber-400"> curious?</span>
                  </h3>

                  <p className="mt-4 max-w-xs text-sm leading-6 text-stone-400">
                    Curiosity is where great ideas begin. Ask away — there are
                    no silly questions here.
                  </p>

                  <div className="mt-10 flex items-center gap-3 text-sm font-medium">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5">
                      <MessageCircle className="h-4 w-4 text-amber-400" />
                    </div>

                    <span>We&apos;re always happy to help</span>
                  </div>
                </div>
              </div>

              {/* card behind */}
              <div className="absolute -bottom-4 left-6 right-6 -z-10 h-20 rounded-[32px] bg-amber-200/60" />
            </div>
          </motion.div>

          {/* FAQs */}
          <div className="space-y-3 sm:space-y-4">
            {faqs.map((faq, index) => {
              const Icon = faq.icon;
              const isActive = activeIndex === index;

              return (
                <motion.div
                  key={faq.question}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                  }}
                  
                  layout
                  className={`group relative overflow-hidden rounded-[22px] border transition-colors duration-300 sm:rounded-[26px] ${
                    isActive
                      ? "border-amber-200 bg-amber-50/70"
                      : "border-stone-200 bg-white hover:border-stone-300"
                  }`}
                >
                  {/* active glow */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-amber-300/20 blur-3xl"
                      />
                    )}
                  </AnimatePresence>

                  <button
                    onClick={() => toggleFAQ(index)}
                    className="relative flex w-full items-center cursor-pointer gap-3 p-4 text-left sm:gap-5 sm:p-6"
                  >
                    {/* Icon */}
                    <motion.div
                      animate={{
                        rotate: isActive ? -5 : 0,
                        scale: isActive ? 1.06 : 1,
                      }}
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-colors sm:h-12 sm:w-12 ${
                        isActive
                          ? "bg-amber-400 text-stone-950"
                          : "bg-stone-100 text-stone-500 group-hover:bg-amber-50 group-hover:text-amber-600"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </motion.div>

                    <div className="min-w-0 flex-1">
                      <div className="mb-1 hidden items-center gap-2 sm:flex">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-stone-400">
                          0{index + 1}
                        </span>

                        <span className="h-1 w-1 rounded-full bg-stone-300" />

                        <span className="text-[10px] font-bold uppercase tracking-[0.13em] text-amber-600">
                          {faq.tag}
                        </span>
                      </div>

                      <h3 className="pr-1 text-[15px] font-bold leading-snug text-stone-900 sm:text-lg">
                        {faq.question}
                      </h3>
                    </div>

                    {/* plus */}
                    <motion.div
                      animate={{
                        rotate: isActive ? 45 : 0,
                      }}
                      transition={{
                        duration: 0.3,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors sm:h-10 sm:w-10 ${
                        isActive
                          ? "bg-stone-950 text-white"
                          : "bg-stone-100 text-stone-500 group-hover:bg-stone-950 group-hover:text-white"
                      }`}
                    >
                      <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
                    </motion.div>
                  </button>

                  {/* Answer */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{
                          height: 0,
                          opacity: 0,
                        }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                        }}
                        transition={{
                          height: {
                            duration: 0.38,
                            ease: [0.22, 1, 0.36, 1],
                          },
                          opacity: {
                            duration: 0.25,
                          },
                        }}
                        className="overflow-hidden"
                      >
                        <motion.div
                          initial={{ y: -8 }}
                          animate={{ y: 0 }}
                          exit={{ y: -5 }}
                          className="pb-5 pl-[72px] pr-5 sm:pb-6 sm:pl-[92px] sm:pr-20"
                        >
                          <p className="text-sm leading-6 text-stone-600 sm:text-[16px] sm:leading-7">
                            {faq.answer}
                          </p>

                          <div className="mt-4 flex items-center gap-2 sm:hidden">
                            <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-700 shadow-sm">
                              {faq.tag}
                            </span>
                          </div>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* bottom contact pill */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-12 flex justify-center md:mt-16"
        >
          <motion.a
            href="/connect"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center gap-3 rounded-full border border-stone-200 bg-white px-3 py-3 pr-5 shadow-[0_10px_35px_rgba(0,0,0,0.06)] transition-shadow hover:shadow-[0_15px_45px_rgba(0,0,0,0.1)]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-950 text-white">
              <MessageCircle className="h-4 w-4" />
            </span>

            <div className="text-left">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-stone-400">
                Didn&apos;t find it?
              </p>
              <p className="text-sm font-bold text-stone-900">
                Ask us anything
              </p>
            </div>

            <ChevronRight className="ml-1 h-4 w-4 text-stone-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-stone-900" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
