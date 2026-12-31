"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect } from "react";

const LEFT_PATHS = [
  { d: "M0 90H170V160H310", stroke: "var(--theme-literal-rgba-251-146-60-p42)", w: 1.5 },
  { d: "M0 180H100V260H250V340H360", stroke: "var(--theme-literal-rgba-251-191-36-p35)", w: 1 },
  { d: "M30 0V100H120V215", stroke: "var(--theme-literal-rgba-249-115-22-p42)", w: 1.5 },
  { d: "M210 0V120H300V250H430", stroke: "var(--theme-literal-rgba-251-146-60-p3)", w: 1 },
  { d: "M0 390H140V320H230", stroke: "var(--theme-literal-rgba-251-191-36-p32)", w: 1.5 },
  { d: "M80 510V420H190V370", stroke: "var(--theme-literal-rgba-249-115-22-p3)", w: 1 },
];

const LEFT_NODES = [
  [170, 90], [310, 160], [100, 260], [250, 340],
  [120, 215], [300, 250], [140, 320], [190, 370],
];

const RIGHT_PATHS = [
  { d: "M700 70L570 130L620 230L500 280L560 390", stroke: "var(--theme-literal-rgba-251-146-60-p4)" },
  { d: "M700 210L590 260L470 200L390 300", stroke: "var(--theme-literal-rgba-251-191-36-p3)" },
  { d: "M670 430L560 390L470 470L360 420", stroke: "var(--theme-literal-rgba-249-115-22-p32)" },
  { d: "M570 130L470 90L400 180", stroke: "var(--theme-literal-rgba-251-146-60-p26)" },
  { d: "M620 230L530 170", stroke: "var(--theme-literal-rgba-251-191-36-p24)" },
];

const RIGHT_NODES = [
  [570, 130], [620, 230], [500, 280], [560, 390], [590, 260],
  [470, 200], [390, 300], [470, 470], [400, 180],
];

export default function HeroBg() {
  const reduceMotion = useReducedMotion();

  // cursor-reactive drift for the central glow — subtle, clamped, never full-bleed
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const glowX = useSpring(mx, { stiffness: 35, damping: 18 });
  const glowY = useSpring(my, { stiffness: 35, damping: 18 });

  useEffect(() => {
    if (reduceMotion) return;
    const onMove = (e:any) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 70);
      my.set((e.clientY / window.innerHeight - 0.5) * 40);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my, reduceMotion]);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Main gradient — unchanged */}
      <div
        className="absolute inset-0"
        style={{
          background: "var(--theme-header-background)",
        }}
      />

      {/* center atmospheric glow — now drifts gently toward the cursor */}
      <motion.div
        style={{
          x: reduceMotion ? 0 : glowX,
          y: reduceMotion ? 0 : glowY,
          background:
            "radial-gradient(circle, var(--theme-literal-rgba-249-115-22-p26) 0%, var(--theme-literal-rgba-251-191-36-p08) 45%, transparent 72%)",
        }}
        className="absolute left-1/2 top-[-180px] h-[700px] w-[900px] -translate-x-1/2 opacity-50 blur-[100px]"
      />

      {/* ========================================= */}
      {/* LEFT CIRCUIT BOARD — bounded corner box     */}
      {/* ========================================= */}
      <div
        className="absolute -left-20 -top-10 h-[480px] w-[520px] opacity-60 sm:h-[550px] sm:w-[600px] lg:h-[650px] lg:w-[700px]"
        style={{
          maskImage:
            "radial-gradient(circle at 25% 25%, black 0%, black 35%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(circle at 25% 25%, black 0%, black 35%, transparent 72%)",
        }}
      >
        <svg viewBox="0 0 700 650" fill="none" className="h-full w-full">
          {LEFT_PATHS.map((p, i) => (
            <g key={i}>
              {/* static faint wire */}
              <path d={p.d} stroke={p.stroke} strokeWidth={p.w} />
              {/* traveling pulse of light along the same wire */}
              {!reduceMotion && (
                <motion.path
                  d={p.d}
                  stroke="var(--theme-literal-fde68a)"
                  strokeWidth={p.w + 0.5}
                  strokeLinecap="round"
                  strokeDasharray="6 260"
                  animate={{ strokeDashoffset: [0, -520] }}
                  transition={{
                    duration: 3.2 + i * 0.4,
                    repeat: Infinity,
                    ease: "linear",
                    delay: i * 0.3,
                  }}
                />
              )}
            </g>
          ))}

          {LEFT_NODES.map(([cx, cy], i) => (
            <g key={i}>
              {/* sonar ping ring */}
              <motion.circle
                cx={cx}
                cy={cy}
                r={5}
                fill="none"
                stroke="var(--theme-literal-fb923c)"
                strokeWidth={1}
                animate={
                  reduceMotion
                    ? { opacity: 0.4 }
                    : { r: [5, 20], opacity: [0.5, 0] }
                }
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: "easeOut",
                }}
              />
              {/* solid core */}
              <motion.circle
                cx={cx}
                cy={cy}
                r="5"
                fill="var(--theme-literal-fb923c)"
                animate={
                  reduceMotion
                    ? { opacity: 0.7 }
                    : { opacity: [0.3, 1, 0.3], r: [4, 6, 4] }
                }
                transition={{
                  duration: 2.5 + i * 0.2,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            </g>
          ))}
        </svg>
      </div>

      {/* ========================================= */}
      {/* RIGHT DIGITAL NETWORK — bounded corner box  */}
      {/* ========================================= */}
      <div
        className="absolute -right-10 top-0 h-[500px] w-[500px] opacity-60 sm:h-[600px] sm:w-[600px] lg:h-[700px] lg:w-[700px]"
        style={{
          maskImage:
            "radial-gradient(circle at 75% 20%, black 0%, black 32%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(circle at 75% 20%, black 0%, black 32%, transparent 72%)",
        }}
      >
        <svg viewBox="0 0 700 700" fill="none" className="h-full w-full">
          {RIGHT_PATHS.map((p, i) => (
            <g key={i}>
              <path d={p.d} stroke={p.stroke} />
              {!reduceMotion && (
                <motion.path
                  d={p.d}
                  stroke="var(--theme-literal-fef3c7)"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeDasharray="5 240"
                  animate={{ strokeDashoffset: [0, -480] }}
                  transition={{
                    duration: 3.6 + i * 0.35,
                    repeat: Infinity,
                    ease: "linear",
                    delay: i * 0.25,
                  }}
                />
              )}
            </g>
          ))}

          {RIGHT_NODES.map(([cx, cy], i) => (
            <g key={i}>
              <motion.circle
                cx={cx}
                cy={cy}
                r="11"
                fill="var(--theme-literal-rgba-249-115-22-p08)"
                stroke="var(--theme-literal-rgba-251-146-60-p35)"
                animate={
                  reduceMotion
                    ? { opacity: 0.5 }
                    : { r: [8, 14, 8], opacity: [0.4, 0.8, 0.4] }
                }
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.25 }}
              />
              <circle cx={cx} cy={cy} r="3.5" fill="var(--theme-warning)" />
            </g>
          ))}
        </svg>
      </div>

      {/* ========================================= */}
      {/* RADAR SWEEP — small, bounded signature      */}
      {/* element; a single deliberate focal point    */}
      {/* rather than motion scattered everywhere     */}
      {/* ========================================= */}
      <div className="absolute right-[8%] bottom-[6%] h-[130px] w-[130px] opacity-45 hidden sm:block">
        <div className="absolute inset-0 rounded-full border border-amber-200/25" />
        <div className="absolute inset-[20%] rounded-full border border-amber-200/20" />
        {!reduceMotion && (
          <motion.div
            className="absolute left-1/2 top-1/2 h-1/2 w-[70px] origin-top-left"
            style={{
              background:
                "conic-gradient(from 0deg, var(--theme-literal-rgba-251-191-36-p55), transparent 35%)",
              clipPath: "polygon(0 0, 100% 0, 0 100%)",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          />
        )}
        <div className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-200" />
      </div>

      {/* ========================================= */}
      {/* DIGITAL DOT MATRIX — unchanged              */}
      {/* ========================================= */}
      <div
        className="absolute right-[4%] top-[12%] h-[240px] w-[240px] opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--theme-literal-rgba-251-191-36-p8) 1.2px, transparent 1.2px)",
          backgroundSize: "16px 16px",
          maskImage: "radial-gradient(circle, black 15%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(circle, black 15%, transparent 70%)",
        }}
      />

      <div
        className="absolute left-[2%] top-[20%] h-[180px] w-[200px] opacity-15"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--theme-literal-rgba-251-146-60-p9) 1px, transparent 1px)",
          backgroundSize: "13px 13px",
          maskImage: "radial-gradient(circle, black 10%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(circle, black 10%, transparent 70%)",
        }}
      />

      {/* ========================================= */}
      {/* MOVING DATA PULSES — unchanged              */}
      {/* ========================================= */}
      {!reduceMotion && (
        <>
          <motion.div
            animate={{ x: [0, 180, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-[6%] top-[92px] h-2 w-2 rounded-full bg-amber-300 shadow-[0_0_18px_var(--theme-literal-rgba-251-191-36-p9)]"
          />
          <motion.div
            animate={{ y: [0, 150, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 6, repeat: Infinity, delay: 1, ease: "easeInOut" }}
            className="absolute right-[12%] top-[8%] h-2 w-2 rounded-full bg-orange-300 shadow-[0_0_18px_var(--theme-literal-rgba-251-146-60-p9)]"
          />
        </>
      )}

      {/* subtle digital grid — unchanged, still capped to top area */}
      <div
        className="absolute inset-x-0 top-0 h-[650px] opacity-[0.05]"
        style={{
          backgroundImage: `
            linear-gradient(var(--theme-literal-rgba-255-255-255-p3) 1px, transparent 1px),
            linear-gradient(90deg, var(--theme-literal-rgba-255-255-255-p3) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          maskImage: "linear-gradient(to bottom, black 0%, transparent 75%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 0%, transparent 75%)",
        }}
      />
    </div>
  );
}
