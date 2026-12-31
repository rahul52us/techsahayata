import { motion } from "framer-motion";
import SectionHeading from "../common/SectionHeading";

export default function ComplicatedToSimple() {
  return (
    <section
      className="
        relative
        w-full
        overflow-hidden
        bg-[var(--theme-literal-fffdfa)]
        px-4
        py-14
        text-amber-950
        sm:py-24
        lg:py-28
      "
    >
      {/* =====================================================
          BACKGROUND
      ====================================================== */}

      {/* Warm center glow */}
      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-[48%]
          h-[420px]
          w-[750px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[radial-gradient(circle,var(--theme-literal-rgba-251-191-36-0p16)_0%,var(--theme-literal-rgba-249-115-22-0p07)_42%,transparent_72%)]
          blur-3xl
        "
      />

      {/* Left decorative honeycomb */}
      <div className="pointer-events-none absolute -left-24 top-0 h-full w-[430px] opacity-[0.42]">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 430 850"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="leftHoneycomb"
              width="58"
              height="50"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M29 1 L57 16.5 L57 33.5 L29 49 L1 33.5 L1 16.5 Z"
                stroke="url(#leftHexGradient)"
                strokeWidth="1"
                fill="none"
              />
            </pattern>

            <linearGradient
              id="leftHexGradient"
              x1="0"
              y1="0"
              x2="1"
              y2="1"
            >
              <stop stopColor="var(--theme-primary)" stopOpacity="0.5" />
              <stop offset="1" stopColor="var(--theme-literal-fb923c)" stopOpacity="0.08" />
            </linearGradient>

            <linearGradient id="leftFade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="white" />
              <stop offset="0.65" stopColor="white" stopOpacity="0.65" />
              <stop offset="1" stopColor="white" stopOpacity="0" />
            </linearGradient>

            <mask id="leftMask">
              <rect
                width="430"
                height="850"
                fill="url(#leftFade)"
              />
            </mask>
          </defs>

          <rect
            width="430"
            height="850"
            fill="url(#leftHoneycomb)"
            mask="url(#leftMask)"
          />
        </svg>
      </div>

      {/* Right decorative honeycomb */}
      <div className="pointer-events-none absolute -right-24 top-0 h-full w-[430px] opacity-[0.42]">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 430 850"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="rightHoneycomb"
              width="58"
              height="50"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M29 1 L57 16.5 L57 33.5 L29 49 L1 33.5 L1 16.5 Z"
                stroke="url(#rightHexGradient)"
                strokeWidth="1"
                fill="none"
              />
            </pattern>

            <linearGradient
              id="rightHexGradient"
              x1="0"
              y1="0"
              x2="1"
              y2="1"
            >
              <stop stopColor="var(--theme-literal-fb923c)" stopOpacity="0.08" />
              <stop offset="1" stopColor="var(--theme-primary)" stopOpacity="0.5" />
            </linearGradient>

            <linearGradient id="rightFade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="white" stopOpacity="0" />
              <stop offset="0.35" stopColor="white" stopOpacity="0.65" />
              <stop offset="1" stopColor="white" />
            </linearGradient>

            <mask id="rightMask">
              <rect
                width="430"
                height="850"
                fill="url(#rightFade)"
              />
            </mask>
          </defs>

          <rect
            width="430"
            height="850"
            fill="url(#rightHoneycomb)"
            mask="url(#rightMask)"
          />
        </svg>
      </div>

      {/* Left orange decorative blob */}
      <div
        className="
          pointer-events-none
          absolute
          -left-36
          top-[35%]
          h-[340px]
          w-[340px]
          rounded-full
          border-[60px]
          border-amber-100/40
        "
      />

      {/* Right orange decorative blob */}
      <div
        className="
          pointer-events-none
          absolute
          -right-32
          bottom-[8%]
          h-[300px]
          w-[300px]
          rounded-full
          border-[55px]
          border-orange-100/50
        "
      />

      {/* dotted pattern - left */}
      <div
        className="
          pointer-events-none
          absolute
          left-[4%]
          top-[33%]
          hidden
          h-28
          w-28
          opacity-40
          md:block
          [background-image:radial-gradient(#f59e0b_1.5px,transparent_1.5px)]
          [background-size:13px_13px]
        "
      />

      {/* dotted pattern - right */}
      <div
        className="
          pointer-events-none
          absolute
          bottom-[15%]
          right-[5%]
          hidden
          h-32
          w-32
          opacity-30
          md:block
          [background-image:radial-gradient(#fb923c_1.5px,transparent_1.5px)]
          [background-size:14px_14px]
        "
      />

      {/* Small floating circles */}
      <div className="pointer-events-none absolute left-[17%] top-[15%] h-2 w-2 rounded-full bg-amber-400/70" />
      <div className="pointer-events-none absolute left-[21%] top-[22%] h-1.5 w-1.5 rounded-full bg-orange-400/50" />
      <div className="pointer-events-none absolute right-[17%] top-[16%] h-2.5 w-2.5 rounded-full bg-orange-400/60" />
      <div className="pointer-events-none absolute right-[24%] bottom-[20%] h-2 w-2 rounded-full bg-amber-400/50" />

      {/* =====================================================
          CONTENT
      ====================================================== */}

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative mb-8 sm:mb-20 lg:mb-12"
        >
          <SectionHeading
            title="Turn Complicated into"
            highlight="Simple"
          />
        </motion.div>

        {/* =====================================================
            ILLUSTRATIONS
        ====================================================== */}

        <div
          className="
            relative
            grid
            w-full
            grid-cols-1
            items-center
            gap-12
            px-2
            md:grid-cols-2
            md:gap-10
            lg:gap-16
          "
        >
          {/* Connecting path desktop */}
          <svg
            className="
              pointer-events-none
              absolute
              left-1/2
              top-[54%]
              hidden
              h-[150px]
              w-[42%]
              -translate-x-1/2
              -translate-y-1/2
              md:block
            "
            viewBox="0 0 500 150"
            fill="none"
          >
            <defs>
              <linearGradient
                id="connectionGradient"
                x1="0"
                y1="0"
                x2="500"
                y2="0"
              >
                <stop
                  offset="0%"
                  stopColor="var(--theme-primary)"
                  stopOpacity="0"
                />
                <stop
                  offset="25%"
                  stopColor="var(--theme-primary)"
                  stopOpacity="0.4"
                />
                <stop
                  offset="70%"
                  stopColor="var(--theme-secondary)"
                  stopOpacity="0.4"
                />
                <stop
                  offset="100%"
                  stopColor="var(--theme-secondary)"
                  stopOpacity="0"
                />
              </linearGradient>
            </defs>

            <motion.path
              d="M15 90 C135 15 360 145 485 62"
              stroke="url(#connectionGradient)"
              strokeWidth="2"
              strokeDasharray="7 10"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 1.5,
                delay: 0.4,
                ease: "easeInOut",
              }}
            />
          </svg>

          {/* ================= LEFT ================= */}

          <motion.div
            initial={{ opacity: 0, x: -45, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              ease: "easeOut",
            }}
            className="
              relative
              flex
              min-h-[280px]
              w-full
              items-center
              justify-center
              sm:min-h-[400px]
              lg:min-h-[400px]
            "
          >
            {/* Background glow */}
            <div
              className="
                pointer-events-none
                absolute
                left-1/2
                top-1/2
                h-[230px]
                w-[280px]
                -translate-x-1/2
                -translate-y-1/2
                rounded-full
                bg-amber-300/20
                blur-[70px]
                sm:h-[320px]
                sm:w-[430px]
              "
            />

            {/* Circular accent */}
            <div
              className="
                pointer-events-none
                absolute
                left-1/2
                top-1/2
                h-[250px]
                w-[250px]
                -translate-x-1/2
                -translate-y-1/2
                rounded-full
                border
                border-dashed
                border-amber-300/40
                sm:h-[360px]
                sm:w-[360px]
              "
            />

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15, rotate: -3 }}
              whileInView={{ opacity: 1, y: 0, rotate: -5 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="
                absolute
                left-[2%]
                top-0
                z-30
                sm:left-[4%]
                lg:left-[5%]
              "
            >
              <div
                className="
                  relative
                  rounded-[22px]
                  border
                  border-amber-300/60
                  bg-white/90
                  px-4
                  py-3
                  shadow-[0_14px_35px_var(--theme-literal-rgba-245-158-11-0p18)]
                  backdrop-blur-lg
                "
              >
                <p className="text-xs font-bold leading-[1.3] text-amber-950 sm:text-sm">
                  So{" "}
                  <span className="font-black text-orange-600">
                    Simple
                  </span>{" "}
                  a child
                  <br />
                  can master it.
                </p>

                <div className="absolute -bottom-2 right-8 h-4 w-4 rotate-45 border-b border-r border-amber-300/60 bg-white" />
              </div>
            </motion.div>

            {/* arrow */}
            <motion.svg
              initial={{ opacity: 0, pathLength: 0 }}
              whileInView={{ opacity: 1, pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.75, duration: 0.6 }}
              className="
                pointer-events-none
                absolute
                left-[20%]
                top-[22%]
                z-20
                h-16
                w-16
                rotate-[14deg]
                text-amber-500
                sm:left-[21%]
              "
              viewBox="0 0 70 70"
              fill="none"
            >
              <path
                d="M10 8 C40 15 45 30 49 52"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              <path
                d="M41 44 L49 53 L56 43"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>

            {/* IMAGE */}
            <motion.div
              whileHover={{
                scale: 1.045,
                y: -8,
                rotate: -1.5,
              }}
              transition={{
                type: "spring",
                stiffness: 250,
                damping: 18,
              }}
              className="
                relative
                z-10
                mt-8
                w-[92%]
                max-w-[570px]
                sm:w-[90%]
                lg:w-[100%]
              "
            >
              <img
                src="https://toonbee.ai/images/turn1.webp"
                alt="Child playing on laptop cartoon illustration"
                className="
                  h-auto
                  w-full
                  object-contain
                  drop-shadow-[0_25px_25px_var(--theme-literal-rgba-120-53-15-0p18)]
                "
              />
            </motion.div>

            {/* tiny sparkle */}
            <motion.div
              animate={{
                y: [0, -7, 0],
                rotate: [0, 12, 0],
              }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute
                bottom-[8%]
                right-[10%]
                text-xl
                text-amber-400
                sm:text-2xl
              "
            >
              ✦
            </motion.div>
          </motion.div>

          {/* ================= RIGHT ================= */}

          <motion.div
            initial={{ opacity: 0, x: 45, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.12,
              ease: "easeOut",
            }}
            className="
              relative
              flex
              min-h-[270px]
              w-full
              items-center
              justify-center
              sm:min-h-[400px]
              lg:min-h-[400px]
            "
          >
            {/* Glow */}
            <div
              className="
                pointer-events-none
                absolute
                left-1/2
                top-1/2
                h-[230px]
                w-[280px]
                -translate-x-1/2
                -translate-y-1/2
                rounded-full
                bg-orange-300/20
                blur-[70px]
                sm:h-[320px]
                sm:w-[430px]
              "
            />

            {/* Circular accent */}
            <div
              className="
                pointer-events-none
                absolute
                left-1/2
                top-1/2
                h-[250px]
                w-[250px]
                -translate-x-1/2
                -translate-y-1/2
                rounded-full
                border
                border-dashed
                border-orange-300/35
                sm:h-[360px]
                sm:w-[360px]
              "
            />

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15, rotate: 3 }}
              whileInView={{ opacity: 1, y: 0, rotate: 5 }}
              viewport={{ once: true }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="
                absolute
                right-[2%]
                top-0
                z-30
                sm:right-[4%]
                lg:right-[5%]
              "
            >
              <div
                className="
                  relative
                  rounded-[22px]
                  border
                  border-orange-300/60
                  bg-white/90
                  px-4
                  py-3
                  shadow-[0_14px_35px_var(--theme-literal-rgba-249-115-22-0p16)]
                  backdrop-blur-lg
                "
              >
                <p className="text-xs font-bold leading-[1.3] text-amber-950 sm:text-sm">
                  So{" "}
                  <span className="font-black text-orange-600">
                    Advanced
                  </span>
                  <br />
                  agencies use it.
                </p>

                <div className="absolute -bottom-2 left-8 h-4 w-4 rotate-45 border-b border-r border-orange-300/60 bg-white" />
              </div>
            </motion.div>

            {/* arrow */}
            <motion.svg
              initial={{ opacity: 0, pathLength: 0 }}
              whileInView={{ opacity: 1, pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="
                pointer-events-none
                absolute
                right-[19%]
                top-[22%]
                z-20
                h-16
                w-16
                -rotate-[18deg]
                scale-x-[-1]
                text-orange-500
              "
              viewBox="0 0 70 70"
              fill="none"
            >
              <path
                d="M10 8 C40 15 45 30 49 52"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              <path
                d="M41 44 L49 53 L56 43"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>

            {/* IMAGE */}
            <motion.div
              whileHover={{
                scale: 1.045,
                y: -8,
                rotate: 1.5,
              }}
              transition={{
                type: "spring",
                stiffness: 250,
                damping: 18,
              }}
              className="
                relative
                z-10
                mt-8
                w-[74%]
                max-w-[590px]
                sm:w-[92%]
                lg:w-[90%]
              "
            >
              <img
                src="https://toonbee.ai/images/turn2.webp"
                alt="Operations team working at desk 3D cartoon style"
                className="
                  h-auto
                  w-full
                  object-contain
                  drop-shadow-[0_25px_25px_var(--theme-literal-rgba-120-53-15-0p18)]
                "
              />
            </motion.div>

            {/* Sparkle */}
            <motion.div
              animate={{
                y: [0, -8, 0],
                rotate: [0, -14, 0],
              }}
              transition={{
                duration: 3.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute
                bottom-[5%]
                left-[10%]
                text-xl
                text-orange-400
                sm:text-2xl
              "
            >
              ✦
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom subtle decorative line */}
        <div className=" flex items-center gap-2 opacity-70 sm:mt-2">
          <div className="h-px w-10 bg-gradient-to-r from-transparent to-amber-400" />
          <div className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          <div className="h-1 w-1 rounded-full bg-orange-400" />
          <div className="h-px w-10 bg-gradient-to-l from-transparent to-orange-400" />
        </div>
      </div>
    </section>
  );
}
