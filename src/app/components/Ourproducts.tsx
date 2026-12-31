"use client";

import { motion } from "framer-motion";
import React, { useState } from "react";
import DottedSpiralArrow from "./common/DottedSpiralArrow";
import SectionHeading from "./common/SectionHeading";

interface FloatingCardProps {
  src: string;
  className?: string;
  rotate?: number;
}

const FloatingCard: React.FC<FloatingCardProps> = ({
  src,
  className = "",
  rotate = 0,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.85,
        rotate: rotate - 3,
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
        rotate,
      }}
      viewport={{ once: true }}
      animate={{
        y: [0, -7, 0],
      }}
      transition={{
        opacity: { duration: 0.5 },
        scale: { duration: 0.5 },
        rotate: { duration: 0.5 },
        y: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      className={`
        absolute
        z-0
        aspect-[4/3]
        overflow-hidden
        rounded-2xl
        border-2
        border-white/80
        bg-white/60
        p-1
        shadow-[0_14px_40px_var(--theme-literal-rgba-245-158-11-0p15)]
        backdrop-blur-sm
        pointer-events-none
        ${className}
      `}
    >
      <div className="h-full w-full overflow-hidden rounded-xl bg-amber-50">
        {!hasError ? (
          <img
            src={src}
            alt="Preview thumbnail"
            className="h-full w-full object-cover"
            onError={() => setHasError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-amber-100 text-[10px] font-semibold text-amber-800">
            Preview
          </div>
        )}
      </div>
    </motion.div>
  );
};


const TechPlaygroundBackground = () => {
  const pulse = {
    duration: 3.8,
    repeat: Infinity,
    ease: "easeInOut" as const,
  };

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Keep the original section palette; this only adds depth on top. */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,var(--theme-literal-rgba-251-191-36-0p20),transparent_24%),radial-gradient(circle_at_90%_35%,var(--theme-literal-rgba-249-115-22-0p15),transparent_26%),radial-gradient(circle_at_25%_75%,var(--theme-literal-rgba-244-63-94-0p07),transparent_22%),radial-gradient(circle_at_85%_80%,var(--theme-literal-rgba-16-185-129-0p06),transparent_20%),linear-gradient(to_bottom,var(--theme-literal-fffdf8),#fff7e8_50%,var(--theme-literal-f9e4bd))]" />

      {/* A very faint overall paper/grid texture. The middle stays calm. */}
      <div className="absolute inset-0 opacity-[0.045] [background-image:linear-gradient(var(--theme-literal-rgba-217-119-6-0p16)_1px,transparent_1px),linear-gradient(90deg,var(--theme-literal-rgba-217-119-6-0p16)_1px,transparent_1px)] [background-size:42px_42px] [mask-image:linear-gradient(to_right,black_0%,black_17%,transparent_36%,transparent_64%,black_83%,black_100%)]" />
      <div className="absolute inset-0 opacity-[0.22] [background-image:radial-gradient(var(--theme-literal-rgba-217-119-6-0p72)_1.15px,transparent_1.15px)] [background-size:22px_22px] [mask-image:linear-gradient(to_right,black_0%,black_14%,transparent_30%,transparent_70%,black_86%,black_100%)] sm:[background-size:26px_26px]" />

      {/* Soft side washes make the patterns feel printed into the background. */}
      <div className="absolute -left-28 top-[8%] h-[28rem] w-[20rem] rounded-full bg-amber-300/20 blur-[95px]" />
      <div className="absolute -right-32 top-[31%] h-[32rem] w-[22rem] rounded-full bg-orange-300/20 blur-[105px]" />
      <div className="absolute -left-36 bottom-[7%] h-[30rem] w-[22rem] rounded-full bg-rose-200/15 blur-[110px]" />

      {/* LEFT TECH RAIL -------------------------------------------------- */}
      <div className="absolute left-0 top-0 h-full w-[72px] sm:w-[115px] md:w-[155px] lg:w-[215px]">
        <svg
          className="h-full w-full overflow-visible"
          viewBox="0 0 220 1600"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <linearGradient id="leftCircuit" x1="0" y1="0" x2="220" y2="0">
              <stop stopColor="var(--theme-primary)" stopOpacity="0.18" />
              <stop offset="0.55" stopColor="var(--theme-primary)" stopOpacity="0.34" />
              <stop offset="1" stopColor="var(--theme-literal-fb923c)" stopOpacity="0.08" />
            </linearGradient>
            <linearGradient id="leftSignal" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="var(--theme-primary)" stopOpacity="0.35" />
              <stop offset="0.5" stopColor="var(--theme-secondary)" stopOpacity="0.24" />
              <stop offset="1" stopColor="var(--theme-success)" stopOpacity="0.24" />
            </linearGradient>
          </defs>

          {/* Long circuit traces */}
          <motion.path
            d="M0 125 H58 Q72 125 72 140 V205 Q72 220 88 220 H152 Q168 220 168 236 V315"
            stroke="url(#leftCircuit)"
            strokeWidth="3"
            strokeLinecap="round"
            animate={{ pathLength: [0.72, 1, 0.72], opacity: [0.45, 0.9, 0.45] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M0 435 H92 Q108 435 108 451 V520 Q108 536 124 536 H198"
            stroke="url(#leftCircuit)"
            strokeWidth="2.5"
            strokeDasharray="8 11"
            animate={{ strokeDashoffset: [0, -76] }}
            transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
          />
          <motion.path
            d="M0 820 H45 Q61 820 61 836 V905 Q61 921 77 921 H143 Q159 921 159 937 V1010 Q159 1026 177 1026 H218"
            stroke="url(#leftSignal)"
            strokeWidth="3"
            strokeLinecap="round"
            animate={{ opacity: [0.3, 0.75, 0.3] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M0 1260 H75 Q91 1260 91 1276 V1345 Q91 1361 107 1361 H190"
            stroke="url(#leftCircuit)"
            strokeWidth="2.5"
            strokeDasharray="5 10"
            animate={{ strokeDashoffset: [0, -60] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          />

          {/* Circuit pads */}
          {[125, 220, 315, 435, 536, 820, 921, 1026, 1260, 1361].map((cy, index) => (
            <motion.circle
              key={`left-node-${cy}`}
              cx={index % 3 === 0 ? 58 : index % 3 === 1 ? 108 : 160}
              cy={cy}
              r={index % 2 === 0 ? 5 : 4}
              fill={index % 3 === 0 ? "var(--theme-primary)" : index % 3 === 1 ? "var(--theme-literal-fb923c)" : "var(--theme-success)"}
              animate={{ opacity: [0.2, 0.72, 0.2], scale: [0.85, 1.18, 0.85] }}
              transition={{ ...pulse, delay: index * 0.22 }}
            />
          ))}

          {/* playful signal waves */}
          <motion.path
            d="M18 650 C46 620 74 680 102 650 C130 620 158 680 190 650"
            stroke="var(--theme-primary)"
            strokeOpacity="0.18"
            strokeWidth="7"
            strokeLinecap="round"
            animate={{ y: [0, -8, 0], opacity: [0.12, 0.28, 0.12] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
          <path
            d="M18 1110 L45 1084 L72 1110 L99 1084 L126 1110 L153 1084 L180 1110"
            stroke="var(--theme-literal-fb923c)"
            strokeOpacity="0.18"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Pixel / code blocks attached to the rail rather than floating randomly. */}
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [-4, -1, -4] }}
          transition={{ duration: 5.6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1 top-[21%] grid grid-cols-3 gap-1 opacity-40 sm:left-4"
        >
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <span
              key={item}
              className={`h-2.5 w-2.5 rounded-[3px] ${
                [0, 4, 8].includes(item)
                  ? "bg-amber-400/80"
                  : [2, 6].includes(item)
                    ? "bg-orange-400/60"
                    : "border border-amber-500/25 bg-white/30"
              }`}
            />
          ))}
        </motion.div>

        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="absolute -left-6 top-[56%] h-20 w-20 rounded-full border-2 border-dashed border-amber-500/15 sm:h-28 sm:w-28"
        >
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-amber-400/50" />
          <span className="absolute bottom-4 left-1/2 h-1.5 w-1.5 rounded-full bg-emerald-400/40" />
        </motion.div>
      </div>

      {/* RIGHT TECH RAIL ------------------------------------------------- */}
      <div className="absolute right-0 top-0 h-full w-[72px] sm:w-[115px] md:w-[155px] lg:w-[215px]">
        <svg
          className="h-full w-full overflow-visible"
          viewBox="0 0 220 1600"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <linearGradient id="rightCircuit" x1="220" y1="0" x2="0" y2="0">
              <stop stopColor="var(--theme-secondary)" stopOpacity="0.18" />
              <stop offset="0.5" stopColor="var(--theme-literal-fb923c)" stopOpacity="0.34" />
              <stop offset="1" stopColor="var(--theme-primary)" stopOpacity="0.18" />
            </linearGradient>
          </defs>

          <motion.path
            d="M220 195 H156 Q140 195 140 211 V278 Q140 294 124 294 H54 Q38 294 38 310 V390"
            stroke="url(#rightCircuit)"
            strokeWidth="3"
            strokeLinecap="round"
            animate={{ pathLength: [0.76, 1, 0.76], opacity: [0.4, 0.88, 0.4] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M220 570 H172 Q156 570 156 586 V650 Q156 666 140 666 H28"
            stroke="url(#rightCircuit)"
            strokeWidth="2.5"
            strokeDasharray="7 10"
            animate={{ strokeDashoffset: [0, 72] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: "linear" }}
          />
          <motion.path
            d="M220 930 H184 Q168 930 168 946 V1015 Q168 1031 152 1031 H89 Q73 1031 73 1047 V1138 Q73 1154 55 1154 H0"
            stroke="url(#rightCircuit)"
            strokeWidth="3"
            strokeLinecap="round"
            animate={{ opacity: [0.26, 0.72, 0.26] }}
            transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M220 1390 H137 Q121 1390 121 1374 V1320 Q121 1304 105 1304 H22"
            stroke="url(#rightCircuit)"
            strokeWidth="2.5"
            strokeDasharray="5 9"
            animate={{ strokeDashoffset: [0, 58] }}
            transition={{ duration: 5.4, repeat: Infinity, ease: "linear" }}
          />

          {[195, 294, 390, 570, 666, 930, 1031, 1154, 1304, 1390].map((cy, index) => (
            <motion.circle
              key={`right-node-${cy}`}
              cx={index % 3 === 0 ? 158 : index % 3 === 1 ? 112 : 58}
              cy={cy}
              r={index % 2 === 0 ? 5 : 4}
              fill={index % 3 === 0 ? "var(--theme-literal-fb923c)" : index % 3 === 1 ? "var(--theme-primary)" : "var(--theme-info)"}
              animate={{ opacity: [0.18, 0.7, 0.18], scale: [0.85, 1.2, 0.85] }}
              transition={{ ...pulse, delay: 0.35 + index * 0.2 }}
            />
          ))}

          <motion.path
            d="M28 470 C55 440 82 500 109 470 C136 440 163 500 194 470"
            stroke="var(--theme-literal-fb923c)"
            strokeOpacity="0.18"
            strokeWidth="7"
            strokeLinecap="round"
            animate={{ y: [0, 8, 0], opacity: [0.12, 0.28, 0.12] }}
            transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
          />
          <path
            d="M35 1225 L62 1199 L89 1225 L116 1199 L143 1225 L170 1199 L197 1225"
            stroke="var(--theme-primary)"
            strokeOpacity="0.18"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <motion.div
          animate={{ y: [0, 9, 0], rotate: [4, 1, 4] }}
          transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-1 top-[18%] opacity-30 sm:right-4"
        >
          <div className="rounded-xl border border-orange-400/25 bg-white/20 p-2 shadow-sm backdrop-blur-[2px]">
            <div className="mb-1.5 flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-400/55" />
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400/70" />
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/55" />
            </div>
            <div className="space-y-1">
              <span className="block h-1 w-7 rounded-full bg-amber-500/35" />
              <span className="block h-1 w-5 rounded-full bg-orange-500/25" />
              <span className="block h-1 w-8 rounded-full bg-amber-500/20" />
            </div>
          </div>
        </motion.div>

        <motion.div
          animate={{ rotate: [360, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -right-7 top-[63%] h-20 w-20 rounded-[28px] border-2 border-dashed border-orange-500/15 sm:h-28 sm:w-28"
        >
          <span className="absolute left-3 top-2 h-2 w-2 rounded-full bg-orange-400/45" />
          <span className="absolute bottom-3 right-1/3 h-1.5 w-1.5 rounded-full bg-sky-400/35" />
        </motion.div>
      </div>

      {/* Side-confined doodle accents that repeat the playful/kids theme. */}
      <motion.div
        animate={{ rotate: [-8, -2, -8], scale: [1, 1.05, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-2 top-[39%] hidden text-3xl font-black text-amber-500/15 sm:block md:left-5 md:text-4xl"
      >
        &lt;/&gt;
      </motion.div>
      <motion.div
        animate={{ rotate: [7, 1, 7], y: [0, -7, 0] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-2 top-[44%] hidden text-3xl font-black text-orange-500/15 sm:block md:right-5 md:text-4xl"
      >
        01
      </motion.div>

      {/* Gentle vignette protects center readability without changing the base color. */}
      <div className="absolute inset-y-0 left-1/2 w-[72%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent sm:w-[62%]" />
    </div>
  );
};



export default function CombinedToonbeeSection() {
    const [mainImgError, setMainImgError] = useState(false);

    return (
        // ─── MAIN CONTAINER – full light white→orange gradient ───
        <div className="w-full bg-gradient-to-b from-white via-orange-50/80 to-orange-200/60 text-gray-800 font-sans selection:bg-amber-300 selection:text-gray-900">

      <section
  className="
    relative
    w-full
    overflow-hidden
    px-4
    py-14
    sm:px-5
    sm:py-20
    md:px-6
    md:py-24
    lg:py-28
    select-none
  "
>
  {/* ===================================================== */}
  {/* BACKGROUND — playful tech patterns live at the sides */}
  {/* ===================================================== */}

  <TechPlaygroundBackground />

  {/* ===================================================== */}
  {/* MAIN CONTENT                                          */}
  {/* ===================================================== */}

  <div
    className="
      relative
      z-10
      mx-auto
      flex
      w-full
      max-w-7xl
      flex-col
      items-center
    "
  >
    {/* =================================================== */}
    {/* HEADER                                              */}
    {/* =================================================== */}

    <motion.div
      initial={{ opacity: 0, y: -16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-8 sm:mb-10"
    >
      <SectionHeading title="But Why" highlight="Cartoon Videos?" />
    </motion.div>

    {/* =================================================== */}
    {/* MAIN FEATURE CARD                                   */}
    {/* =================================================== */}

    <motion.div
      initial={{
        opacity: 0,
        y: 25,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{
        y: -5,
      }}
      className="
        group
        relative
        w-full
        overflow-hidden
        rounded-[28px]
        border-2
        border-white
        bg-white/80
        p-5
        shadow-[0_20px_60px_var(--theme-literal-rgba-146-91-12-0p12)]
        backdrop-blur-xl
        transition-colors
        duration-300
        hover:border-amber-400
        sm:rounded-[34px]
        sm:p-7
        md:p-8
        lg:p-10
      "
    >
      <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-amber-400/10 blur-[70px]" />

      <div
        className="
          relative
          grid
          grid-cols-1
          items-center
          gap-7
          md:grid-cols-12
          md:gap-10
          lg:gap-14
        "
      >
        {/* Copy */}
        <div
          className="
            order-2
            space-y-4
            text-left
            md:order-1
            md:col-span-6
            lg:col-span-7
          "
        >
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base lg:text-[18px]">
            <span className="font-black text-slate-950">
              Since childhood
            </span>{" "}
            we&apos;ve all watched cartoons. Before we could even read,
            cartoons taught us{" "}
            <span className="font-black text-slate-950">
              stories, emotions, and lessons.
            </span>
          </p>

          <p className="text-sm leading-relaxed text-slate-700 sm:text-base lg:text-[17px]">
            And even today – when a cartoon starts playing –{" "}
            <span className="font-black text-slate-950">
              something clicks.
            </span>
          </p>

          <div
            className="
              relative
              mt-2
              overflow-hidden
              rounded-2xl
              border
              border-amber-300/50
              bg-amber-50/70
              p-4
              sm:p-5
            "
          >
            <div className="absolute bottom-0 left-0 top-0 w-1 bg-gradient-to-b from-amber-400 to-orange-500" />

            <p className="text-sm font-black leading-relaxed text-slate-950 sm:text-base lg:text-lg">
              You lean in. You watch. You need to see what happens next.
            </p>
          </div>
        </div>

        {/* FIXED PROPORTION IMAGE */}
        <div
          className="
            order-1
            flex
            justify-center
            md:order-2
            md:col-span-6
            lg:col-span-5
          "
        >
          <div
            className="
              relative
              aspect-[16/10]
              w-full
              overflow-hidden
              rounded-[22px]
              border-2
              border-white
              bg-amber-50
              shadow-[0_18px_45px_var(--theme-literal-rgba-245-158-11-0p18)]
            
            "
          >
            {!mainImgError ? (
              <img
                src="https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=900&auto=format&fit=crop"
                alt="Cartoons on TV"
                className="
                  h-full
                  w-full
                  object-cover
                  transition-transform
                  duration-700
                  group-hover:scale-[1.04]
                "
                onError={() => setMainImgError(true)}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-amber-100 p-4 text-center text-xs font-bold text-amber-900">
                Children watching cartoon TV
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent" />
          </div>
        </div>
      </div>
    </motion.div>

    {/* =================================================== */}
    {/* SPIRAL ARROW                                        */}
    {/* =================================================== */}

    <DottedSpiralArrow />

    {/* =================================================== */}
    {/* FACT AREA                                           */}
    {/* Floating cards exist ONLY here                      */}
    {/* =================================================== */}

    <div
      className="
        relative
        w-full
        py-3
        sm:py-5
        lg:px-28
        xl:px-36
      "
    >
      {/* Low-opacity floating cards */}

      <FloatingCard
        src="https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=300&auto=format&fit=crop"
        rotate={-12}
        className="
          -left-2
          top-3
          hidden
          w-28
          opacity-[0.18]
          lg:block
          xl:-left-3
          xl:w-32
        "
      />

      <FloatingCard
        src="https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=300&auto=format&fit=crop"
        rotate={10}
        className="
          -right-2
          top-5
          hidden
          w-28
          opacity-[0.18]
          lg:block
          xl:-right-3
          xl:w-32
        "
      />

      <FloatingCard
        src="https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=300&auto=format&fit=crop"
        rotate={-7}
        className="
          -bottom-3
          left-5
          hidden
          w-24
          opacity-[0.12]
          xl:block
        "
      />

      <FloatingCard
        src="https://plus.unsplash.com/premium_vector-1727494084468-1d1596d4253d?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        rotate={9}
        className="
          -bottom-2
          right-5
          hidden
          w-30
          opacity-[0.12]
          xl:block
        "
      />

      {/* Fact card — intentionally lighter on mobile so it does not feel like a text box */}
      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="
          relative
          z-10
          mx-auto
          max-w-5xl
          overflow-hidden
          px-1
          py-5
          text-center
          sm:rounded-[28px]
          sm:border
          sm:border-white/90
          sm:bg-white/55
          sm:px-8
          sm:py-9
          sm:shadow-[0_18px_60px_var(--theme-literal-rgba-245-158-11-0p10)]
          sm:backdrop-blur-lg
          md:px-10
        "
      >
        {/* Desktop/tablet card glow only. Mobile stays open and airy. */}
        <div className="absolute -left-5 -top-5 hidden h-20 w-20 rounded-full bg-amber-300/20 blur-2xl sm:block" />
        <div className="absolute -bottom-8 right-4 hidden h-24 w-24 rounded-full bg-orange-300/20 blur-2xl sm:block" />

        {/* compact fact marker */}
        <motion.div
          animate={{ rotate: [0, -3, 3, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="relative mx-auto mb-3 flex w-fit items-center gap-2 sm:mb-4"
        >
          <span className="relative grid h-10 w-10 place-items-center rounded-2xl border border-amber-300/70 bg-white/75 text-lg shadow-[0_8px_24px_var(--theme-literal-rgba-245-158-11-0p12)] backdrop-blur-sm sm:h-auto sm:w-auto sm:rounded-full sm:border-emerald-500/40 sm:bg-emerald-50/80 sm:px-3.5 sm:py-1.5 sm:text-sm">
            <span className="sm:mr-1">💡</span>
            <span className="hidden font-black text-emerald-800 sm:inline">Fact</span>
          </span>

          <span className="rounded-full border border-amber-300/60 bg-amber-100/70 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-amber-800 sm:hidden">
            Quick fact
          </span>
        </motion.div>

        {/* Mobile: break the thought into visual beats instead of one dense paragraph. */}
        <div className="relative sm:hidden">
          <h3 className="mx-auto max-w-[21rem] text-[22px] font-black leading-[1.16] tracking-[-0.025em] text-slate-950">
            Cartoons make complex ideas
            <span className="mt-1 block text-amber-500">easy to understand.</span>
          </h3>

          <div className="mx-auto mt-4 flex max-w-[21rem] items-center justify-center gap-2">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-amber-400/55" />
            <span className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-500">
              And they work
            </span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-orange-400/55" />
          </div>

          <div className="mx-auto mt-3 grid max-w-[21rem] grid-cols-3 gap-2">
            {[
              ["🧠", "Teach"],
              ["🎬", "Entertain"],
              ["✨", "Convert"],
            ].map(([icon, label]) => (
              <motion.div
                key={label}
                whileTap={{ scale: 0.96 }}
                className="rounded-2xl border border-white/80 bg-white/55 px-2 py-3 shadow-[0_8px_22px_var(--theme-literal-rgba-146-91-12-0p07)] backdrop-blur-sm"
              >
                <span className="block text-lg">{icon}</span>
                <span className="mt-1 block text-[11px] font-black text-slate-800">
                  {label}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="mx-auto mt-3 flex w-fit items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/75 px-3.5 py-2 text-[11px] font-bold text-slate-600 shadow-sm">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-amber-400 text-[9px] text-amber-950">▶</span>
            <span>
              Best with <strong className="text-amber-700">2–3 min</strong> explainers
            </span>
          </div>
        </div>

        {/* Existing fuller message remains on larger screens. */}
        <div className="relative hidden sm:block">
          <h3
            className="
              relative
              mx-auto
              max-w-3xl
              text-2xl
              font-black
              leading-[1.25]
              tracking-tight
              text-slate-950
              md:text-3xl
              lg:text-[40px]
            "
          >
            Cartoons make complex ideas{" "}
            <span className="text-amber-500">easy to understand</span>, and are
            incredibly effective{" "}
            <span className="relative inline-block">
              at teaching and selling.
              <span className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-gradient-to-r from-amber-400 to-orange-400" />
            </span>
          </h3>

          <p
            className="
              relative
              mx-auto
              mt-5
              max-w-2xl
              text-sm
              font-semibold
              leading-relaxed
              text-slate-600
              md:text-[15px]
            "
          >
            And I&apos;m not talking about short 5 second clips, but about{" "}
            <span className="font-black text-amber-700">
              2–3 minute long explainer videos
            </span>{" "}
            that actually{" "}
            <span className="font-black text-slate-900">
              educate, entertain, and convert.
            </span>
          </p>
        </div>
      </motion.div>
    </div>

    {/* second dotted spiral */}
    <DottedSpiralArrow flip />

    {/* =================================================== */}
    {/* HARD TO CREATE HEADER                               */}
    {/* =================================================== */}

    <motion.div
      initial={{
        opacity: 0,
        y: 18,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-10 max-w-5xl px-2 sm:mb-12"
    >
      <SectionHeading
        title="Cartoon Videos are"
        highlight="Hard To Create"
        description="In order to create a high-converting Cartoon Video you had only 3 options:"
      />
    </motion.div>

    {/* =================================================== */}
    {/* BIG COMPARISON CARDS                                */}
    {/* =================================================== */}

  <div
  className="
    w-full
    space-y-6
    text-left
    sm:space-y-8
  "
>
  {/* ================================================= */}
  {/* OPTION 1                                          */}
  {/* ================================================= */}

  <motion.div
    initial={{
      opacity: 0,
      y: 24,
    }}
    whileInView={{
      opacity: 1,
      y: 0,
    }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    whileHover={{
      y: -6,
    }}
    className="
      group
      relative
      grid
      h-auto
      min-h-[430px]
      w-full
      grid-cols-1
      grid-rows-[180px_auto]
      overflow-hidden
      rounded-[28px]
      border-2
      border-amber-900/30
      bg-[var(--theme-literal-181206)]
      text-white
      shadow-[0_24px_70px_var(--theme-literal-rgba-60-35-0-0p18)]
      transition-all
      duration-300

      hover:border-amber-500/80

      sm:h-[490px]
      sm:min-h-0
      sm:grid-rows-[230px_1fr]
      sm:rounded-[34px]

      md:h-[450px]
      md:grid-cols-12
      md:grid-rows-1
    "
  >
    {/* glow */}
    <div className="pointer-events-none absolute -left-20 top-0 h-52 w-52 rounded-full bg-amber-500/10 blur-[80px]" />

    {/* option badge */}
    <div
      className="
        absolute
        left-4
        top-4
        z-20
        rounded-full
        bg-amber-400
        px-3
        py-1
        text-[10px]
        font-black
        text-black
        shadow-lg

        sm:left-5
        sm:top-5
        sm:px-3.5
        sm:py-1.5
        sm:text-xs
      "
    >
      Option 1
    </div>

    {/* IMAGE */}
    <div
      className="
        order-1
        h-full
        w-full
        overflow-hidden
        rounded-t-[26px]

        sm:rounded-t-[32px]

        md:order-2
        md:col-span-6
        md:rounded-l-none
        md:rounded-r-[32px]
      "
    >
      <img
        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=900&auto=format&fit=crop"
        alt="Manual Vendor Workflows"
        className="
          h-full
          w-full
          object-cover
          transition-transform
          duration-700
          ease-out
          group-hover:scale-[1.04]
        "
      />
    </div>

    {/* TEXT */}
    <div
      className="
        relative
        order-2
        flex
        min-h-0
        flex-col
        justify-center
        space-y-3
        overflow-hidden
        p-5

        sm:space-y-4
        sm:p-7

        md:order-1
        md:col-span-6
        md:p-8

        lg:p-10
      "
    >
      <h3
        className="
          text-xl
          font-black
          text-amber-50
          sm:text-2xl
          lg:text-3xl
        "
      >
        Slow Manual Vendors
      </h3>

      <p
        className="
          text-xs
          leading-relaxed
          text-amber-100/65
          sm:text-sm
          lg:text-base
        "
      >
        Spend countless hours coordinating scattered vendors, burning budget
        and hoping the final build actually works...
      </p>
<div className="flex flex-wrap items-center gap-4 pt-3">
  <motion.div
    whileHover={{ rotate: -4, scale: 1.06 }}
    className="relative flex items-center gap-2"
  >
    <span className="relative z-10 text-4xl sm:text-5xl">
      😐
    </span>

    <div className="relative -ml-2 rotate-[-2deg]">
      <div className="rounded-lg bg-amber-200 px-4 py-2 text-sm font-black text-amber-950 shadow-md sm:text-base">
        Easy for You
      </div>

      <svg
        className="absolute -bottom-2 left-3 h-3 w-[85%]"
        viewBox="0 0 100 10"
        fill="none"
      >
        <path
          d="M2 5 C20 1, 35 9, 50 5 C65 1, 80 9, 98 4"
          stroke="var(--theme-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  </motion.div>

  <motion.div
    whileHover={{ rotate: 4, scale: 1.06 }}
    className="relative flex items-center gap-2"
  >
    <span className="relative z-10 text-4xl sm:text-5xl">
      😭
    </span>

    <div className="relative -ml-2 rotate-[2deg]">
      <div className="rounded-lg bg-red-200 px-4 py-2 text-sm font-black text-red-950 shadow-md sm:text-base">
        Costs a Lot
      </div>

      <svg
        className="absolute -bottom-2 left-3 h-3 w-[85%]"
        viewBox="0 0 100 10"
        fill="none"
      >
        <path
          d="M2 5 C20 9, 35 1, 50 5 C65 9, 80 1, 98 5"
          stroke="var(--theme-error)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  </motion.div>
</div>
    </div>
  </motion.div>

  {/* ================================================= */}
  {/* OPTION 2                                          */}
  {/* ================================================= */}

  <motion.div
    initial={{
      opacity: 0,
      y: 24,
    }}
    whileInView={{
      opacity: 1,
      y: 0,
    }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    whileHover={{
      y: -6,
    }}
    className="
      group
      relative
      grid
      h-auto
      min-h-[430px]
      w-full
      grid-cols-1
      grid-rows-[180px_auto]
      overflow-hidden
      rounded-[28px]
      border-2
      border-amber-900/30
      bg-[var(--theme-literal-181206)]
      text-white
      shadow-[0_24px_70px_var(--theme-literal-rgba-60-35-0-0p18)]
      transition-all
      duration-300

      hover:border-orange-500/80

      sm:h-[490px]
      sm:min-h-0
      sm:grid-rows-[230px_1fr]
      sm:rounded-[34px]

      md:h-[450px]
      md:grid-cols-12
      md:grid-rows-1
    "
  >
    {/* glow */}
    <div className="pointer-events-none absolute -right-20 bottom-0 h-52 w-52 rounded-full bg-orange-500/10 blur-[80px]" />

    {/* option badge */}
    <div
      className="
        absolute
        right-4
        top-4
        z-20
        rounded-full
        bg-orange-400
        px-3
        py-1
        text-[10px]
        font-black
        text-black
        shadow-lg

        sm:right-5
        sm:top-5
        sm:px-3.5
        sm:py-1.5
        sm:text-xs
      "
    >
      Option 2
    </div>

    {/* IMAGE */}
    <div
      className="
        order-1
        h-full
        w-full
        overflow-hidden
        rounded-t-[26px]

        sm:rounded-t-[32px]

        md:col-span-6
        md:rounded-r-none
        md:rounded-l-[32px]
      "
    >
      <img
        src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=900&auto=format&fit=crop"
        alt="Create everything yourself"
        className="
          h-full
          w-full
          object-cover
          transition-transform
          duration-700
          ease-out
          group-hover:scale-[1.04]
        "
      />
    </div>

    {/* TEXT */}
    <div
      className="
        relative
        order-2
        flex
        min-h-0
        flex-col
        justify-center
        space-y-3
        overflow-hidden
        p-5

        sm:space-y-4
        sm:p-7

        md:col-span-6
        md:p-8

        lg:p-10
      "
    >
      <h3
        className="
          text-xl
          font-black
          text-amber-50
          sm:text-2xl
          lg:text-3xl
        "
      >
        Create everything yourself
      </h3>

      <p
        className="
          text-xs
          leading-relaxed
          text-amber-100/65
          sm:text-sm
          lg:text-base
        "
      >
        Get ready to spend lots of time learning tricky software and searching
        for scenes or objects that kind of match what you want to show.
      </p>

   <div className="flex flex-wrap items-center gap-4 pt-3">
  <motion.div
    whileHover={{ rotate: -4, scale: 1.06 }}
    className="flex items-center"
  >
    <span className="relative z-10 text-4xl sm:text-5xl">
      😫
    </span>

    <div className="-ml-2 rotate-[-2deg] rounded-lg bg-red-200 px-4 py-2 text-sm font-black text-red-950 shadow-md sm:text-base">
      Takes Forever!
    </div>
  </motion.div>

  <motion.div
    whileHover={{ rotate: 4, scale: 1.06 }}
    className="flex items-center"
  >
    <span className="relative z-10 text-4xl sm:text-5xl">
      😬
    </span>

    <div className="-ml-2 rotate-[2deg] rounded-lg bg-orange-200 px-4 py-2 text-sm font-black text-orange-950 shadow-md sm:text-base">
      Looks Basic
    </div>
  </motion.div>
</div>
    </div>
  </motion.div>

  {/* ================================================= */}
  {/* OPTION 3                                          */}
  {/* ================================================= */}

  <motion.div
    initial={{
      opacity: 0,
      y: 24,
    }}
    whileInView={{
      opacity: 1,
      y: 0,
    }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    whileHover={{
      y: -6,
    }}
    className="
      group
      relative
      grid
      h-auto
      min-h-[430px]
      w-full
      grid-cols-1
      grid-rows-[180px_auto]
      overflow-hidden
      rounded-[28px]
      border-2
      border-amber-500/70
      bg-[var(--theme-literal-181206)]
      text-white
      shadow-[0_24px_70px_var(--theme-literal-rgba-60-35-0-0p18)]
      transition-all
      duration-300

      hover:border-amber-400
      hover:shadow-[0_26px_75px_var(--theme-literal-rgba-245-158-11-0p22)]

      sm:h-[490px]
      sm:min-h-0
      sm:grid-rows-[230px_1fr]
      sm:rounded-[34px]

      md:h-[450px]
      md:grid-cols-12
      md:grid-rows-1
    "
  >
    {/* glows */}
    <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-amber-500/15 blur-[90px]" />

    <div className="pointer-events-none absolute -bottom-20 right-1/4 h-52 w-52 rounded-full bg-orange-500/10 blur-[80px]" />

    {/* option badge */}
    <div
      className="
        absolute
        left-4
        top-4
        z-20
        flex
        items-center
        gap-1.5
        rounded-full
        bg-gradient-to-r
        from-amber-400
        to-orange-400
        px-3
        py-1
        text-[10px]
        font-black
        text-black
        shadow-lg

        sm:left-5
        sm:top-5
        sm:px-3.5
        sm:py-1.5
        sm:text-xs
      "
    >
      <span>✨</span>
      Option 3
    </div>

    {/* IMAGE */}
    <div
      className="
        order-1
        h-full
        w-full
        overflow-hidden
        rounded-t-[26px]

        sm:rounded-t-[32px]

        md:order-2
        md:col-span-6
        md:rounded-l-none
        md:rounded-r-[32px]
      "
    >
      <img
        src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=900&auto=format&fit=crop"
        alt="ToonBee Solution"
        className="
          h-full
          w-full
          object-cover
          transition-transform
          duration-700
          ease-out
          group-hover:scale-[1.05]
        "
      />
    </div>

    {/* TEXT */}
    <div
      className="
        relative
        order-2
        flex
        min-h-0
        flex-col
        justify-center
        space-y-3
        overflow-hidden
        p-5

        sm:space-y-4
        sm:p-7

        md:order-1
        md:col-span-6
        md:p-8

        lg:p-10
      "
    >
      <h3
        className="
          text-2xl
          font-black
          text-amber-400
          sm:text-3xl
          lg:text-4xl
        "
      >
        ToonBee
      </h3>

      <p
        className="
          text-xs
          leading-relaxed
          text-amber-100/70
          sm:text-sm
          lg:text-base
        "
      >
        Super easy, you don&apos;t need to install anything, and you just type
        what you want your video to show. ToonBee does the rest, making exactly
        what you imagine.
      </p>
<div className="flex flex-wrap items-center gap-4 pt-3">
  <motion.div
    whileHover={{
      rotate: -4,
      scale: 1.07,
    }}
    className="flex items-center"
  >
    <motion.span
      animate={{
        rotate: [0, -5, 5, 0],
      }}
      transition={{
        duration: 2.5,
        repeat: Infinity,
        repeatDelay: 2,
      }}
      className="relative z-10 text-4xl sm:text-5xl"
    >
      😎
    </motion.span>

    <div
      className="
        -ml-2
        rotate-[-2deg]
        rounded-lg
        bg-emerald-200
        px-4
        py-2
        text-sm
        font-black
        text-emerald-950
        shadow-md
        sm:text-base
      "
    >
      Super Easy!
    </div>
  </motion.div>

  <motion.div
    whileHover={{
      rotate: 4,
      scale: 1.07,
    }}
    className="flex items-center"
  >
    <motion.span
      animate={{
        y: [0, -4, 0],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="relative z-10 text-4xl sm:text-5xl"
    >
      🤩
    </motion.span>

    <div
      className="
        -ml-2
        rotate-[2deg]
        rounded-lg
        bg-amber-200
        px-4
        py-2
        text-sm
        font-black
        text-amber-950
        shadow-md
        sm:text-base
      "
    >
      Looks Amazing!
    </div>
  </motion.div>
</div>
    </div>
  </motion.div>
</div>
  </div>
</section>

            {/* =========================================================================
          SECTION 2: TOONBEE AI SHOWCASE HERO – NOW LIGHT & MATCHING THE GRADIENT
      ========================================================================= */}
          {/* <LaptopScreenSection /> */}
         
        </div>
    );
}