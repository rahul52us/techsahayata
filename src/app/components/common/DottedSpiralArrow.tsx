import { motion } from "framer-motion";
const DottedSpiralArrow = ({
  flip = false,
}: {
  flip?: boolean;
}) => {
  return (
    <div className="relative flex h-20 w-full items-center justify-center sm:h-24">
      <svg
        viewBox="0 0 100 100"
        fill="none"
        className={`h-full w-[90px] overflow-visible ${
          flip ? "-scale-x-100" : ""
        }`}
      >
        {/* soft background glow */}
        <path
          d="
            M50 5
            C78 5 84 24 69 34
            C55 44 35 36 39 23
            C43 11 61 14 63 27
            C66 43 48 51 47 65
            C46 75 50 82 50 90
          "
          stroke="var(--theme-literal-rgba-245-158-11-0p13)"
          strokeWidth="8"
          strokeLinecap="round"
        />

        {/* dotted spiral line */}
        <motion.path
          d="
            M50 5
            C78 5 84 24 69 34
            C55 44 35 36 39 23
            C43 11 61 14 63 27
            C66 43 48 51 47 65
            C46 75 50 82 50 90
          "
          stroke="url(#arrowGradient)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="2 7"
          animate={{
            strokeDashoffset: [0, -36],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* arrow head */}
        <motion.path
          d="M43 83 L50 91 L57 83"
          stroke="var(--theme-primary)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{
            y: [0, 3, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <defs>
          <linearGradient
            id="arrowGradient"
            x1="50"
            y1="5"
            x2="50"
            y2="90"
          >
            <stop stopColor="var(--theme-primary)" stopOpacity="0.25" />
            <stop offset="0.5" stopColor="var(--theme-secondary)" />
            <stop offset="1" stopColor="var(--theme-primary)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};
export default DottedSpiralArrow;