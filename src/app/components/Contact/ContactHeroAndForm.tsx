"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CONTACT_HERO_DATA } from "@/app/contact/contactData";
import ContactForm from "./ContactForm";

export default function ContactHeroAndForm() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative w-full overflow-hidden pb-10 pt-8 text-slate-950 sm:pb-12 sm:pt-10">
      {/* Vibrant Ambient Aura */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[460px] w-[860px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-blue-500/15 via-indigo-500/15 to-cyan-400/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Clean Centered Editorial Header */}
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-white to-cyan-50/90 px-4 py-1.5 shadow-sm"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-indigo-600 shadow-[0_0_8px_#4f46e5]" />
            <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-slate-800">
              {CONTACT_HERO_DATA.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-4 font-[family-name:var(--font-heading)] text-4xl font-bold tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]"
          >
            Let&apos;s have a{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              quick chat.
            </span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="mx-auto mt-3 max-w-xl text-sm font-medium leading-relaxed text-slate-600 sm:text-base"
          >
            Pick a topic in the interactive workspace below to explore a
            platform, discuss AI architecture, or drop a direct note.
          </motion.p>
        </div>

        {/* Full-Width Unified Studio Chat Workspace */}
        <motion.div
          id="contact-form"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="mt-7"
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}
