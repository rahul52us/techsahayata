"use client";

import { motion } from "framer-motion";
import {
  FileText,
  Grid,
  Music,
  User,
  Volume2,
  Wand2,
} from "lucide-react";
import React, { useEffect, useState } from "react";

interface StepItem {
  id: number;
  label: string;
  icon: React.ReactNode;
}

const steps: StepItem[] = [
  {
    id: 1,
    label: "From script",
    icon: <FileText className="w-4 h-4" />,
  },
  {
    id: 2,
    label: "Storyboard",
    icon: <Grid className="w-4 h-4" />,
  },
  {
    id: 3,
    label: "Characters",
    icon: <User className="w-4 h-4" />,
  },
  {
    id: 4,
    label: "Animation",
    icon: <Wand2 className="w-4 h-4" />,
  },
  {
    id: 5,
    label: "Voice",
    icon: <Volume2 className="w-4 h-4" />,
  },
  {
    id: 6,
    label: "Music",
    icon: <Music className="w-4 h-4" />,
  },
];

export default function StepperComp() {
  const [activeStep, setActiveStep] = useState(1);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  // Automatically move through steps when user isn't hovering
  useEffect(() => {
    if (hoveredStep !== null) return;

    const interval = window.setInterval(() => {
      setActiveStep((current) =>
        current >= steps.length ? 1 : current + 1
      );
    }, 3600);

    return () => window.clearInterval(interval);
  }, [hoveredStep]);

  const displayStep = hoveredStep ?? activeStep;

  const progress =
    ((displayStep - 1) / (steps.length - 1)) * 100;

  const handleMouseEnter = (stepId: number) => {
    setHoveredStep(stepId);

    // Also make it the new starting point when autoplay resumes
    setActiveStep(stepId);
  };

  const handleMouseLeave = () => {
    setHoveredStep(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="no-scrollbar -mx-4 mt-7 max-w-3xl snap-x snap-mandatory overflow-x-auto px-4 py-4 sm:mx-auto sm:mt-10 sm:px-2 md:mt-14"
    >
      <div className="relative flex min-w-[470px] items-start justify-between px-4 sm:min-w-full sm:px-6">
        {/* Base connector line */}
        <div
          className="
            absolute left-12 right-12 top-6
            h-[2px]
            -translate-y-1/2
            rounded-full
            bg-amber-200/50
            overflow-hidden
            z-0
          "
        >
          {/* Animated progress */}
          <motion.div
            className="
              absolute inset-y-0 left-0
              rounded-full
              bg-gradient-to-r
              from-amber-300
              via-amber-500
              to-orange-400
            "
            animate={{
              width: `${progress}%`,
            }}
            transition={{
              type: "spring",
              stiffness: 90,
              damping: 18,
            }}
          />

          {/* Shimmer */}
          <motion.div
            className="
              absolute top-0 bottom-0
              w-16
              bg-gradient-to-r
              from-transparent
              via-white/80
              to-transparent
            "
            animate={{
              x: ["-80px", "700px"],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </div>

        {steps.map((step, index) => {
          const isActive = displayStep === step.id;
          const isPassed = step.id < displayStep;

          return (
            <motion.button
              key={step.id}
              type="button"
              onMouseEnter={() => handleMouseEnter(step.id)}
              onMouseLeave={handleMouseLeave}
              onClick={() => setActiveStep(step.id)}
              whileTap={{ scale: 0.9 }}
              className="
                relative z-10
                flex snap-center flex-col items-center
                group
                outline-none
              "
            >
              {/* Glow */}
              <motion.div
                className="
                  absolute top-0
                  w-12 h-12
                  rounded-full
                  bg-amber-400/20
                  blur-md
                "
                animate={
                  isActive
                    ? {
                        scale: [1, 1.7, 1],
                        opacity: [0.25, 0.5, 0.25],
                      }
                    : {
                        scale: 0.7,
                        opacity: 0,
                      }
                }
                transition={{
                  duration: 2,
                  repeat: isActive ? Infinity : 0,
                  ease: "easeInOut",
                }}
              />

              {/* Expanding pulse */}
              {isActive && (
                <motion.div
                  className="
                    absolute top-0
                    w-12 h-12
                    rounded-full
                    border border-amber-400/50
                  "
                  initial={{
                    scale: 1,
                    opacity: 0.7,
                  }}
                  animate={{
                    scale: 1.55,
                    opacity: 0,
                  }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />
              )}

              {/* Main node */}
              <motion.div
                animate={{
                  y: isActive ? -4 : 0,
                  scale: isActive ? 1.12 : 1,
                }}
                whileHover={{
                  y: -6,
                  scale: 1.12,
                }}
                transition={{
                  type: "spring",
                  stiffness: 320,
                  damping: 18,
                }}
                className={`
                  relative
                  w-12 h-12
                  rounded-full
                  backdrop-blur-xl
                  border
                  flex items-center justify-center
                  transition-colors duration-300
                  ${
                    isActive
                      ? "bg-amber-100 border-amber-400 shadow-[0_8px_30px_var(--theme-literal-rgba-245-158-11-0p25)]"
                      : isPassed
                      ? "bg-amber-50 border-amber-300 shadow-sm"
                      : "bg-white/80 border-amber-200/70 shadow-md"
                  }
                `}
              >
                {/* Icon */}
                <motion.div
                  animate={
                    isActive
                      ? {
                          rotate: [0, -8, 8, 0],
                          scale: [1, 1.12, 1],
                        }
                      : {
                          rotate: 0,
                          scale: 1,
                        }
                  }
                  transition={{
                    duration: 0.5,
                  }}
                  className={
                    isActive || isPassed
                      ? "text-amber-600"
                      : "text-amber-400"
                  }
                >
                  {step.icon}
                </motion.div>

                {/* Orbiting dot */}
                {isActive && (
                  <motion.div
                    className="absolute inset-[-5px]"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <span
                      className="
                        absolute
                        top-0 left-1/2
                        -translate-x-1/2
                        w-1.5 h-1.5
                        rounded-full
                        bg-orange-400
                        shadow-[0_0_8px_var(--theme-literal-rgba-251-146-60-0p8)]
                      "
                    />
                  </motion.div>
                )}

                {/* Step number */}
                <motion.span
                  animate={{
                    scale: isActive ? 1 : 0.9,
                  }}
                  className={`
                    absolute
                    -top-1.5 -right-1.5
                    w-4 h-4
                    rounded-full
                    flex items-center justify-center
                    text-[8px] font-bold
                    border border-white
                    ${
                      isActive
                        ? "bg-amber-500 text-white"
                        : "bg-amber-100 text-amber-700"
                    }
                  `}
                >
                  {index + 1}
                </motion.span>
              </motion.div>

              {/* Label */}
              <motion.span
                animate={{
                  y: isActive ? 2 : 0,
                  scale: isActive ? 1.04 : 1,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                }}
                className={`
                  mt-3
                  text-[11px] sm:text-xs
                  font-semibold
                  whitespace-nowrap
                  transition-colors duration-300
                  ${
                    isActive
                      ? "text-amber-800"
                      : "text-amber-700/70 group-hover:text-amber-800"
                  }
                `}
              >
                {step.label}
              </motion.span>

              {/* Bottom active indicator */}
              <motion.div
                initial={false}
                animate={{
                  width: isActive ? 18 : 0,
                  opacity: isActive ? 1 : 0,
                }}
                transition={{
                  duration: 0.3,
                }}
                className="
                  mt-1
                  h-[2px]
                  rounded-full
                  bg-gradient-to-r
                  from-amber-400
                  to-orange-400
                "
              />
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
