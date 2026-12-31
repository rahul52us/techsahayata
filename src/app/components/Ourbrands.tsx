"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles, Star } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import SectionHeading from "./common/SectionHeading";

type MediaType = "video" | "image";

interface MarqueeItem {
  type: MediaType;
  src: string;
  ratio: string;
}

interface MarqueeRowProps {
  items: MarqueeItem[];
  reverse?: boolean;
  duration?: number;
}

/* ------------------------------------------------------------------ */
/*  Media Sources & Standard Aspect Ratios                            */
/* ------------------------------------------------------------------ */
const videoUrls = [
  "https://del3o5ypqgi9j.cloudfront.net/toonbee/videosfe/slide2.mp4",
  "https://del3o5ypqgi9j.cloudfront.net/toonbee/videosfe/slide4.mp4",
  "https://del3o5ypqgi9j.cloudfront.net/toonbee/videosfe/slide1.mp4",
  "https://del3o5ypqgi9j.cloudfront.net/toonbee/videosfe/slide5.mp4",
];

const imageUrls: string[] = [
  "https://plus.unsplash.com/premium_vector-1721305430314-442bb7ba5090?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1640903581708-8d491706515b?q=80&w=1375&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1611457194403-d3aca4cf9d11?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1593085512500-5d55148d6f0d?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
];

const standardRatios = ["1/1", "16/9"];

// One deterministic pool of EVERY media asset, tagged by type.
// Built once at module load — never recomputed, never random per-render.
const ALL_MEDIA: { type: MediaType; src: string }[] = [
  ...videoUrls.map((src) => ({ type: "video" as const, src })),
  ...imageUrls.map((src) => ({ type: "image" as const, src })),
];

/**
 * Builds a row of `count` items by cycling through ALL_MEDIA in order,
 * starting at `offset`. This guarantees every video and every image
 * gets shown — nothing is skipped — and ratio assignment is
 * deterministic (index-based) instead of Math.random(), so the layout
 * never reshuffles between renders/remounts.
 */
function buildRow(count: number, offset: number): MarqueeItem[] {
  return Array.from({ length: count }, (_, i) => {
    const media = ALL_MEDIA[(offset + i) % ALL_MEDIA.length];
    const ratio = standardRatios[(offset + i) % standardRatios.length];
    return { ...media, ratio };
  });
}

/* ------------------------------------------------------------------ */
/*  Media Card — fills the card completely, plays only when visible   */
/* ------------------------------------------------------------------ */
function MediaCard({ item }: { item: MarqueeItem }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Only decode/play video while the card is in (or near) the viewport.
  // This is what keeps a row of many autoplaying videos smooth instead
  // of janky — off-screen videos are fully paused, not just hidden.
  useEffect(() => {
    if (item.type !== "video" || !containerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { root: null, rootMargin: "200px", threshold: 0.01 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [item.type]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isVisible) {
      video.play().catch(() => {}); // ignore autoplay-block rejections
    } else {
      video.pause();
    }
  }, [isVisible]);

  return (
    <div
      ref={containerRef}
      className="relative shrink-0 h-[180px] sm:h-[240px] md:h-[300px] rounded-[1.2rem] sm:rounded-[1.5rem] md:rounded-[2rem] bg-gradient-to-br from-orange-950 via-black to-amber-950 border border-orange-500/30 hover:border-orange-500/60 shadow-[0_8px_30px_var(--theme-literal-rgba-0-0-0-0p6)] overflow-hidden transition-all duration-300 group"
      style={{ aspectRatio: item.ratio }}
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/10 via-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10" />

      {item.type === "video" ? (
        <video
          ref={videoRef}
          src={item.src}
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 z-0"
          style={{
            width: "100%",
            height: "100%",
            maxWidth: "none",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />
      ) : (
        <img
          src={item.src}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 z-0"
          style={{
            width: "100%",
            height: "100%",
            maxWidth: "none",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Seamless Infinite Marquee Row Component                           */
/* ------------------------------------------------------------------ */
function MarqueeRow({ items, reverse = false, duration = 25 }: MarqueeRowProps) {
  // Memoized so the duplicated-for-loop array is built exactly once
  // per `items` identity, not on every parent re-render.
  const duplicatedItems = useMemo(() => [...items, ...items], [items]);

  return (
    <div className="overflow-hidden py-2 sm:py-3 w-full flex relative">
      <motion.div
        className="flex gap-2 sm:gap-3 md:gap-4 shrink-0 pl-2 pr-2 sm:pl-3 sm:pr-3 md:pl-4 md:pr-4"
        style={{ minWidth: "max-content" }}
        animate={{
          x: reverse ? ["-50%", "0%"] : ["0%", "-50%"],
        }}
        transition={{
          duration: duration,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {duplicatedItems.map((item, i) => (
          <MediaCard key={`${item.src}-${i}`} item={item} />
        ))}
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Brands Section Component                                          */
/* ------------------------------------------------------------------ */
export default function BrandsSection() {
  // Row 1 starts at offset 0, row 2 starts halfway through the pool —
  // together they cycle through every video + image at least once,
  // computed a single time and never regenerated.
  const row1Items = useMemo(() => buildRow(6, 0), []);
  const row2Items = useMemo(
    () => buildRow(6, Math.ceil(ALL_MEDIA.length / 2)),
    []
  );

  return (
    <section className="relative w-full py-16 sm:py-20 md:py-28 pt-4 overflow-hidden bg-transparent">
      {/* Content Container */}
      <div className="relative w-full z-10 px-4 sm:px-6 xl:px-0">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-8 md:mb-20 lg:mb-14 px-4 max-w-5xl mx-auto space-y-3 sm:space-y-4 md:space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-black/60 border border-amber-500/40 text-amber-300 font-extrabold text-[10px] sm:text-xs md:text-sm tracking-wider uppercase shadow-lg backdrop-blur-md -rotate-1"
          >
            <Sparkles
              size={14}
              className="text-amber-400 fill-amber-400 animate-spin sm:w-4 sm:h-4 md:w-[18px] md:h-[18px]"
            />
            <span>Our Partners</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <SectionHeading title="Brands" highlight="We Work With!" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-gray-700 text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-medium max-w-2xl lg:max-w-3xl mx-auto leading-relaxed"
          >
            Building fun, modern, and high-impact digital experiences for amazing
            teams! 🚀
          </motion.p>
        </div>

        {/* Marquee Canvas */}
        <div className="relative w-full space-y-3 sm:space-y-4">
          {/* Glow ring around the marquee area */}
          <div className="absolute inset-0 rounded-3xl border border-orange-500/5 shadow-[0_0_60px_var(--theme-literal-rgba-251-191-36-0p05)] pointer-events-none" />

          {/* Top row – slower */}
          <MarqueeRow items={row1Items} reverse={false} duration={30} />
          {/* Bottom row – faster */}
          <MarqueeRow items={row2Items} reverse={true} duration={20} />

          {/* Center Badge */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none w-[90%] sm:w-auto flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 sm:gap-2.5 px-5 sm:px-8 py-2.5 sm:py-3.5 rounded-2xl sm:rounded-3xl bg-black/90 border border-orange-500/50 shadow-[0_0_30px_var(--theme-literal-rgba-234-88-12-0p3)] backdrop-blur-xl"
            >
              <Heart size={18} className="text-red-500 fill-red-500 animate-bounce shrink-0 sm:w-5 sm:h-5" />
              <span className="text-xs sm:text-base font-bold text-white tracking-wide whitespace-nowrap">
                Crafted with love by{" "}
                <span className="text-amber-400 font-black underline decoration-amber-500/50">
                  TechSahayata
                </span>
              </span>
              <Star size={16} className="text-amber-400 fill-amber-400 shrink-0 sm:w-4 sm:h-4" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}