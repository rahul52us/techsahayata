"use client";

import { motion } from "framer-motion";
import {
  Check,
  Clipboard,
  Download,
  Globe,
  Grid,
  MousePointer2,
  Play,
  Sparkles,
  User,
  Wand2
} from "lucide-react";
import React, { useState } from "react";
import GallerySection from "./Homepage/GallerySection";
import StepperComp from "./Homepage/StepperComp";
import SectionHeading from "./common/SectionHeading";


const heroCards = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop",
    alt: "Modern technology and software development",
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
    alt: "Software developer coding on computer",
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    alt: "Data analytics and technology dashboard",
  },
  {
    id: 4,
    img: "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=800&auto=format&fit=crop",
    alt: "Mobile application development",
  },
  {
    id: 5,
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
    alt: "Cloud computing and digital technology",
  },
];

const SAMPLE_IMAGES = {
  scene1:
    "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600&auto=format&fit=crop",
  scene2:
    "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=600&auto=format&fit=crop",
  finalVideo:
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
};



const Evolution: React.FC = () => {
  const [imgError, setImgError] = useState<{ [key: string]: boolean }>({});

  const handleImageError = (key: string) => {
    setImgError((prev) => ({ ...prev, [key]: true }));
  };

  return (
    // ─── MAIN CONTAINER – White top → soft orange bottom ───
    <div className="w-full bg-white text-gray-800 font-sans overflow-x-hidden selection:bg-amber-300 selection:text-gray-900">

      {/* ================= SECTION 1: HERO SHOWCASE ================= */}
      <section className="relative w-full overflow-hidden border-b border-amber-200/30 px-4 pt-12 select-none sm:pt-16 md:pt-24">
        {/* Background Cards Showcase – lighter blend */}
        <div className="absolute inset-0 flex items-center justify-center gap-2 sm:gap-4 opacity-20 md:opacity-30 blur-[0.5px] pointer-events-none scale-95 sm:scale-105">
          {heroCards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-white/40 shrink-0 ${
                idx === 2 ? "h-56 w-40 sm:h-96 sm:w-80" : "h-44 w-28 sm:h-80 sm:w-64"
              }`}
            >
              <img
                src={card.img}
                alt={card.alt}
                className="w-full h-full object-cover grayscale opacity-30 hover:grayscale-0 hover:opacity-70 transition-all duration-500"
                onError={() => handleImageError(`hero-${card.id}`)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-amber-100/40 via-amber-200/10 to-transparent" />
            </motion.div>
          ))}
        </div>

        {/* Gradient Glow – soft amber */}
        {/* <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-amber-300/30 blur-[120px] rounded-full pointer-events-none" /> */}

        {/* Main Content Container – dark text */}
        <div className="relative z-10 max-w-6xl mx-auto text-center pt-4 md:pt-8 pb-4">
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="px-2"
          >
            <SectionHeading
              eyebrow="ToonBee"
              title="ToonBee Builds The Entire Video For You With"
              highlight="Just 3 Clicks!"
            />
          </motion.div>

          {/* Stepper Timeline – light glass-morphism */}
          <StepperComp/>

        </div>
      </section>
      

      {/* ================= SECTION 2: 3-STEP CLICK SHOWCASE – DARK CARDS ================= */}
    <section className="relative w-full overflow-hidden border-b border-amber-200/30 px-4 py-10 sm:px-6 sm:py-12">
  
  <div
    className="
      absolute inset-0 pointer-events-none opacity-[0.04]
      bg-[linear-gradient(to_right,#f59e0b_1px,transparent_1px),linear-gradient(to_bottom,#f59e0b_1px,transparent_1px)]
      [background-size:42px_42px]
    "
  />


  <div className="relative z-10 mx-auto max-w-[1400px]">

    {/* ========================= */}
    {/* SECTION INTRO             */}
    {/* ========================= */}

  

    {/* main flow */}
    <div className="relative flex flex-col gap-7 sm:gap-10 md:gap-14 lg:gap-16">

      {/* STEP 1                                            */}

      <motion.div
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="group relative overflow-hidden rounded-[24px] border border-amber-500/30 bg-[var(--theme-literal-080808)] p-5 text-white shadow-[0_30px_100px_var(--theme-literal-rgba-0-0-0-0p15)] sm:rounded-[38px] sm:p-8 md:p-12 lg:min-h-[430px] lg:p-14"
      >
        {/* glow */}
        <div className="absolute -left-32 -top-32 h-[380px] w-[380px] rounded-full bg-amber-500/[0.13] blur-[100px] transition-transform duration-700 group-hover:scale-125" />

        <div className="absolute -bottom-40 right-0 h-[320px] w-[320px] rounded-full bg-orange-500/[0.08] blur-[90px]" />

        {/* dotted pattern */}
        <div
          className="
            absolute left-0 top-0 h-full w-[45%] opacity-[0.09]
            bg-[radial-gradient(#f59e0b_1.5px,transparent_1.5px)]
            [background-size:20px_20px]
            pointer-events-none
          "
        />

        {/* diagonal decorative lines */}
        <div className="absolute -right-20 top-10 h-[1px] w-72 rotate-[-20deg] bg-gradient-to-r from-transparent via-amber-400/30 to-transparent" />
        <div className="absolute -right-20 top-20 h-[1px] w-60 rotate-[-20deg] bg-gradient-to-r from-transparent via-amber-400/20 to-transparent" />

        {/* step number */}
        <div className="absolute right-5 top-4 select-none text-[80px] font-black leading-none text-white/[0.025] sm:right-8 sm:text-[110px]">
          01
        </div>

        <div className="relative z-10 flex h-full flex-col items-center justify-between gap-9 md:flex-row md:gap-12 lg:gap-16">

          {/* text */}
          <div className="w-full flex-1 text-left md:max-w-[470px]">
            <motion.span
              whileHover={{ scale: 1.06 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-xs font-black uppercase tracking-wider text-white shadow-[0_8px_30px_var(--theme-literal-rgba-245-158-11-0p25)]"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-[10px]">
                1
              </span>
              Click 1
            </motion.span>

            <SectionHeading
              title="Describe"
              highlight="IT"
              theme="dark"
              size="subsection"
              align="left"
              className="mb-5"
            />

            <p className="mb-7 max-w-md text-sm font-medium leading-relaxed text-gray-300 sm:text-base">
              Paste your script... or just type your idea.
            </p>

            <motion.div
              whileHover={{
                x: 4,
                borderColor: "var(--theme-literal-rgba-245-158-11-0p55)",
              }}
              className="relative max-w-md overflow-hidden rounded-2xl border border-white/10 bg-white/[0.055] p-4 backdrop-blur-md sm:p-5"
            >
              <div className="absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-amber-400 to-orange-500" />

              <p className="text-xs font-medium leading-relaxed text-gray-400 sm:text-sm">
                It can be as simple as:
              </p>

              <p className="mt-1.5 text-sm font-extrabold italic text-amber-400 sm:text-base">
                “a bee explaining the law of gravity”
              </p>
            </motion.div>
          </div>

          {/* interactive demo */}
          <motion.div
            whileHover={{
              rotate: 0.5,
              scale: 1.015,
            }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="relative w-full md:w-[460px] lg:w-[500px]"
          >
            {/* floating spark */}
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [0, 10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-2 -top-5 z-20 hidden rounded-2xl border border-amber-400/20 bg-amber-400/10 p-3 backdrop-blur-md sm:block"
            >
              <Sparkles className="h-5 w-5 text-amber-400" />
            </motion.div>

            <div className="relative flex flex-col gap-5 overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.07] p-5 shadow-2xl backdrop-blur-xl sm:rounded-[28px] sm:p-6">

              <div className="absolute inset-0 bg-gradient-to-br from-amber-400/[0.06] via-transparent to-orange-500/[0.04]" />

              <div className="relative flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <motion.div
                    animate={{ rotate: [0, 8, -8, 0] }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-[0_8px_25px_var(--theme-literal-rgba-245-158-11-0p3)]"
                  >
                    <Sparkles className="h-4 w-4 text-white" />
                  </motion.div>

                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-black text-white">
                      Tell us your{" "}
                      <span className="text-amber-400">story</span>
                    </h3>

                    <p className="mt-1 text-[10px] font-medium text-gray-400 sm:text-xs">
                      We'll create the magic 🐝
                    </p>
                  </div>
                </div>

                <div className="hidden shrink-0 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2 text-[10px] font-bold text-gray-300 sm:flex">
                  <Globe className="h-3.5 w-3.5 text-amber-400" />
                  GB English
                </div>
              </div>

              {/* fake input */}
              <motion.div
                whileHover={{ scale: 1.01 }}
                className="relative min-h-[105px] overflow-hidden rounded-2xl border border-amber-500/20 bg-black/30 p-5 shadow-inner"
              >
                <div className="absolute right-3 top-3 h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_10px_var(--theme-literal-rgba-52-211-153-0p6)]" />

                <p className="pr-4 text-sm font-bold leading-relaxed text-amber-50 sm:text-base">
                  A bee explaining the law of gravity.
                </p>

                <motion.div
                  animate={{ opacity: [0.2, 1, 0.2] }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                  }}
                  className="mt-2 h-4 w-[2px] bg-amber-400"
                />
              </motion.div>

              <div className="relative flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.025 }}
                  whileTap={{ scale: 0.97 }}
                  className="group/btn relative flex flex-1 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-3 text-xs font-extrabold text-white shadow-[0_10px_30px_var(--theme-literal-rgba-245-158-11-0p25)]"
                >
                  <motion.div
                    animate={{ x: ["-150%", "250%"] }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      repeatDelay: 1,
                    }}
                    className="absolute inset-y-0 w-12 rotate-12 bg-white/20 blur-lg"
                  />

                  <Sparkles className="relative h-4 w-4" />
                  <span className="relative">Generate</span>
                </motion.button>

                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.08] px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-white/[0.13] sm:px-5"
                >
                  <Clipboard className="h-4 w-4 text-amber-400" />
                  <span className="hidden sm:inline">Paste</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* ================================================= */}
      {/* STEP 2                                            */}
      {/* ================================================= */}

      <motion.div
        // initial={{ opacity: 0, y: 50, scale: 0.98 }}
        // whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        // transition={{ duration: 0.7, ease: "easeOut" }}
        whileHover={{ y: -5 }}
        className="group relative overflow-hidden rounded-[24px] border border-amber-500/30 bg-[var(--theme-literal-080808)] p-5 text-white shadow-[0_30px_100px_var(--theme-literal-rgba-0-0-0-0p15)] sm:rounded-[38px] sm:p-8 md:p-12 lg:min-h-[450px] lg:p-14"
      >
        <div className="absolute -right-28 top-0 h-[400px] w-[400px] rounded-full bg-amber-500/[0.13] blur-[110px] transition-transform duration-700 group-hover:scale-125" />

        <div
          className="
            absolute right-0 top-0 h-full w-[45%] opacity-[0.09]
            bg-[radial-gradient(#f59e0b_1.5px,transparent_1.5px)]
            [background-size:20px_20px]
          "
        />

        <div className="absolute left-5 top-4 select-none text-[80px] font-black leading-none text-white/[0.025] sm:left-8 sm:text-[110px]">
          02
        </div>

        <div className="relative z-10 flex h-full flex-col-reverse items-center justify-between gap-10 md:flex-row md:gap-12 lg:gap-16">

          {/* visuals */}
          <div className="relative flex w-full items-center justify-center md:w-[480px] lg:w-[520px]">
            <div className="relative flex h-[280px] w-full items-center justify-center sm:h-[330px]">

              {/* back card */}
              <motion.div
                animate={{
                  rotate: [-7, -5, -7],
                  y: [0, -7, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{
                  rotate: -10,
                  x: -10,
                }}
                className="absolute left-[1%] top-8 z-10 w-[56%] max-w-[260px] rounded-[20px] border border-amber-500/30 bg-[var(--theme-literal-111)]/90 p-3 shadow-2xl backdrop-blur-lg sm:left-[5%]"
              >
                <div className="relative h-28 overflow-hidden rounded-xl border border-white/10 bg-white/5 sm:h-36">
                  {!imgError.scene1 ? (
                    <img
                      src={SAMPLE_IMAGES.scene1}
                      alt="Scene 1"
                      className="h-full w-full object-cover"
                      onError={() => handleImageError("scene1")}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-amber-900/30 text-xs font-bold text-amber-300">
                      Bee Scene 1
                    </div>
                  )}

                  <div className="absolute left-2 top-2 rounded-full bg-black/60 px-2 py-1 text-[8px] font-black text-amber-300 backdrop-blur-sm">
                    SCENE 01
                  </div>
                </div>

                <p className="mt-2 line-clamp-2 text-[9px] font-medium leading-relaxed text-gray-400 sm:text-[10px]">
                  In a sunny meadow, a charming bee named Professor Buzz
                  introduces gravity...
                </p>
              </motion.div>

              {/* front card */}
              <motion.div
                animate={{
                  rotate: [7, 5, 7],
                  y: [0, 8, 0],
                }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{
                  rotate: 10,
                  x: 10,
                }}
                className="absolute right-[1%] top-5 z-20 w-[56%] max-w-[260px] rounded-[20px] border border-amber-500/30 bg-[var(--theme-literal-111)]/95 p-3 shadow-2xl backdrop-blur-lg sm:right-[5%]"
              >
                <div className="relative h-28 overflow-hidden rounded-xl border border-white/10 bg-white/5 sm:h-36">
                  {!imgError.scene2 ? (
                    <img
                      src={SAMPLE_IMAGES.scene2}
                      alt="Scene 2"
                      className="h-full w-full object-cover"
                      onError={() => handleImageError("scene2")}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-amber-900/30 text-xs font-bold text-amber-300">
                      Bee Scene 2
                    </div>
                  )}

                  <div className="absolute left-2 top-2 rounded-full bg-black/60 px-2 py-1 text-[8px] font-black text-amber-300 backdrop-blur-sm">
                    SCENE 02
                  </div>
                </div>

                <p className="mt-2 line-clamp-2 text-[9px] font-medium leading-relaxed text-gray-400 sm:text-[10px]">
                  Professor Buzz demonstrates gravity with a playful apple
                  drop...
                </p>
              </motion.div>

              {/* magic pulse */}
              <motion.div
                animate={{
                  scale: [1, 1.25, 1],
                  opacity: [0.4, 0.9, 0.4],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="absolute z-30 flex h-11 w-11 items-center justify-center rounded-full border border-amber-300/40 bg-amber-400/20 shadow-[0_0_35px_var(--theme-literal-rgba-245-158-11-0p3)] backdrop-blur-md"
              >
                <Wand2 className="h-5 w-5 text-amber-300" />
              </motion.div>
            </div>

            {/* generation toolbar */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="absolute bottom-0 left-1/2 z-40 flex max-w-[95%] -translate-x-1/2 items-center gap-2 overflow-x-auto rounded-2xl border border-white/10 bg-[var(--theme-literal-111)]/90 p-2.5 shadow-xl backdrop-blur-xl no-scrollbar sm:gap-3 sm:px-4"
            >
              {[
                { icon: Grid, text: "Storyboard" },
                { icon: User, text: "Characters" },
                { icon: Wand2, text: "Animation" },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex shrink-0 items-center gap-1.5 rounded-lg bg-white/[0.04] px-2 py-1.5 text-[9px] font-bold text-gray-300 sm:text-[10px]"
                >
                  <item.icon className="h-3.5 w-3.5 text-amber-400" />
                  {item.text}
                </div>
              ))}

              <motion.button
                // whileHover={{ scale: 1.05 }}
                // whileTap={{ scale: 0.96 }}
                className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-2 text-[9px] font-black text-white shadow-lg sm:text-[10px]"
              >
                <Sparkles className="h-3 w-3" />
                Generate
              </motion.button>
            </motion.div>
          </div>

          {/* text */}
          <div className="w-full flex-1 text-left md:max-w-[470px]">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-xs font-black uppercase tracking-wider text-white shadow-[0_8px_30px_var(--theme-literal-rgba-245-158-11-0p25)]">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-[10px]">
                2
              </span>
              Click 2
            </span>

            <SectionHeading
              title="Generate"
              highlight="IT"
              theme="dark"
              size="subsection"
              align="left"
              className="mb-5"
            />

            <p className="mb-6 max-w-md text-sm font-medium leading-relaxed text-gray-300 sm:text-base">
              Hit Generate and ToonBee turns your words into a complete
              animated cartoon video.
            </p>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {[
                "Storyboard",
                "Characters",
                "Animations",
                "Voiceover + music",
              ].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{
                    x: 3,
                    backgroundColor: "var(--theme-literal-rgba-255-255-255-0p08)",
                  }}
                  className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.035] px-3 py-2.5"
                >
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </div>

                  <span className="text-xs font-bold text-gray-300 sm:text-sm">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>

            <p className="mt-5 text-xs font-medium italic text-gray-500">
              ✦ No animation skills required
            </p>
          </div>
        </div>
      </motion.div>

      {/* ================================================= */}
      {/* STEP 3                                            */}
      {/* ================================================= */}

      <motion.div
        // initial={{ opacity: 0, y: 50, scale: 0.98 }}
        // whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        // transition={{ duration: 0.7, ease: "easeOut" }}
        // whileHover={{ y: -5 }}
        className="group relative overflow-hidden rounded-[24px] border border-amber-500/30 bg-[var(--theme-literal-080808)] p-5 text-white shadow-[0_30px_100px_var(--theme-literal-rgba-0-0-0-0p15)] sm:rounded-[38px] sm:p-8 md:p-12 lg:min-h-[440px] lg:p-14"
      >
        <div className="absolute -left-28 bottom-0 h-[390px] w-[390px] rounded-full bg-amber-500/[0.12] blur-[110px] transition-transform duration-700 group-hover:scale-125" />

        <div
          className="
            absolute left-0 top-0 h-full w-[45%] opacity-[0.09]
            bg-[radial-gradient(#f59e0b_1.5px,transparent_1.5px)]
            [background-size:20px_20px]
          "
        />

        <div className="absolute right-5 top-4 select-none text-[80px] font-black leading-none text-white/[0.025] sm:right-8 sm:text-[110px]">
          03
        </div>

        <div className="relative z-10 flex h-full flex-col items-center justify-between gap-10 md:flex-row md:gap-14 lg:gap-16">

          {/* text */}
          <div className="w-full flex-1 text-left md:max-w-[470px]">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-xs font-black uppercase tracking-wider text-white shadow-[0_8px_30px_var(--theme-literal-rgba-245-158-11-0p25)]">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-[10px]">
                3
              </span>
              Click 3
            </span>

            <SectionHeading
              title="Download"
              highlight="IT"
              theme="dark"
              size="subsection"
              align="left"
              className="mb-5"
            />

            <p className="mb-6 max-w-md text-sm font-medium leading-relaxed text-gray-300 sm:text-base">
              Your animated story is ready. Download it instantly or jump
              into the editor for a final creative touch.
            </p>

            <motion.div
              whileHover={{ x: 4 }}
              className="max-w-md rounded-2xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur-md sm:p-5"
            >
              <div className="flex gap-3">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />

                <p className="text-xs font-medium leading-relaxed text-gray-400 sm:text-sm">
                  Customize scenes, characters, voiceover or music before
                  exporting whenever you want.
                </p>
              </div>
            </motion.div>
          </div>

          {/* final video */}
          <motion.div
            whileHover={{
              scale: 1.018,
              rotate: -0.4,
            }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 18,
            }}
            className="relative w-full md:w-[470px] lg:w-[520px]"
          >
            {/* ready badge */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-1 -top-5 z-40 flex items-center gap-2 rounded-full border border-emerald-400/20 bg-[var(--theme-literal-111)]/90 px-3 py-2 text-[10px] font-extrabold text-emerald-300 shadow-xl backdrop-blur-xl sm:right-3"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Video ready
            </motion.div>

            <div className="group/video relative overflow-hidden rounded-[24px] border border-amber-500/30 bg-black shadow-[0_25px_70px_var(--theme-literal-rgba-0-0-0-0p4)] sm:rounded-[30px]">
              <div className="relative h-[240px] w-full overflow-hidden sm:h-[300px]">

                {!imgError.finalVideo ? (
                  <img
                    src={SAMPLE_IMAGES.finalVideo}
                    alt="Final Animated Video"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover/video:scale-[1.07]"
                    onError={() => handleImageError("finalVideo")}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-amber-900/30 p-4 text-amber-100">
                    <span className="mb-1 text-base font-extrabold text-amber-400">
                      Bee Animation Video
                    </span>

                    <span className="text-xs text-gray-400">
                      Ready for Download
                    </span>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />

                {/* play */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.92 }}
                    className="relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-[0_0_45px_var(--theme-literal-rgba-245-158-11-0p4)] sm:h-16 sm:w-16"
                  >
                    <motion.div
                      animate={{
                        scale: [1, 1.5],
                        opacity: [0.4, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                      className="absolute inset-0 rounded-full border border-amber-300"
                    />

                    <Play className="relative ml-1 h-5 w-5 fill-white sm:h-6 sm:w-6" />
                  </motion.div>
                </div>

                {/* fake timeline */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                  <div className="mb-3 h-1 overflow-hidden rounded-full bg-white/20">
                    <motion.div
                      animate={{
                        width: ["8%", "88%", "8%"],
                      }}
                      transition={{
                        duration: 7,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <p className="truncate text-[10px] font-bold text-white/80 sm:text-xs">
                      Professor Buzz • Gravity Explained
                    </p>

                    <motion.button
                      whileHover={{
                        scale: 1.05,
                        y: -2,
                      }}
                      whileTap={{ scale: 0.96 }}
                      className="flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-[10px] font-extrabold text-white shadow-xl sm:px-5 sm:text-xs"
                    >
                      <Download className="h-4 w-4" />
                      Download
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>

            {/* pointer decoration */}
            <motion.div
              animate={{
                y: [0, 7, 0],
                x: [0, -3, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="absolute -bottom-4 right-10 hidden sm:block"
            >
              <MousePointer2 className="h-7 w-7 text-amber-400 drop-shadow-lg" />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  </div>
</section>

      {/* ================= SECTION 3: SAMPLES GALLERY ================= */}
   <GallerySection/>
    </div>
  );
};

export default Evolution;
