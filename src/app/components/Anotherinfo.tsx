"use client";

import { motion } from "framer-motion";
import React from "react";
import SectionHeading from "./common/SectionHeading";

/* -------------------------------------------------------------------------- */
/*                                  DATA                                      */
/* -------------------------------------------------------------------------- */

const CAROUSEL_CARDS = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=500&auto=format&fit=crop",
    title: "Wild Stories",
    x: -315,
    y: 24,
    rotate: -13,
    scale: 0.72,
    opacity: 0.72,
    blur: 1.5,
    zIndex: 1,
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=500&auto=format&fit=crop",
    title: "Dream Worlds",
    x: -220,
    y: -6,
    rotate: -8,
    scale: 0.84,
    opacity: 0.9,
    blur: 0,
    zIndex: 2,
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=700&auto=format&fit=crop",
    title: "Characters",
    x: -125,
    y: -34,
    rotate: -4,
    scale: 0.96,
    opacity: 1,
    blur: 0,
    zIndex: 3,
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=500&auto=format&fit=crop",
    title: "Magic Scenes",
    x: 125,
    y: -34,
    rotate: 4,
    scale: 0.96,
    opacity: 1,
    blur: 0,
    zIndex: 3,
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=500&auto=format&fit=crop",
    title: "Tiny Adventures",
    x: 220,
    y: -6,
    rotate: 8,
    scale: 0.84,
    opacity: 0.9,
    blur: 0,
    zIndex: 2,
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=500&auto=format&fit=crop",
    title: "Big Ideas",
    x: 315,
    y: 24,
    rotate: 13,
    scale: 0.72,
    opacity: 0.72,
    blur: 1.5,
    zIndex: 1,
  },
];

const floatingDecorations = [
  {
    className:
      "left-[7%] top-[14%] h-4 w-4 bg-amber-300",
    delay: 0,
  },
  {
    className:
      "right-[9%] top-[24%] h-3 w-3 bg-orange-300",
    delay: 0.4,
  },
  {
    className:
      "left-[14%] top-[52%] h-3 w-3 bg-amber-400",
    delay: 0.8,
  },
  {
    className:
      "right-[16%] top-[58%] h-4 w-4 bg-orange-400",
    delay: 1.1,
  },
];

/* -------------------------------------------------------------------------- */
/*                                COMPONENT                                   */
/* -------------------------------------------------------------------------- */

const Anotherinfo: React.FC = () => {
  return (
    <section
      className="
        relative
        isolate
        w-full
        overflow-hidden
        bg-[var(--theme-literal-fffdf8)]
        px-4
        pb-14
        pt-14
        font-sans
        text-slate-950
        sm:px-6
        sm:pb-28
        sm:pt-24
        lg:px-8
      "
    >
      {/* ------------------------------------------------------------------ */}
      {/* BACKGROUND                                                         */}
      {/* ------------------------------------------------------------------ */}

      <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        {/* giant pastel washes */}
        <div className="absolute -left-44 -top-40 h-[480px] w-[480px] rounded-full bg-amber-200/45 blur-[90px]" />

        <div className="absolute -right-32 top-10 h-[480px] w-[480px] rounded-full bg-orange-200/35 blur-[100px]" />

        <div className="absolute bottom-[-240px] left-1/2 h-[580px] w-[900px] -translate-x-1/2 rounded-[50%] bg-amber-200/60 blur-[110px]" />

        <div className="absolute left-[38%] top-[26%] h-[300px] w-[300px] rounded-full bg-orange-200/25 blur-[100px]" />

        {/* dotted pattern */}
        <div
          className="absolute inset-0 opacity-[0.25]"
          style={{
            backgroundImage:
              "radial-gradient(var(--theme-literal-rgba-15-23-42-0p22) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            maskImage:
              "linear-gradient(to bottom, black 0%, black 55%, transparent 95%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 55%, transparent 95%)",
          }}
        />

        {/* gradient grid */}
        <div
          className="absolute left-1/2 top-[380px] h-[600px] w-[1200px] -translate-x-1/2 opacity-[0.14]"
          style={{
            transform:
              "translateX(-50%) perspective(900px) rotateX(66deg)",
            transformOrigin: "top",
            backgroundImage: `
              linear-gradient(to right, var(--theme-literal-rgba-245-158-11-0p7) 1px, transparent 1px),
              linear-gradient(to bottom, var(--theme-literal-rgba-245-158-11-0p7) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
            maskImage:
              "linear-gradient(to bottom, black, transparent 88%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black, transparent 88%)",
          }}
        />
      </div>

      {/* funky large background words */}

      <div className="pointer-events-none absolute left-[-30px] top-[300px] -z-10 hidden -rotate-90 select-none text-[100px] font-black uppercase tracking-[-0.08em] text-black/[0.025] lg:block">
        IMAGINE
      </div>

      <div className="pointer-events-none absolute right-[-150px] top-[480px] -z-10 hidden rotate-90 select-none text-[110px] font-black uppercase tracking-[-0.08em] text-black/[0.025] lg:block">
        CREATE
      </div>

      {/* floating dots */}

      {floatingDecorations.map((item, index) => (
        <motion.div
          key={index}
          className={`pointer-events-none absolute z-10 rounded-full shadow-md ${item.className}`}
          animate={{
            y: [0, -14, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: item.delay,
          }}
        />
      ))}

      {/* ------------------------------------------------------------------ */}
      {/* HEADING                                                            */}
      {/* ------------------------------------------------------------------ */}

      <div className="relative z-20 mx-auto mb-7 max-w-4xl text-center sm:mb-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: -10 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="
            relative
            mb-5
            inline-flex
            items-center
            gap-2
            rounded-full
            border
            border-orange-200
            bg-white/75
            px-4
            py-2
            text-[10px]
            font-black
            uppercase
            tracking-[0.18em]
            text-orange-700
            shadow-[0_10px_30px_var(--theme-literal-rgba-249-115-22-0p10)]
            backdrop-blur-xl
            sm:text-xs
          "
        >
          <motion.span
            animate={{ rotate: [0, 14, -10, 0] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            ✨
          </motion.span>

          Powered by ToonBee AI

          <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-amber-400 text-[9px] text-amber-950 shadow-md">
            !
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading
            title="Toon Videos Have"
            highlight="Never Been This Fun."
            description="Turn a simple idea into characters, scenes, voices and animated stories without wrestling with complicated creative software."
            align="center"
            className="max-w-3xl"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="
            mx-auto
            mt-5
            max-w-2xl
            text-sm
            font-medium
            leading-6
            text-slate-500
            sm:text-base
          "
        >
          Turn a simple idea into characters, scenes, voices and animated
          stories — without wrestling with complicated creative software.
        </motion.p>

        {/* little sticker row */}

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {["🎬 AI Scenes", "🎤 Voices", "🪄 Magic", "⚡ Super Fast"].map(
            (item, index) => (
              <motion.span
                key={item}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 + 0.25 }}
                whileHover={{
                  y: -3,
                  rotate: index % 2 === 0 ? -2 : 2,
                }}
                className="
                  cursor-default
                  rounded-xl
                  border
                  border-amber-200/80
                  bg-white/85
                  px-3
                  py-1.5
                  text-[10px]
                  font-extrabold
                  text-amber-800
                  shadow-[0_10px_24px_var(--theme-literal-rgba-245-158-11-0p08)]
                  backdrop-blur-md
                  sm:text-xs
                "
              >
                {item}
              </motion.span>
            ),
          )}
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* EXPERIENCE                                                         */}
      {/* ------------------------------------------------------------------ */}

      <div
        className="
          relative
          z-10
          mx-auto
          h-[390px]
          w-full
          max-w-7xl
          sm:h-[610px]
          lg:h-[650px]
        "
      >
        {/* -------------------------------------------------------------- */}
        {/* REAR 3D GALLERY                                                */}
        {/* -------------------------------------------------------------- */}

        <div className="pointer-events-none absolute inset-x-0 top-[35px] hidden h-[390px] sm:block">
          <div
            className="relative h-full w-full"
            style={{
              perspective: "1400px",
              perspectiveOrigin: "50% 45%",
            }}
          >
            {CAROUSEL_CARDS.map((card, index) => (
              <motion.div
                key={card.id}
                initial={{
                  opacity: 0,
                  y: 40,
                  scale: 0.8,
                }}
                whileInView={{
                  opacity: card.opacity,
                  y: 0,
                  scale: 1,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.75,
                  delay: index * 0.055,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="
                  absolute
                  left-1/2
                  top-1/2
                  h-[310px]
                  w-[170px]
                "
                style={{
                  transform: "translate(-50%, -50%)",
                  zIndex: card.zIndex,
                }}
              >
                <motion.div
                  animate={{
                    y: [0, -7, 0],
                  }}
                  transition={{
                    duration: 4 + index * 0.3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.2,
                  }}
                  className="
                    relative
                    h-full
                    w-full
                    overflow-hidden
                    rounded-[28px]
                    border-[5px]
                    border-white
                    bg-white
                    shadow-[0_28px_60px_var(--theme-literal-rgba-15-23-42-0p15)]
                  "
                  style={{
                    transform: `
                      translate3d(${card.x}px, ${card.y}px, 0)
                      rotate(${card.rotate}deg)
                      scale(${card.scale})
                    `,
                    filter: `blur(${card.blur}px)`,
                  }}
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/70">
                      ToonBee
                    </div>

                    <p className="mt-0.5 text-sm font-black text-white">
                      {card.title}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* colorful ground aura */}

        <div
          className="
            pointer-events-none
            absolute
            left-1/2
            top-[245px]
            h-[280px]
            w-[90%]
            max-w-[900px]
            -translate-x-1/2
            rounded-[50%]
            bg-gradient-to-r
            from-amber-200/60
            via-orange-200/55
            to-amber-300/45
            blur-[70px]
          "
        />

        {/* -------------------------------------------------------------- */}
        {/* MAIN APP CARD                                                   */}
        {/* -------------------------------------------------------------- */}

        <motion.div
          initial={{
            opacity: 0,
            y: 45,
            scale: 0.95,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            absolute
            left-1/2
            top-[65px]
            z-20
            w-[96%]
            max-w-3xl
            -translate-x-1/2
            rounded-[26px]
            border
            border-white/80
            bg-white/90
            p-2
            shadow-[0_35px_90px_-30px_var(--theme-literal-rgba-51-31-16-0p32)]
            backdrop-blur-2xl
            sm:top-[145px]
            sm:rounded-[34px]
            sm:p-3
          "
        >
          {/* little decorative corners */}

          <div className="absolute -left-4 -top-4 h-9 w-9 rounded-full bg-yellow-300 shadow-md sm:h-11 sm:w-11">
            <span className="absolute inset-0 flex items-center justify-center text-lg">
              ✦
            </span>
          </div>

          <div className="absolute -right-3 -top-5 rotate-12 rounded-xl bg-pink-500 px-3 py-1.5 text-[9px] font-black uppercase tracking-wider text-white shadow-lg sm:text-[10px]">
            AI POWERED
          </div>

          <div
            className="
              overflow-hidden
              rounded-[21px]
              border
              border-slate-200/80
              bg-[var(--theme-literal-fffefa)]
              sm:rounded-[28px]
            "
          >
            {/* window header */}

            <div
              className="
                flex
                h-12
                items-center
                justify-between
                border-b
                border-slate-200/70
                px-3
                sm:h-14
                sm:px-5
              "
            >
              <div className="flex items-center gap-3">
                <div className="hidden gap-1.5 sm:flex">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                </div>

                <div className="flex items-center gap-1 font-black tracking-[-0.04em]">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 text-xs text-white shadow-sm">
                    ✦
                  </span>

                  <span className="text-sm sm:text-base">
                    Toon
                    <span className="text-orange-500">Bee</span>
                  </span>
                </div>
              </div>

              <div className="hidden items-center gap-1 rounded-xl bg-slate-100 p-1 md:flex">
                <span className="rounded-lg bg-white px-3 py-1.5 text-[9px] font-black text-slate-800 shadow-sm">
                  ✨ Studio
                </span>

                <span className="px-3 py-1.5 text-[9px] font-bold text-slate-400">
                  Characters
                </span>

                <span className="px-3 py-1.5 text-[9px] font-bold text-slate-400">
                  Library
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className="
                    rounded-full
                    border
                    border-orange-200
                    bg-orange-50
                    px-2.5
                    py-1
                    text-[9px]
                    font-black
                    text-orange-700
                  "
                >
                  ⚡ 1,500
                </span>

                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-orange-500 text-[9px] font-black text-white shadow-sm">
                  P
                </div>
              </div>
            </div>

            {/* app body */}

            <div className="grid grid-cols-12 gap-2 p-2 sm:gap-3 sm:p-3">
              {/* sidebar */}

              <div
                className="
                  col-span-4
                  space-y-2
                  rounded-2xl
                  border
                  border-slate-200/80
                  bg-white
                  p-2
                  shadow-sm
                  sm:p-3
                "
              >
                <div className="mb-1 flex items-center justify-between">
                  <div className="text-[9px] font-black text-slate-800 sm:text-[11px]">
                    ✨ Scene magic
                  </div>

                  <span className="hidden rounded-md bg-amber-50 px-1.5 py-0.5 text-[7px] font-bold text-amber-700 sm:block">
                    SLIDE 01
                  </span>
                </div>

                {[
                  ["🖼️", "Visual", "Ready"],
                  ["🎬", "Motion", "Ready"],
                  ["🎤", "Voice", "Add"],
                ].map(([icon, label, state], index) => (
                  <motion.div
                    key={label}
                    whileHover={{
                      x: 3,
                      scale: 1.01,
                    }}
                    className={`
                      flex
                      items-center
                      justify-between
                      rounded-xl
                      border
                      px-2
                      py-2
                      ${
                        index === 0
                          ? "border-orange-200 bg-orange-50/70"
                          : "border-slate-100 bg-slate-50/70"
                      }
                    `}
                  >
                    <div className="flex min-w-0 items-center gap-1.5">
                      <span className="text-[10px]">{icon}</span>

                      <span className="truncate text-[8px] font-bold text-slate-600 sm:text-[10px]">
                        {label}
                      </span>
                    </div>

                    <span
                      className={`
                        hidden
                        rounded-full
                        px-1.5
                        py-0.5
                        text-[7px]
                        font-black
                        sm:inline
                        ${
                          index === 0
                            ? "bg-orange-500 text-white"
                            : "bg-white text-slate-400"
                        }
                      `}
                    >
                      {state}
                    </span>
                  </motion.div>
                ))}

                <div className="hidden pt-1 sm:block">
                  <div className="mb-1.5 flex justify-between text-[8px] font-bold text-slate-400">
                    <span>Creativity</span>
                    <span>82%</span>
                  </div>

                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "82%" }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.7,
                        duration: 1.3,
                      }}
                      className="h-full rounded-full bg-gradient-to-r from-amber-400 via-orange-500 to-amber-600"
                    />
                  </div>
                </div>
              </div>

              {/* canvas */}

              <div
                className="
                  group
                  relative
                  col-span-8
                  aspect-[16/10]
                  overflow-hidden
                  rounded-2xl
                  bg-slate-900
                  shadow-inner
                  sm:aspect-video
                "
              >
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop"
                  alt="Generated scene"
                  className="
                    h-full
                    w-full
                    object-cover
                    transition-transform
                    duration-700
                    group-hover:scale-[1.025]
                  "
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/5" />

                {/* canvas tags */}

                <div className="absolute left-2 top-2 flex gap-1.5 sm:left-3 sm:top-3">
                  <span className="rounded-lg bg-white/90 px-2 py-1 text-[7px] font-black text-slate-800 shadow-sm backdrop-blur-md sm:text-[8px]">
                    ✨ AI SCENE
                  </span>

                  <span className="hidden rounded-lg bg-black/35 px-2 py-1 text-[8px] font-bold text-white backdrop-blur-md sm:inline">
                    16:9
                  </span>
                </div>

                {/* play */}

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.94 }}
                  className="
                    absolute
                    left-1/2
                    top-1/2
                    flex
                    h-11
                    w-11
                    -translate-x-1/2
                    -translate-y-1/2
                    items-center
                    justify-center
                    rounded-full
                    border-[3px]
                    border-white
                    bg-orange-500
                    text-sm
                    text-white
                    shadow-[0_12px_35px_var(--theme-literal-rgba-249-115-22-0p45)]
                    sm:h-14
                    sm:w-14
                  "
                  aria-label="Play video"
                >
                  <span className="ml-0.5">▶</span>
                </motion.button>

                {/* player bar */}

                <div
                  className="
                    absolute
                    bottom-0
                    inset-x-0
                    flex
                    items-center
                    gap-2
                    bg-black/40
                    px-3
                    py-2
                    backdrop-blur-md
                  "
                >
                  <span className="text-[8px] text-white">▶</span>

                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/25">
                    <div className="h-full w-[64%] rounded-full bg-white" />
                  </div>

                  <span className="hidden text-[7px] font-semibold text-white/70 sm:block">
                    00:06 / 00:10
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* -------------------------------------------------------------- */}
        {/* FLOATING PROMPT                                                 */}
        {/* -------------------------------------------------------------- */}

        <motion.div
          initial={{ opacity: 0, x: -30, y: 20 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true }}
          transition={{
            delay: 0.45,
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          animate={{
            y: [0, -6, 0],
          }}
          className="
            absolute
            bottom-[18px]
            left-[2%]
            z-30
            hidden
            w-[210px]
            -rotate-2
            sm:bottom-[20px]
            sm:left-[6%]
            sm:block
            sm:w-[290px]
            lg:left-[12%]
          "
        >
          <div
            className="
              relative
              rounded-[22px]
              border
              border-orange-200
              bg-white/95
              p-3
              shadow-[0_25px_60px_var(--theme-literal-rgba-249-115-22-0p18)]
              backdrop-blur-xl
              sm:p-4
            "
          >
            <div className="absolute -left-3 -top-3 flex h-8 w-8 items-center justify-center rounded-xl bg-yellow-300 text-sm shadow-md">
              💡
            </div>

            <div className="mb-2 ml-4 text-[8px] font-black uppercase tracking-[0.16em] text-orange-500 sm:text-[9px]">
              YOUR IDEA
            </div>

            <p className="text-[10px] font-extrabold leading-4 text-slate-800 sm:text-[13px] sm:leading-5">
              “A man driving an open car during a sunny summer adventure...”
            </p>

            <div className="mt-3 flex items-center justify-between">
              <div className="flex -space-x-1.5">
                {["🎬", "🎤", "✨"].map((emoji) => (
                  <div
                    key={emoji}
                    className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-slate-100 text-[9px]"
                  >
                    {emoji}
                  </div>
                ))}
              </div>

              <motion.button
                whileHover={{
                  scale: 1.05,
                  rotate: 1,
                }}
                whileTap={{ scale: 0.96 }}
                className="
                  rounded-xl
                  bg-gradient-to-r
                  from-amber-500
                  via-orange-500
                  to-amber-600
                  px-3
                  py-2
                  text-[8px]
                  font-black
                  uppercase
                  tracking-wider
                  text-white
                  shadow-lg
                  shadow-orange-500/20
                  sm:px-4
                  sm:text-[9px]
                "
              >
                ✨ Generate
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* -------------------------------------------------------------- */}
        {/* FLOATING EXPORT CARD                                           */}
        {/* -------------------------------------------------------------- */}

        <motion.div
          initial={{
            opacity: 0,
            x: 35,
            rotate: 10,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
            rotate: 5,
          }}
          viewport={{ once: true }}
          transition={{
            delay: 0.55,
            duration: 0.7,
          }}
          whileHover={{
            rotate: 0,
            y: -5,
          }}
          className="
            absolute
            bottom-[4px]
            right-[2%]
            z-30
            hidden
            w-[145px]
            cursor-default
            sm:block
            lg:right-[11%]
            lg:w-[165px]
          "
        >
          <div
            className="
              overflow-hidden
              rounded-[25px]
              border-[4px]
              border-white
              bg-gradient-to-br from-amber-500 to-orange-600
              p-2
              shadow-[0_25px_60px_var(--theme-literal-rgba-245-158-11-0p25)]
            "
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[17px]">
              <img
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&auto=format&fit=crop"
                alt="Generated artwork"
                className="h-full w-full object-cover"
              />

              <div className="absolute right-2 top-2 rounded-full bg-white px-2 py-1 text-[7px] font-black text-orange-600 shadow">
                READY ✓
              </div>
            </div>

            <div className="px-1 pb-1 pt-2 text-white">
              <p className="text-[8px] font-bold uppercase tracking-[0.14em] text-white/60">
                YOUR CREATION
              </p>

              <p className="mt-0.5 text-[11px] font-black">
                Ready to export!
              </p>
            </div>
          </div>
        </motion.div>

        {/* -------------------------------------------------------------- */}
        {/* DECORATIVE STICKERS                                             */}
        {/* -------------------------------------------------------------- */}

        <motion.div
          animate={{
            rotate: [-8, -3, -8],
            y: [0, -4, 0],
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            left-[1%]
            top-[105px]
            z-30
            hidden
            rounded-xl
            bg-amber-300
            px-3
            py-2
            text-[9px]
            font-black
            uppercase
            tracking-wider
            text-slate-950
            shadow-lg
            md:block
          "
        >
          ZERO BORING ✦
        </motion.div>

        <motion.div
          animate={{
            rotate: [7, 3, 7],
            y: [0, 5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            right-[2%]
            top-[105px]
            z-30
            hidden
            rounded-xl
            bg-orange-500
            px-3
            py-2
            text-[9px]
            font-black
            uppercase
            tracking-wider
            text-white
            shadow-lg
            md:block
          "
        >
          MAKE IT WEIRD ✨
        </motion.div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* BOTTOM MINI MESSAGE                                                */}
      {/* ------------------------------------------------------------------ */}

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-20 mx-auto mt-2 flex max-w-xl justify-center sm:mt-4"
      >
        <div
          className="
            flex
            items-center
            gap-3
            rounded-full
            border
            border-slate-200
            bg-white/70
            px-4
            py-2
            text-[10px]
            font-bold
            text-slate-500
            shadow-sm
            backdrop-blur-xl
            sm:text-xs
          "
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
          </span>

          From weird idea → finished toon in minutes

          <span className="text-orange-500">→</span>
        </div>
      </motion.div>
    </section>
  );
};

export default Anotherinfo;
