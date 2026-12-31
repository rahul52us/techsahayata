"use client";

import { motion } from "framer-motion";
import {
    ArrowUpRight,
    BadgeCheck,
    Heart,
    MessageCircleHeart,
    Play,
    Quote,
    Sparkles,
    Star,
    Volume2,
    WandSparkles,
} from "lucide-react";
import SectionHeading from "../common/SectionHeading";

/* -------------------------------------------------------------------------- */
/*                                   DATA                                     */
/* -------------------------------------------------------------------------- */

const TEXT_REVIEWS = [
  {
    id: 1,
    text:
      "After a few hiccups starting with the software, I'm happy to say the awesome support team helped me through everything. I'm fully satisfied with ToonBee. Awesome software for anyone that loves making animations!",
    name: "Stephanie Mitchell",
    role: "Content Creator",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop",
    accent: "pink",
    stat: "47 videos",
  },
  {
    id: 2,
    text:
      "The how-to guides and creator tools are amazing. They give me so many more options when starting projects for different clients.",
    name: "Martin Johnson",
    role: "Creative Director",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
    accent: "cyan",
    stat: "12 clients",
  },
  {
    id: 3,
    text:
      "The generation speed really surprised me. Small adjustments are easy and the AI understands feedback incredibly well.",
    name: "Bogdan S.",
    role: "Video Marketer",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop",
    accent: "violet",
    stat: "3× faster",
  },
  {
    id: 4,
    text:
      "Used ToonBee to overhaul short-form reels for three projects already. It is AMAZING!",
    name: "Luke Garson",
    role: "Social Creator",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop",
    accent: "orange",
    stat: "86 reels",
  },
];

const CREATOR_AVATARS = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=100&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=100&auto=format&fit=crop",
];

const VIDEO_REVIEWS = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=900&auto=format&fit=crop",
    name: "Darius M.",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop",
    text: "I normally hate toon videos... but this is REALLY good!",
    category: "AI STORY",
    duration: "0:48",
    color: "orange",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=900&auto=format&fit=crop",
    name: "Andrew Nolla",
    avatar:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=100&auto=format&fit=crop",
    text:
      "Made my first video and was seriously impressed with the result.",
    category: "CREATOR REACTION",
    duration: "1:12",
    color: "violet",
  },
];

/* -------------------------------------------------------------------------- */
/*                                  HELPERS                                   */
/* -------------------------------------------------------------------------- */

const accentClasses = {
  pink: {
    card: "bg-[var(--theme-literal-fff4f8)] border-pink-200/80",
    icon: "bg-pink-500",
    chip: "bg-pink-100 text-pink-700",
    glow: "bg-pink-300/40",
  },
  cyan: {
    card: "bg-[var(--theme-literal-f0fcff)] border-cyan-200/80",
    icon: "bg-cyan-500",
    chip: "bg-cyan-100 text-cyan-700",
    glow: "bg-cyan-300/40",
  },
  violet: {
    card: "bg-[var(--theme-literal-f7f3ff)] border-violet-200/80",
    icon: "bg-violet-500",
    chip: "bg-violet-100 text-violet-700",
    glow: "bg-violet-300/40",
  },
  orange: {
    card: "bg-[var(--theme-literal-fff8ed)] border-orange-200/80",
    icon: "bg-orange-500",
    chip: "bg-orange-100 text-orange-700",
    glow: "bg-orange-300/40",
  },
};

/* -------------------------------------------------------------------------- */
/*                              VIDEO TESTIMONIAL                             */
/* -------------------------------------------------------------------------- */

function VideoReview({
  review,
  rotate = "",
}: {
  review: (typeof VIDEO_REVIEWS)[number];
  rotate?: string;
}) {
  const isOrange = review.color === "orange";

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{
        y: -8,
        rotate: 0,
      }}
      transition={{
        duration: 0.45,
      }}
      className={`
        relative
        overflow-hidden
        rounded-[28px]
        border
        border-white
        bg-white
        p-2
        shadow-[0_25px_65px_var(--theme-literal-rgba-15-23-42-0p10)]
        ${rotate}
      `}
    >
      <div className="group relative aspect-[4/3] overflow-hidden rounded-[22px]">
        <img
          src={review.image}
          alt={review.name}
          className="
            h-full
            w-full
            object-cover
            transition-transform
            duration-700
            group-hover:scale-[1.06]
          "
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />

        {/* top category */}

        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span
            className={`
              rounded-full
              px-2.5
              py-1
              text-[8px]
              font-black
              tracking-[0.12em]
              text-white
              backdrop-blur-md
              ${
                isOrange
                  ? "bg-orange-500/90"
                  : "bg-violet-500/90"
              }
            `}
          >
            {review.category}
          </span>
        </div>

        {/* floating play button */}

        <div className="absolute inset-0 flex items-center justify-center">
          <motion.button
            whileHover={{
              scale: 1.12,
              rotate: 3,
            }}
            whileTap={{
              scale: 0.92,
            }}
            className="
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-full
              border-[3px]
              border-white
              bg-white/90
              text-slate-950
              shadow-[0_15px_40px_var(--theme-literal-rgba-0-0-0-0p25)]
              backdrop-blur-xl
            "
          >
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </motion.button>
        </div>

        {/* bottom info */}

        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <div>
            <div className="mb-1 flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className="h-2.5 w-2.5 fill-yellow-300 text-yellow-300"
                />
              ))}
            </div>

            <p className="text-[9px] font-bold text-white/75">
              Video testimonial
            </p>
          </div>

          <span className="rounded-full bg-black/35 px-2 py-1 text-[8px] font-bold text-white backdrop-blur-md">
            {review.duration}
          </span>
        </div>
      </div>

      <div className="px-2 pb-2 pt-3">
        <p className="text-[12px] font-extrabold leading-5 text-slate-800">
          “{review.text}”
        </p>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src={review.avatar}
              alt={review.name}
              className="h-8 w-8 rounded-full object-cover"
            />

            <div>
              <div className="flex items-center gap-1">
                <span className="text-[10px] font-black text-slate-900">
                  {review.name}
                </span>

                <BadgeCheck className="h-3 w-3 fill-blue-500 text-white" />
              </div>

              <span className="text-[8px] font-medium text-slate-400">
                ToonBee creator
              </span>
            </div>
          </div>

          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100">
            <Volume2 className="h-3 w-3 text-slate-500" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                TEXT REVIEW                                 */
/* -------------------------------------------------------------------------- */

function ReviewCard({
  review,
  index,
}: {
  review: (typeof TEXT_REVIEWS)[number];
  index: number;
}) {
  const accent =
    accentClasses[review.accent as keyof typeof accentClasses];

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
        rotate:
          index % 2 === 0
            ? -2
            : 2,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      whileHover={{
        y: -7,
        rotate: 0,
        scale: 1.01,
      }}
      transition={{
        duration: 0.4,
      }}
      className={`
        relative
        overflow-hidden
        rounded-[24px]
        border
        p-4
        shadow-[0_16px_40px_var(--theme-literal-rgba-15-23-42-0p06)]
        ${accent.card}
      `}
    >
      {/* ambient blob */}

      <div
        className={`
          pointer-events-none
          absolute
          -right-9
          -top-10
          h-28
          w-28
          rounded-full
          blur-2xl
          ${accent.glow}
        `}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <div
            className={`
              flex
              h-8
              w-8
              items-center
              justify-center
              rounded-xl
              text-white
              shadow-sm
              ${accent.icon}
            `}
          >
            <Quote className="h-3.5 w-3.5 fill-current" />
          </div>

          <span
            className={`
              rounded-full
              px-2.5
              py-1
              text-[8px]
              font-black
              uppercase
              tracking-[0.08em]
              ${accent.chip}
            `}
          >
            {review.stat}
          </span>
        </div>

        <p className="mt-4 text-[11px] font-semibold leading-[1.75] text-slate-700 sm:text-[12px]">
          “{review.text}”
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-black/[0.05] pt-3">
          <div className="flex items-center gap-2">
            <img
              src={review.avatar}
              alt={review.name}
              className="h-8 w-8 rounded-full border-2 border-white object-cover shadow-sm"
            />

            <div>
              <div className="flex items-center gap-1">
                <span className="text-[10px] font-black text-slate-900">
                  {review.name}
                </span>

                <BadgeCheck className="h-3 w-3 fill-blue-500 text-white" />
              </div>

              <span className="text-[8px] font-medium text-slate-400">
                {review.role}
              </span>
            </div>
          </div>

          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className="h-2.5 w-2.5 fill-amber-400 text-amber-400"
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*                              MAIN COMPONENT                                */
/* -------------------------------------------------------------------------- */

export default function TestimonialSection() {
  return (
    <section
      className="
        relative
        isolate
        w-full
        overflow-hidden
        bg-[var(--theme-literal-fffdf9)]
        px-4
        py-14
        text-slate-950
        sm:px-6
        sm:py-24
        lg:px-8
        lg:py-28
      "
    >
      {/* ================================================================== */}
      {/* BACKGROUND                                                         */}
      {/* ================================================================== */}

      <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <div className="absolute -left-40 top-[5%] h-[420px] w-[420px] rounded-full bg-pink-200/45 blur-[100px]" />

        <div className="absolute -right-40 top-[24%] h-[480px] w-[480px] rounded-full bg-cyan-200/45 blur-[110px]" />

        <div className="absolute bottom-[-180px] left-[28%] h-[460px] w-[620px] rounded-full bg-orange-200/50 blur-[110px]" />

        <div className="absolute left-[50%] top-[50%] h-[350px] w-[350px] rounded-full bg-violet-200/30 blur-[100px]" />

        {/* dotted pattern */}

        <div
          className="absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage:
              "radial-gradient(var(--theme-literal-rgba-15-23-42-0p20) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage:
              "linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)",
          }}
        />
      </div>

      {/* background typography */}

      <div
        className="
          pointer-events-none
          absolute
          left-[-70px]
          top-[300px]
          -z-10
          hidden
          -rotate-90
          select-none
          text-[110px]
          font-black
          tracking-[-0.08em]
          text-black/[0.025]
          xl:block
        "
      >
        LOVE
      </div>

      <div
        className="
          pointer-events-none
          absolute
          right-[-135px]
          top-[600px]
          -z-10
          hidden
          rotate-90
          select-none
          text-[110px]
          font-black
          tracking-[-0.08em]
          text-black/[0.025]
          xl:block
        "
      >
        STORIES
      </div>

      {/* ================================================================== */}
      {/* FLOATING DECORATIONS                                               */}
      {/* ================================================================== */}

      <motion.div
        animate={{
          y: [0, -12, 0],
          rotate: [-8, 7, -8],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          left-[5%]
          top-[170px]
          hidden
          rounded-2xl
          bg-yellow-300
          px-3
          py-2
          text-[9px]
          font-black
          uppercase
          tracking-wider
          text-slate-900
          shadow-lg
          md:block
        "
      >
        ✨ THEY GET IT
      </motion.div>

      <motion.div
        animate={{
          y: [0, 10, 0],
          rotate: [7, 2, 7],
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          right-[5%]
          top-[200px]
          hidden
          rounded-2xl
          bg-pink-500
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
        ZERO BORING REVIEWS ♥
      </motion.div>

      {/* ================================================================== */}
      {/* HEADER                                                             */}
      {/* ================================================================== */}

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{ once: true }}
          className="
            mx-auto
            mb-5
            flex
            w-fit
            items-center
            gap-2
            rounded-full
            border
            border-orange-200
            bg-white/75
            px-4
            py-2
            text-[9px]
            font-black
            uppercase
            tracking-[0.16em]
            text-orange-600
            shadow-sm
            backdrop-blur-xl
            sm:text-[10px]
          "
        >
          <MessageCircleHeart className="h-3.5 w-3.5" />

          Real humans. Real reactions.

          <Sparkles className="h-3.5 w-3.5" />
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: 22,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
          }}
        >
          <SectionHeading
            title="Apparently people are"
            highlight="kinda obsessed."
            className="max-w-4xl"
          />
        </motion.div>

        <p
          className="
            mx-auto
            mt-6
            max-w-2xl
            text-sm
            font-medium
            leading-6
            text-slate-500
            sm:text-base
          "
        >
          Teachers, marketers, storytellers and creators are turning strange
          little ideas into videos people actually want to watch.
        </p>
      </div>

      {/* ================================================================== */}
      {/* SOCIAL PROOF BAR                                                   */}
      {/* ================================================================== */}

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.15 }}
        className="
          relative
          z-10
          mx-auto
          mt-9
          flex
          w-fit
          max-w-full
          flex-wrap
          items-center
          justify-center
          gap-2
          rounded-[26px]
          border
          border-white
          bg-white/70
          px-4
          py-3
          shadow-[0_15px_45px_var(--theme-literal-rgba-15-23-42-0p06)]
          backdrop-blur-xl
          sm:gap-6
          sm:px-6
        "
      >
        <div className="flex -space-x-2">
          {CREATOR_AVATARS.map((avatar, index) => (
            <motion.img
              whileHover={{
                y: -4,
                zIndex: 10,
              }}
              key={avatar}
              src={avatar}
              alt={`Creator ${index + 1}`}
              className="
                h-8
                w-8
                rounded-full
                border-[3px]
                border-white
                object-cover
                sm:h-9
                sm:w-9
              "
            />
          ))}

          <div
            className="
              flex
              h-8
              w-8
              items-center
              justify-center
              rounded-full
              border-[3px]
              border-white
              bg-slate-900
              text-[7px]
              font-black
              text-white
              sm:h-9
              sm:w-9
            "
          >
            +12K
          </div>
        </div>

        <div className="hidden h-7 w-px bg-slate-200 sm:block" />

        <div>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400"
              />
            ))}

            <span className="ml-1 text-xs font-black">4.9</span>
          </div>

          <p className="mt-0.5 text-[8px] font-semibold text-slate-400">
            Creator happiness score
          </p>
        </div>

        <div className="hidden h-7 w-px bg-slate-200 md:block" />

        <div className="hidden md:block">
          <p className="text-xs font-black text-slate-900">
            100K+
          </p>

          <p className="text-[8px] font-semibold text-slate-400">
            Videos created
          </p>
        </div>
      </motion.div>

      {/* ================================================================== */}
      {/* TESTIMONIAL WALL                                                   */}
      {/* ================================================================== */}

      <div
        className="
          relative
          z-10
          mx-auto
          mt-14
          grid
          w-full
          max-w-7xl
          grid-cols-1
          gap-5
          md:grid-cols-2
          lg:grid-cols-12
          lg:gap-6
        "
      >
        {/* -------------------------------------------------------------- */}
        {/* LEFT                                                           */}
        {/* -------------------------------------------------------------- */}

        <div className="space-y-5 md:col-span-1 lg:col-span-4">
          <VideoReview
            review={VIDEO_REVIEWS[0]}
            rotate="lg:-rotate-[1.5deg]"
          />

          <ReviewCard review={TEXT_REVIEWS[0]} index={0} />

          {/* mini funky stat */}

          <motion.div
            whileHover={{
              rotate: 0,
              scale: 1.02,
            }}
            className="
              relative
              overflow-hidden
              rounded-[26px]
              bg-slate-950
              p-5
              text-white
              shadow-xl
              lg:rotate-[1deg]
            "
          >
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-orange-500 blur-3xl" />

            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                  <WandSparkles className="h-4 w-4 text-yellow-300" />
                </div>

                <ArrowUpRight className="h-4 w-4 text-white/40" />
              </div>

              <div className="mt-8 flex items-end gap-2">
                <span className="text-4xl font-black tracking-[-0.06em]">
                  92%
                </span>

                <span className="pb-1 text-[9px] font-bold uppercase tracking-wider text-white/50">
                  said
                  <br />
                  “wow”
                </span>
              </div>

              <p className="mt-2 text-[10px] font-medium leading-4 text-white/60">
                Totally scientific.
                <br />
                Probably.
              </p>
            </div>
          </motion.div>
        </div>

        {/* -------------------------------------------------------------- */}
        {/* CENTER                                                         */}
        {/* -------------------------------------------------------------- */}

        <div className="space-y-5 md:col-span-1 lg:col-span-4">
          {/* FEATURED REVIEW */}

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
            whileHover={{
              y: -8,
              rotate: 0,
            }}
            className="
              relative
              overflow-hidden
              rounded-[32px]
              border
              border-orange-200
              bg-gradient-to-br
              from-orange-100
              via-[var(--theme-literal-fff8ef)]
              to-pink-100
              p-5
              shadow-[0_25px_60px_var(--theme-literal-rgba-249-115-22-0p12)]
              lg:rotate-[1deg]
              sm:p-6
            "
          >
            <div className="absolute -right-10 -top-12 text-[150px] font-black leading-none text-orange-500/[0.07]">
              “
            </div>

            <div className="absolute -bottom-14 -left-10 h-44 w-44 rounded-full bg-pink-300/30 blur-[45px]" />

            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-orange-500 px-3 py-1.5 text-[8px] font-black uppercase tracking-[0.12em] text-white">
                  Creator of the week
                </span>

                <Heart className="h-5 w-5 fill-pink-500 text-pink-500" />
              </div>

              <Quote className="mt-8 h-8 w-8 fill-orange-500 text-orange-500" />

              <p
                className="
                  mt-4
                  text-[19px]
                  font-black
                  leading-[1.35]
                  tracking-[-0.025em]
                  text-slate-900
                  sm:text-[22px]
                "
              >
                “Used ToonBee for three client projects already.
                My team literally asked what magic I was using.”
              </p>

              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=120&auto=format&fit=crop"
                    alt="Emma Carter"
                    className="h-11 w-11 rounded-full border-[3px] border-white object-cover shadow-md"
                  />

                  <div>
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-black">
                        Emma Carter
                      </span>

                      <BadgeCheck className="h-3.5 w-3.5 fill-blue-500 text-white" />
                    </div>

                    <p className="text-[9px] font-semibold text-slate-500">
                      Founder • Tiny Lemon Studio
                    </p>
                  </div>
                </div>

                <div className="hidden rotate-3 rounded-xl bg-white px-3 py-2 shadow-sm sm:block">
                  <span className="text-[10px] font-black text-orange-600">
                    5.0 ★
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          <ReviewCard review={TEXT_REVIEWS[1]} index={1} />

          <ReviewCard review={TEXT_REVIEWS[2]} index={2} />
        </div>

        {/* -------------------------------------------------------------- */}
        {/* RIGHT                                                          */}
        {/* -------------------------------------------------------------- */}

        <div className="space-y-5 md:col-span-2 lg:col-span-4">
          {/* funky mini social card */}

          <motion.div
            whileHover={{
              rotate: 0,
              y: -5,
            }}
            className="
              relative
              overflow-hidden
              rounded-[25px]
              border
              border-violet-200
              bg-violet-100/70
              p-4
              shadow-[0_18px_45px_var(--theme-literal-rgba-124-58-237-0p08)]
              lg:-rotate-[1deg]
            "
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[8px] font-black uppercase tracking-[0.15em] text-violet-500">
                  This week
                </p>

                <p className="mt-1 text-lg font-black tracking-[-0.04em]">
                  Creators are cooking 🔥
                </p>
              </div>

              <Sparkles className="h-6 w-6 text-violet-500" />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {[
                ["14K", "exports"],
                ["86", "countries"],
                ["4.9", "rating"],
              ].map(([number, label]) => (
                <div
                  key={label}
                  className="rounded-xl bg-white/70 p-2.5 text-center backdrop-blur-sm"
                >
                  <p className="text-sm font-black text-slate-900">
                    {number}
                  </p>

                  <p className="mt-0.5 text-[7px] font-bold uppercase tracking-wide text-slate-400">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <VideoReview
            review={VIDEO_REVIEWS[1]}
            rotate="lg:rotate-[1.5deg]"
          />

          <ReviewCard review={TEXT_REVIEWS[3]} index={3} />
        </div>
      </div>

      {/* ================================================================== */}
      {/* BOTTOM MARQUEE                                                     */}
      {/* ================================================================== */}

      <div
        className="
          relative
          z-10
          mx-auto
          mt-16
          max-w-7xl
          overflow-hidden
          rounded-[26px]
          border
          border-slate-200/80
          bg-white/65
          py-3
          shadow-sm
          backdrop-blur-xl
        "
      >
        <motion.div
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex w-max whitespace-nowrap"
        >
          {[0, 1].map((group) => (
            <div
              key={group}
              className="flex items-center gap-7 pr-7"
            >
              {[
                "✦ AI STORYTELLERS",
                "♥ HAPPY CREATORS",
                "✺ TEACHERS",
                "✦ VIDEO MARKETERS",
                "★ INDIE FOUNDERS",
                "✺ CREATIVE TEAMS",
                "♥ SOCIAL CREATORS",
              ].map((item) => (
                <span
                  key={`${group}-${item}`}
                  className="text-[9px] font-black tracking-[0.16em] text-slate-400 sm:text-[10px]"
                >
                  {item}
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* ================================================================== */}
      {/* FINAL MICRO COPY                                                   */}
      {/* ================================================================== */}

      <motion.div
        initial={{
          opacity: 0,
          y: 10,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{ once: true }}
        className="
          relative
          z-10
          mx-auto
          mt-7
          flex
          w-fit
          items-center
          gap-2
          rounded-full
          bg-white/70
          px-4
          py-2
          text-[9px]
          font-bold
          text-slate-500
          shadow-sm
          backdrop-blur-lg
        "
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-70" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
        </span>

        New ToonBee creations are being made right now

        <Sparkles className="h-3 w-3 text-orange-500" />
      </motion.div>
    </section>
  );
}
