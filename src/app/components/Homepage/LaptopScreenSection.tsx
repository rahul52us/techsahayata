"use client";

import { motion } from "framer-motion";
import {
  ImageIcon,
  Layers3,
  Play,
  Plus,
  Sparkles,
  Video,
  WandSparkles,
  Zap,
} from "lucide-react";

const PRODUCT_SCREEN_IMAGE = "https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

const styles = [
  {
    name: "Anime",
    image: "https://images.unsplash.com/photo-1668293750324-bd77c1f08ca9?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "3D",
    image: "https://images.unsplash.com/photo-1682846133858-c0599bc99874?q=80&w=1198&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Film",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
// Replace this with your own product screenshot/image.
// Example:
// const PRODUCT_SCREEN_IMAGE = "/images/toonbee-dashboard.png";

export default function LaptopScreenSection() {
  return (
    <section
      className="
        relative
        w-full
        overflow-hidden
        bg-[var(--theme-literal-050505)]
        px-4
        py-20
        text-white
        sm:px-6
        sm:py-24
        lg:py-28
      "
    >
      {/* =========================================================
          BACKGROUND
      ========================================================== */}

      {/* Main amber glow */}
      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-[55%]
          h-[650px]
          w-[1100px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-amber-500/20
          blur-[160px]
        "
      />

      {/* Bottom glow */}
      <div
        className="
          pointer-events-none
          absolute
          bottom-[-220px]
          left-1/2
          h-[400px]
          w-[80%]
          -translate-x-1/2
          rounded-[100%]
          bg-orange-500/20
          blur-[120px]
        "
      />

      {/* Right side orange light */}
      <div
        className="
          pointer-events-none
          absolute
          right-[-180px]
          top-[30%]
          h-[500px]
          w-[500px]
          rounded-full
          bg-orange-600/10
          blur-[140px]
        "
      />

      {/* Fine background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `
            linear-gradient(var(--theme-literal-rgba-255-255-255-0p12) 1px, transparent 1px),
            linear-gradient(90deg, var(--theme-literal-rgba-255-255-255-0p12) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
          maskImage:
            "linear-gradient(to bottom, transparent, black 25%, black 70%, transparent)",
        }}
      />

      {/* Noise / dots */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "radial-gradient(var(--theme-literal-rgba-245-158-11-0p8) 0.7px, transparent 0.7px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* =========================================================
          HEADING
      ========================================================== */}

      <div className="relative z-20 mx-auto mb-14 max-w-4xl text-center lg:mb-20">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="
            mx-auto
            mb-5
            flex
            w-fit
            items-center
            gap-2
            rounded-full
            border
            border-amber-400/20
            bg-amber-400/[0.07]
            px-4
            py-2
            backdrop-blur-xl
          "
        >
          <Sparkles className="h-4 w-4 text-amber-400" />

          <span
            className="
              text-[10px]
              font-black
              uppercase
              tracking-[0.2em]
              text-amber-300
            "
          >
            Powered by imagination
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="
            text-4xl
            font-black
            leading-[1.05]
            tracking-[-0.04em]
            sm:text-5xl
            lg:text-6xl
          "
        >
          Create stories that
          <span
            className="
              block
              bg-gradient-to-r
              from-amber-300
              via-amber-500
              to-orange-500
              bg-clip-text
              text-transparent
            "
          >
            feel alive.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="
            mx-auto
            mt-5
            max-w-xl
            text-sm
            leading-6
            text-white/50
            sm:text-base
          "
        >
          Turn your ideas into beautiful animated experiences with a few
          clicks.
        </motion.p>
      </div>

      {/* =========================================================
          MAIN VISUAL AREA
      ========================================================== */}

      <div
        className="
          relative
          z-10
          mx-auto
          min-h-[470px]
          w-full
          max-w-7xl
          sm:min-h-[620px]
          lg:min-h-[720px]
        "
      >
        {/* =====================================================
            LEFT FLOATING CARD
        ====================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            x: -40,
            rotate: -10,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
            rotate: -7,
          }}
          animate={{
            y: [0, -10, 0],
          }}
          viewport={{ once: true }}
          transition={{
            opacity: { duration: 0.6 },
            x: { duration: 0.6 },
            rotate: { duration: 0.6 },
            y: {
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          className="
            absolute
            left-[1%]
            top-[8%]
            z-30
            hidden
            w-[205px]
            rounded-[24px]
            border
            border-white/10
            bg-[var(--theme-literal-111111)]/80
            p-4
            shadow-[0_25px_80px_var(--theme-overlay)]
            backdrop-blur-2xl
            lg:block
          "
        >
          <div className="mb-4 flex items-start justify-between">
            <div>
              <p className="text-xs font-bold text-white">
                Magic Prompt
              </p>

              <p className="mt-1 text-[10px] leading-4 text-white/40">
                Turn a simple idea into something extraordinary.
              </p>
            </div>

            <div className="rounded-xl bg-amber-500/15 p-2">
              <WandSparkles className="h-4 w-4 text-amber-400" />
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-3">
            <p className="text-[10px] leading-4 text-white/50">
              A magical city where every building comes alive...
            </p>
          </div>

          <div
            className="
              mt-3
              flex
              items-center
              gap-2
              text-[9px]
              font-bold
              text-amber-400
            "
          >
            <Sparkles className="h-3 w-3" />
            Enhance with AI
          </div>
        </motion.div>

        {/* =====================================================
            RIGHT CHARACTER CARD
        ====================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            x: 40,
            rotate: 10,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
            rotate: 7,
          }}
          animate={{
            y: [0, 12, 0],
          }}
          viewport={{ once: true }}
          transition={{
            opacity: { duration: 0.6 },
            x: { duration: 0.6 },
            rotate: { duration: 0.6 },
            y: {
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.7,
            },
          }}
          className="
            absolute
            right-[0%]
            top-[5%]
            z-30
            hidden
            w-[230px]
            rounded-[26px]
            border
            border-amber-500/25
            bg-[var(--theme-literal-111111)]/85
            p-4
            shadow-[0_30px_80px_var(--theme-literal-rgba-245-158-11-0p12)]
            backdrop-blur-2xl
            lg:block
          "
        >
          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />

            <p className="text-xs font-bold text-white">
              AI Characters
            </p>
          </div>

          <div className="flex items-center gap-2">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/10
                  bg-gradient-to-br
                  from-amber-500/30
                  to-orange-500/5
                "
              >
                <span className="text-xs font-black text-amber-300">
                  {item}
                </span>
              </div>
            ))}

            <button
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-full
                border
                border-white/10
                bg-white/[0.05]
                text-white/60
              "
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </motion.div>

        {/* =====================================================
            GENERATING CARD
        ====================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            x: 40,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          animate={{
            y: [0, -8, 0],
          }}
          viewport={{ once: true }}
          transition={{
            opacity: { delay: 0.3 },
            x: { delay: 0.3 },
            y: {
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          className="
            absolute
            bottom-[15%]
            right-[2%]
            z-30
            hidden
            w-[215px]
            rounded-2xl
            border
            border-white/10
            bg-[var(--theme-literal-101010)]/90
            p-4
            shadow-2xl
            backdrop-blur-2xl
            lg:block
          "
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-white/80">
              Generating your story
            </span>

            <span className="text-[10px] text-amber-400">
              80%
            </span>
          </div>

          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ width: "5%" }}
              whileInView={{ width: "80%" }}
              viewport={{ once: true }}
              transition={{
                duration: 1.6,
                delay: 0.6,
                ease: "easeOut",
              }}
              className="
                h-full
                rounded-full
                bg-gradient-to-r
                from-amber-400
                to-orange-500
                shadow-[0_0_12px_var(--theme-literal-rgba-245-158-11-0p6)]
              "
            />
          </div>

          <div className="mt-3 flex items-center gap-1.5">
            <Zap className="h-3 w-3 fill-amber-400 text-amber-400" />

            <span className="text-[9px] text-white/35">
              Bringing your imagination to life
            </span>
          </div>
        </motion.div>

        {/* =====================================================
            SMALL STYLE CARD
        ====================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            x: -30,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          animate={{
            y: [0, 9, 0],
          }}
          viewport={{ once: true }}
          transition={{
            opacity: { delay: 0.3 },
            x: { delay: 0.3 },
            y: {
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          className="
            absolute
            bottom-[10%]
            left-[3%]
            z-30
            hidden
            w-[210px]
            rounded-2xl
            border
            border-white/10
            bg-[var(--theme-literal-101010)]/85
            p-4
            backdrop-blur-2xl
            lg:block
          "
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold">
              Choose your style
            </p>

            <Layers3 className="h-3.5 w-3.5 text-amber-400" />
          </div>

         <div className="mt-3 grid grid-cols-3 gap-2">
  {styles.map((style, index) => (
    <motion.div
      key={style.name}
      whileHover={{
        y: -3,
        scale: 1.04,
      }}
      transition={{
        duration: 0.2,
      }}
      className={`
        group
        relative
        aspect-[4/5]
        cursor-pointer
        overflow-hidden
        rounded-lg
        border
        ${
          index === 0
            ? "border-amber-500/60 shadow-[0_0_15px_var(--theme-literal-rgba-245-158-11-0p15)]"
            : "border-white/[0.08]"
        }
      `}
    >
      {/* Style Image */}
      <img
        src={style.image}
        alt={style.name}
        className="
          h-full
          w-full
          object-cover
          transition-transform
          duration-500
          group-hover:scale-110
        "
      />

      {/* Dark gradient so text stays readable */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-t
          from-black/90
          via-black/10
          to-transparent
        "
      />

      {/* Selected glow */}
      {index === 0 && (
        <div
          className="
            pointer-events-none
            absolute
            inset-0
            bg-amber-400/[0.06]
          "
        />
      )}

      {/* Style Name */}
      <div
        className="
          absolute
          bottom-0
          left-0
          right-0
          flex
          items-center
          justify-between
          p-2
        "
      >
        <span
          className={`
            text-[8px]
            font-bold
            sm:text-[9px]
            ${
              index === 0
                ? "text-amber-300"
                : "text-white/80"
            }
          `}
        >
          {style.name}
        </span>

        {index === 0 && (
          <div
            className="
              h-1.5
              w-1.5
              rounded-full
              bg-amber-400
              shadow-[0_0_8px_var(--theme-literal-rgba-251-191-36-0p9)]
            "
          />
        )}
      </div>
    </motion.div>
  ))}
</div>
        </motion.div>

        {/* =====================================================
            LAPTOP
        ====================================================== */}

        <div
          className="
            absolute
            left-1/2
            top-1/2
            z-20
            w-[96%]
            max-w-[980px]
            -translate-x-1/2
            -translate-y-1/2
            [perspective:1800px]
            sm:w-[88%]
            lg:w-[72%]
          "
        >
          <motion.div
            initial={{
              opacity: 0,
              y: 60,
              rotateX: 8,
              rotateY: -7,
              rotateZ: -1.5,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
              rotateX: 3,
              rotateY: -6,
              rotateZ: -1.2,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{
              rotateY: -3,
              rotateX: 1,
              rotateZ: -0.5,
              scale: 1.01,
            }}
            className="
              relative
              origin-center
              [transform-style:preserve-3d]
            "
          >
            {/* Laptop glow */}
            <div
              className="
                pointer-events-none
                absolute
                left-1/2
                top-[50%]
                -z-10
                h-[80%]
                w-[90%]
                -translate-x-1/2
                rounded-full
                bg-amber-500/20
                blur-[80px]
              "
            />

            {/* ===============================================
                SCREEN BODY
            ================================================ */}

            <div
              className="
                relative
                mx-auto
                w-[92%]
                rounded-t-[18px]
                border
                border-white/[0.12]
                bg-gradient-to-br
                from-[var(--theme-literal-282828)]
                via-[var(--theme-literal-111111)]
                to-[var(--theme-literal-050505)]
                p-[6px]
                shadow-[0_40px_100px_var(--theme-literal-rgba-0-0-0-0p75)]
                sm:rounded-t-[24px]
                sm:p-[9px]
              "
            >
              {/* Camera */}
              <div
                className="
                  absolute
                  left-1/2
                  top-[3px]
                  z-20
                  h-[3px]
                  w-[3px]
                  -translate-x-1/2
                  rounded-full
                  bg-white/25
                  sm:top-[5px]
                "
              />

              {/* =============================================
                  YOUR PRODUCT IMAGE GOES HERE
              ============================================== */}

              <div
                className="
                  relative
                  aspect-[16/10]
                  overflow-hidden
                  rounded-[12px]
                  bg-[var(--theme-literal-0a0a0a)]
                  sm:rounded-[17px]
                "
              >
                <img
                  src={PRODUCT_SCREEN_IMAGE}
                  alt="Product preview"
                  className="
                    h-full
                    w-full
                    object-cover
                    object-center
                  "
                />

                {/* Remove this overlay if you don't want it */}
                <div
                  className="
                    pointer-events-none
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-black/20
                    via-transparent
                    to-white/[0.03]
                  "
                />

                {/* Optional fake glass reflection */}
                <div
                  className="
                    pointer-events-none
                    absolute
                    -right-[10%]
                    -top-[35%]
                    h-[120%]
                    w-[40%]
                    rotate-[18deg]
                    bg-gradient-to-r
                    from-transparent
                    via-white/[0.035]
                    to-transparent
                    blur-xl
                  "
                />

                {/* Floating Play Button */}
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  className="
                    absolute
                    bottom-3
                    left-3
                    hidden
                    items-center
                    gap-2
                    rounded-full
                    border
                    border-white/10
                    bg-black/60
                    px-3
                    py-2
                    backdrop-blur-xl
                    sm:flex
                  "
                >
                  <div
                    className="
                      flex
                      h-7
                      w-7
                      items-center
                      justify-center
                      rounded-full
                      bg-amber-400
                      text-black
                    "
                  >
                    <Play className="h-3 w-3 fill-current" />
                  </div>

                  <span className="text-[9px] font-semibold text-white/70">
                    Preview creation
                  </span>
                </motion.div>
              </div>

              {/* Tiny bottom black bezel */}
              <div className="h-1.5 sm:h-2" />
            </div>

            {/* ===============================================
                LAPTOP HINGE
            ================================================ */}

            <div
              className="
                relative
                mx-auto
                h-[5px]
                w-[94%]
                bg-gradient-to-b
                from-[var(--theme-literal-262626)]
                to-[var(--theme-literal-090909)]
                sm:h-[7px]
              "
            />

            {/* ===============================================
                KEYBOARD BASE
            ================================================ */}

            <div
              className="
                relative
                mx-auto
                h-[58px]
                w-full
                origin-top
                rounded-b-[18px]
                border
                border-white/[0.08]
                bg-gradient-to-b
                from-[var(--theme-literal-262626)]
                via-[var(--theme-literal-161616)]
                to-[var(--theme-literal-080808)]
                shadow-[0_40px_55px_var(--theme-literal-rgba-0-0-0-0p7)]
                [transform:perspective(900px)_rotateX(58deg)]
                sm:h-[95px]
                sm:rounded-b-[28px]
              "
            >
              {/* Keyboard */}
              <div
                className="
                  absolute
                  left-1/2
                  top-[12%]
                  grid
                  w-[68%]
                  -translate-x-1/2
                  grid-cols-12
                  gap-[2px]
                  opacity-60
                  sm:gap-[3px]
                "
              >
                {Array.from({ length: 48 }).map((_, index) => (
                  <div
                    key={index}
                    className="
                      h-[3px]
                      rounded-[1px]
                      bg-white/[0.12]
                      sm:h-[6px]
                    "
                  />
                ))}
              </div>

              {/* Trackpad */}
              <div
                className="
                  absolute
                  bottom-[5%]
                  left-1/2
                  h-[20%]
                  w-[27%]
                  -translate-x-1/2
                  rounded-sm
                  border
                  border-white/[0.07]
                  bg-white/[0.015]
                "
              />
            </div>

            {/* Front laptop edge */}
            <div
              className="
                relative
                -mt-[7px]
                mx-auto
                h-[7px]
                w-[103%]
                rounded-b-[100%]
                bg-gradient-to-b
                from-[var(--theme-literal-1d1d1d)]
                to-black
                shadow-[0_15px_35px_var(--theme-literal-rgba-0-0-0-0p8)]
              "
            >
              <div
                className="
                  absolute
                  left-1/2
                  top-0
                  h-[2px]
                  w-[18%]
                  -translate-x-1/2
                  rounded-b-full
                  bg-white/10
                "
              />
            </div>
          </motion.div>
        </div>

        {/* =====================================================
            MOBILE FLOATING UI
        ====================================================== */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="
            absolute
            bottom-0
            left-1/2
            z-40
            flex
            -translate-x-1/2
            items-center
            gap-2
            rounded-2xl
            border
            border-white/10
            bg-black/70
            p-2
            backdrop-blur-xl
            lg:hidden
          "
        >
          <div
            className="
              flex
              items-center
              gap-1.5
              rounded-xl
              bg-amber-400
              px-3
              py-2
              text-[9px]
              font-black
              text-black
            "
          >
            <Video className="h-3 w-3" />
            Video
          </div>

          <div
            className="
              flex
              items-center
              gap-1.5
              rounded-xl
              px-3
              py-2
              text-[9px]
              font-bold
              text-white/45
            "
          >
            <ImageIcon className="h-3 w-3" />
            Image
          </div>

          <div
            className="
              flex
              items-center
              gap-1.5
              rounded-xl
              px-3
              py-2
              text-[9px]
              font-bold
              text-white/45
            "
          >
            <Sparkles className="h-3 w-3" />
            AI
          </div>
        </motion.div>
      </div>

      {/* =========================================================
          FLOOR / CINEMATIC LIGHT
      ========================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          bottom-0
          left-1/2
          h-px
          w-[75%]
          -translate-x-1/2
          bg-gradient-to-r
          from-transparent
          via-amber-400/70
          to-transparent
          shadow-[0_-10px_50px_var(--theme-literal-rgba-245-158-11-0p6)]
        "
      />
    </section>
  );
}