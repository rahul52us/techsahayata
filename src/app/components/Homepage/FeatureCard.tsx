import React, { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
  index: number;
}

const GRID_SIZE = 22;

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, desc, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  // Cursor position inside the card (px). Starts off-card so nothing is lit.
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  // 3D tilt, smoothed with springs
  const rotateX = useSpring(0, { stiffness: 180, damping: 18, mass: 0.4 });
  const rotateY = useSpring(0, { stiffness: 180, damping: 18, mass: 0.4 });

  // Icon drifts slightly toward the cursor
  const iconX = useSpring(0, { stiffness: 200, damping: 20 });
  const iconY = useSpring(0, { stiffness: 200, damping: 20 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);

    if (reduceMotion) return;
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;
    rotateY.set(px * 8);
    rotateX.set(-py * 8);
    iconX.set(px * 8);
    iconY.set(py * 8);
  };

  const handlePointerLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
    rotateX.set(0);
    rotateY.set(0);
    iconX.set(0);
    iconY.set(0);
  };

  // Border: faint at rest, bright blue where the cursor is
  const borderBg = useMotionTemplate`radial-gradient(260px circle at ${mouseX}px ${mouseY}px, rgba(56,189,248,0.9), rgba(37,99,235,0.15) 75%)`;

  // Soft light that follows the cursor inside the card
  const spotlight = useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, rgba(56,189,248,0.14), transparent 70%)`;

  // Circuit grid that only appears around the cursor
  const gridMask = useMotionTemplate`radial-gradient(170px circle at ${mouseX}px ${mouseY}px, black, transparent)`;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.06, type: "spring", stiffness: 100 }}
      whileTap={{ scale: 0.985 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="group relative h-full rounded-2xl p-px sm:rounded-3xl"
      style={{
        background: borderBg,
        rotateX,
        rotateY,
        transformPerspective: 1000,
        boxShadow: "0 8px 32px var(--theme-overlay)",
      }}
    >
      <div className="relative h-full overflow-hidden rounded-[inherit] bg-[#050b1a] p-5 sm:p-7">
        {/* Circuit grid revealed by cursor */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            backgroundImage:
              "linear-gradient(rgba(56,189,248,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.22) 1px, transparent 1px)",
            backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px`,
            WebkitMaskImage: gridMask,
            maskImage: gridMask,
          }}
        />

        {/* Cursor light */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlight }}
        />

        {/* Resting glow at the bottom edge */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
          style={{
            background:
              "linear-gradient(to top, rgba(37,99,235,0.08), transparent)",
          }}
        />

        <div className="relative">
          {/* Icon tile */}
          <motion.div
            style={{ x: iconX, y: iconY }}
            className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-sky-400 ring-1 ring-blue-500/20 transition-all duration-300 group-hover:bg-blue-500/20 group-hover:text-sky-300 group-hover:ring-sky-400/60 group-hover:shadow-[0_0_24px_rgba(56,189,248,0.35)]"
          >
            {icon}
          </motion.div>

          <h3 className="mb-2 text-xl font-bold leading-snug tracking-tight text-white transition-colors duration-300 group-hover:text-sky-100">
            {title}
          </h3>
          <p className="text-base leading-relaxed text-gray-400 transition-colors duration-300 group-hover:text-gray-300">
            {desc}
          </p>

          {/* Accent line that draws in on hover */}
          <div className="mt-5 h-px w-full overflow-hidden bg-white/5">
            <div className="h-full w-0 bg-gradient-to-r from-blue-500 via-sky-400 to-transparent transition-all duration-500 ease-out group-hover:w-full" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default FeatureCard;