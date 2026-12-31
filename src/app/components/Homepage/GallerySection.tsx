import { motion } from "framer-motion";
import { Code, Play, Sparkles } from "lucide-react";
import { useState } from "react";
import SectionHeading from "../common/SectionHeading";

const videoSamples = [
  {
    id: 1,
    tag: "Perfect for Businesses",
    title: "Business Website Development",
    img: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=900&auto=format&fit=crop",
    duration: "01:20",
  },
  {
    id: 2,
    tag: "Perfect for Startups",
    title: "Custom Web Applications",
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=900&auto=format&fit=crop",
    duration: "02:15",
  },
  {
    id: 3,
    tag: "Perfect for Mobile Businesses",
    title: "Mobile App Development",
    img: "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=900&auto=format&fit=crop",
    duration: "01:45",
  },
  {
    id: 4,
    tag: "Perfect for Modern Brands",
    title: "UI/UX Design",
    img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=900&auto=format&fit=crop",
    duration: "02:05",
  },
  {
    id: 5,
    tag: "Perfect for Growing Companies",
    title: "AI & Automation Solutions",
    img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=900&auto=format&fit=crop",
    duration: "01:50",
  },
  {
    id: 6,
    tag: "Perfect for Online Businesses",
    title: "E-Commerce Solutions",
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=900&auto=format&fit=crop",
    duration: "01:10",
  },
];

export default function GallerySection() {
  const [imgError, setImgError] = useState<Record<string, boolean>>({});

  const handleImageError = (key: string) => {
    setImgError((prev) => ({
      ...prev,
      [key]: true,
    }));
  };

  return (
    <section
      className="
        relative
        w-full
        overflow-hidden
        px-3
        py-16
        sm:px-5
        sm:py-20
        md:px-6
        md:py-24
        lg:py-28
        select-none
      "
    >
      {/* ================================================= */}
      {/* BOTTOM -> TOP BACKGROUND GRADIENT                 */}
      {/* ================================================= */}

      <div
        className="
          absolute
          inset-0
          pointer-events-none
          bg-gradient-to-t
          from-[var(--theme-literal-f3d29b)]
          via-[var(--theme-literal-fff4df)]
          to-[var(--theme-literal-fffaf1)]
        "
      />

      {/* Slight darker amber glow at bottom */}
      <div
        className="
          absolute
          -bottom-[220px]
          left-1/2
          h-[500px]
          w-[110%]
          -translate-x-1/2
          rounded-[50%]
          bg-amber-600/10
          blur-[100px]
          pointer-events-none
        "
      />

      {/* Soft side glow */}
      <div
        className="
          absolute
          -left-40
          top-[20%]
          h-[450px]
          w-[450px]
          rounded-full
          bg-amber-500/10
          blur-[120px]
          pointer-events-none
        "
      />

      <div
        className="
          absolute
          -right-40
          top-[50%]
          h-[500px]
          w-[500px]
          rounded-full
          bg-orange-500/10
          blur-[130px]
          pointer-events-none
        "
      />

      {/* ================================================= */}
      {/* DOT PATTERN                                       */}
      {/* ================================================= */}

      <div
        className="
          absolute
          inset-0
          pointer-events-none
          opacity-[0.13]
          bg-[radial-gradient(#d97706_1.2px,transparent_1.2px)]
          [background-size:22px_22px]
          sm:[background-size:25px_25px]
        "
      />
      {/* ================================================= */}
      {/* FLOATING BACKGROUND ELEMENTS                      */}
      {/* ================================================= */}

      <motion.div
        animate={{
          x: [0, 25, 0],
          y: [0, -25, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          left-[7%]
          top-[38%]
          hidden
          h-44
          w-44
          rounded-full
          bg-amber-500/10
          blur-[70px]
          sm:block
          pointer-events-none
        "
      />

      <motion.div
        animate={{
          x: [0, -30, 0],
          y: [0, 25, 0],
        }}
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          right-[8%]
          top-[10%]
          hidden
          h-48
          w-48
          rounded-full
          bg-orange-500/10
          blur-[80px]
          md:block
          pointer-events-none
        "
      />

      {/* decorative shape */}
      <motion.div
        animate={{
          y: [0, -10, 0],
          rotate: [0, 10, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          left-[4%]
          top-[14%]
          hidden
          h-10
          w-10
          rounded-xl
          border-2
          border-amber-500/20
          lg:block
        "
      />

      {/* ================================================= */}
      {/* CONTENT                                           */}
      {/* ================================================= */}

      <div
        className="
          relative
          z-10
          mx-auto
          flex
          w-full
          max-w-[1400px]
          flex-col
          items-center
          text-center
        "
      >
        {/* ================================================= */}
        {/* HEADER                                            */}
        {/* ================================================= */}
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
  className="mx-auto mb-8 w-full max-w-3xl px-2 text-center sm:mb-8"
>
  {/* Small tech label */}
  <div
    className="
      mx-auto
      mb-4
      flex
      w-fit
      items-center
      gap-2
      rounded-full
      border
      border-amber-500/30
      bg-white/40
      px-3
      py-1.5
      shadow-sm
      backdrop-blur-md
      sm:px-4
      sm:py-2
    "
  >
    <Code className="h-3.5 w-3.5 text-amber-600 sm:h-4 sm:w-4" />

    <span
      className="
        text-[9px]
        font-black
        uppercase
        tracking-[0.16em]
        text-amber-800
        sm:text-[11px]
      "
    >
      Built with ToonBee
    </span>
  </div>

  <SectionHeading
    title="Tech Ideas,"
    highlight="Brought to Life."
  />

  {/* Supporting copy */}
  <p
    className="
      mx-auto
      mt-4
      max-w-xl
      text-xs
      font-medium
      leading-relaxed
      text-gray-600
      sm:text-sm
      md:text-[15px]
    "
  >
    From websites and mobile apps to AI, automation and digital experiences —
    see what we can create.
  </p>

  {/* Samples indicator - NOT a button */}
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{
      duration: 0.5,
      delay: 0.2,
    }}
    className="
      mx-auto
      mt-7
      flex
      w-fit
      flex-col
      items-center
      gap-2
      sm:mt-8
    "
  >
    <div className="flex items-center gap-3">
      <span className="h-px w-6 bg-gradient-to-r from-transparent to-amber-500/70 sm:w-10" />

      <span
        className="
          text-[10px]
          font-black
          uppercase
          tracking-[0.2em]
          text-amber-700
          sm:text-xs
        "
      >
        Check Out Our Samples
      </span>

      <span className="h-px w-6 bg-gradient-to-l from-transparent to-amber-500/70 sm:w-10" />
    </div>

    {/* animated downward cue */}
    <motion.div
      animate={{
        y: [0, 5, 0],
      }}
      transition={{
        duration: 1.8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="flex flex-col items-center"
    >
      <span className="h-5 w-px bg-gradient-to-b from-amber-500/70 to-transparent" />

      <div className="mt-1 h-1.5 w-1.5 rotate-45 border-b-2 border-r-2 border-amber-500" />
    </motion.div>
  </motion.div>
</motion.div>

        {/* ================================================= */}
        {/* VIDEO GRID                                        */}
        {/* ================================================= */}

        <div
          className="
            grid
            w-full
            max-w-[1250px]
            grid-cols-1
            gap-x-8
            gap-y-10
            sm:gap-y-12
            md:grid-cols-2
            md:gap-y-14
            lg:gap-x-10
            lg:gap-y-16
          "
        >
          {videoSamples.map((sample, index) => {
            const hasImageError = imgError[`sample-${sample.id}`];

            return (
              <motion.div
                key={sample.id}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  margin: "-40px",
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.05,
                }}
                whileHover={{
                  y: -6,
                }}
                className="
                  group
                  relative
                  flex
                  min-w-0
                  w-full
                  cursor-pointer
                  flex-col
                  items-center
                "
              >
                {/* Theme glow */}
                <div
                  className="
                    absolute
                    bottom-[-12px]
                    left-[10%]
                    right-[10%]
                    top-10
                    rounded-[26px]
                    bg-gradient-to-r
                    from-amber-500/20
                    via-orange-500/20
                    to-amber-500/20
                    opacity-0
                    blur-2xl
                    transition-opacity
                    duration-500
                    group-hover:opacity-100
                  "
                />

                {/* ================================================= */}
                {/* FLOATING LABEL                                    */}
                {/* ================================================= */}

                <motion.div
                  whileHover={{
                    y: -2,
                  }}
                  className="
                    relative
                    z-30
                    -mb-3
                    flex
                    max-w-[90%]
                    flex-col
                    items-center
                    rounded-xl
                    border-2
                    border-white
                    bg-gradient-to-r
                    from-amber-500
                    via-orange-500
                    to-amber-600
                    px-3
                    py-2
                    text-white
                    shadow-[0_10px_25px_var(--theme-literal-rgba-245-158-11-0p28)]
                    sm:-mb-4
                    sm:rounded-2xl
                    sm:px-5
                    sm:py-2.5
                  "
                >
                  <span
                    className="
                      mb-0.5
                      text-center
                      text-[7px]
                      font-black
                      uppercase
                      leading-tight
                      tracking-[0.12em]
                      text-amber-100
                      sm:mb-1
                      sm:text-[9px]
                    "
                  >
                    {sample.tag}
                  </span>

                  <span
                    className="
                      text-center
                      text-[10px]
                      font-black
                      leading-tight
                      text-white
                      sm:text-xs
                    "
                  >
                    {sample.title}
                  </span>
                </motion.div>

                {/* ================================================= */}
                {/* CARD                                              */}
                {/* ================================================= */}

                <div
                  className="
                    relative
                    w-full
                    overflow-hidden
                    rounded-[20px]
                    border-4
                    border-white
                    bg-[var(--theme-literal-111)]
                    shadow-[0_15px_45px_var(--theme-literal-rgba-15-23-42-0p15)]
                    transition-all
                    duration-500

                    group-hover:border-amber-500
                    group-hover:shadow-[0_25px_65px_var(--theme-literal-rgba-245-158-11-0p25)]

                    sm:rounded-[26px]
                    lg:rounded-[30px]
                  "
                >
                  <div className="relative aspect-video w-full overflow-hidden">
                    {!hasImageError ? (
                      <img
                        src={sample.img}
                        alt={sample.title}
                        className="
                          h-full
                          w-full
                          object-cover
                          transition-transform
                          duration-700
                          ease-out
                          group-hover:scale-[1.06]
                        "
                        onError={() =>
                          handleImageError(`sample-${sample.id}`)
                        }
                      />
                    ) : (
                      <div
                        className="
                          flex
                          h-full
                          w-full
                          items-center
                          justify-center
                          bg-gradient-to-br
                          from-amber-900
                          via-orange-900
                          to-black
                          p-5
                        "
                      >
                        <div className="text-center">
                          <Sparkles className="mx-auto mb-2 h-5 w-5 text-amber-400 sm:h-6 sm:w-6" />

                          <p className="text-xs font-black text-white sm:text-sm">
                            {sample.title}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* dark bottom only */}
                    <div
                      className="
                        absolute
                        inset-0
                        bg-gradient-to-t
                        from-black/65
                        via-black/5
                        to-transparent
                        pointer-events-none
                      "
                    />

                    {/* Number */}
                    <div
                      className="
                        absolute
                        left-3
                        top-4
                        flex
                        h-7
                        w-7
                        items-center
                        justify-center
                        rounded-full
                        border
                        border-white/30
                        bg-black/40
                        text-[9px]
                        font-black
                        text-white
                        backdrop-blur-md
                        sm:left-4
                        sm:top-5
                        sm:h-8
                        sm:w-8
                        sm:text-[10px]
                      "
                    >
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    {/* Duration */}
                    <div
                      className="
                        absolute
                        right-3
                        top-4
                        rounded-full
                        border
                        border-white/20
                        bg-black/50
                        px-2
                        py-1
                        text-[8px]
                        font-bold
                        text-white
                        backdrop-blur-md
                        sm:right-4
                        sm:top-5
                        sm:px-2.5
                        sm:py-1.5
                        sm:text-[9px]
                      "
                    >
                      {sample.duration}
                    </div>

                    {/* ================================================= */}
                    {/* PLAY                                              */}
                    {/* ================================================= */}

                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.button
                        whileHover={{
                          scale: 1.07,
                        }}
                        whileTap={{
                          scale: 0.95,
                        }}
                        className="
                          relative
                          flex
                          min-h-[42px]
                          cursor-pointer
                          items-center
                          gap-1.5
                          rounded-full
                          border-2
                          border-white
                          bg-black/55
                          px-3
                          py-2
                          text-white
                          shadow-xl
                          backdrop-blur-md
                          transition-colors
                          hover:bg-black/75

                          sm:min-h-[46px]
                          sm:gap-2
                          sm:px-5
                          sm:py-2.5
                        "
                      >
                        <motion.div
                          animate={{
                            scale: [1, 1.35],
                            opacity: [0.45, 0],
                          }}
                          transition={{
                            duration: 1.8,
                            repeat: Infinity,
                          }}
                          className="
                            absolute
                            inset-0
                            rounded-full
                            border
                            border-white/60
                          "
                        />

                        <span
                          className="
                            flex
                            h-6
                            w-6
                            shrink-0
                            items-center
                            justify-center
                            rounded-full
                            bg-gradient-to-br
                            from-amber-400
                            to-orange-500
                            sm:h-8
                            sm:w-8
                          "
                        >
                          <Play className="ml-0.5 h-3 w-3 fill-white text-white sm:h-3.5 sm:w-3.5" />
                        </span>

                        <span className="whitespace-nowrap text-[9px] font-black sm:text-xs">
                          Click to Play
                        </span>
                      </motion.button>
                    </div>

                    {/* ================================================= */}
                    {/* TIMELINE                                          */}
                    {/* ================================================= */}

                    <div
                      className="
                        absolute
                        bottom-2.5
                        left-2.5
                        right-2.5
                        z-20
                        flex
                        items-center
                        gap-1.5
                        rounded-full
                        border
                        border-white/15
                        bg-black/40
                        px-2
                        py-1.5
                        font-mono
                        text-[7px]
                        text-white/80
                        backdrop-blur-md

                        min-[390px]:gap-2

                        sm:bottom-4
                        sm:left-4
                        sm:right-4
                        sm:gap-2.5
                        sm:px-3
                        sm:py-2
                        sm:text-[9px]
                      "
                    >
                      <span className="shrink-0">00:00</span>

                      <div
                        className="
                          relative
                          h-[3px]
                          min-w-0
                          flex-1
                          overflow-hidden
                          rounded-full
                          bg-white/20
                          sm:h-1
                        "
                      >
                        <motion.div
                          initial={{
                            width: "12%",
                          }}
                          whileInView={{
                            width: "35%",
                          }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 1.3,
                            delay: index * 0.07,
                          }}
                          className="
                            h-full
                            rounded-full
                            bg-gradient-to-r
                            from-amber-400
                            via-orange-400
                            to-amber-500
                          "
                        />
                      </div>

                      <span className="shrink-0">{sample.duration}</span>
                    </div>
                  </div>
                </div>

                {/* decorative bottom dot */}
                <motion.div
                  animate={{
                    scale: [1, 1.3, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.12,
                  }}
                  className="
                    absolute
                    -bottom-1
                    -right-1
                    hidden
                    h-3
                    w-3
                    rounded-full
                    border-2
                    border-white
                    bg-amber-500
                    shadow-[0_0_15px_var(--theme-literal-rgba-245-158-11-0p7)]
                    sm:block
                  "
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
