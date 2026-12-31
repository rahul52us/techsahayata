"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Swiper as SwiperClass } from "swiper";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import SectionHeading from "./common/SectionHeading";
import { SLIDES } from "./utils/slider";

/* ═══════════════════════════════════════════
   🌟 Funky floating decorations
   ═══════════════════════════════════════════ */
const Sparkle = ({ className = "" }: { className?: string }) => (
  <motion.svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    animate={{ rotate: [0, 180, 360], scale: [1, 1.3, 1] }}
    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
  >
    <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
  </motion.svg>
);

const Blob = ({ className = "", color = "bg-orange-300" }: { className?: string; color?: string }) => (
  <motion.div
    className={`absolute rounded-full blur-2xl pointer-events-none ${color} ${className}`}
    animate={{ y: [0, -25, 0], x: [0, 15, 0], scale: [1, 1.15, 1] }}
    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
  />
);

export default function SliderSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [swiper, setSwiper] = useState<SwiperClass | null>(null);
  const settleRafRef = useRef<number | null>(null);
  const settleCountRef = useRef(0);

  /* ═══════════════════════════════════════════
     🎢 ARC TRANSFORM ENGINE — no CSS transitions
     on cards, pure JS frame-by-frame updates
     ═══════════════════════════════════════════ */
  const updateCardTransforms = useCallback((instance: SwiperClass) => {
    if (!instance?.el) return;
    const carouselBounds = instance.el.getBoundingClientRect();
    const carouselCenter = carouselBounds.left + carouselBounds.width / 2;
    const configuredGap = instance.params.spaceBetween;
    const gap =
      typeof configuredGap === "number"
        ? configuredGap
        : typeof configuredGap === "string"
          ? Number.parseFloat(configuredGap) || 50
          : 50;

    instance.slides.forEach((slide) => {
      const card = slide.querySelector<HTMLElement>(".carousel-card");
      if (!card) return;

      const slideBounds = slide.getBoundingClientRect();
      const slideCenter = slideBounds.left + slideBounds.width / 2;

      const rawProgress = (slideCenter - carouselCenter) / (slideBounds.width + gap);
      const progress = Math.max(-3.5, Math.min(3.5, rawProgress));
      const distance = Math.abs(progress);
      const side = progress < 0 ? "left" : "right";

      // 🎢 Gentler parabolic arc for smoother settling
      const arcDrop = Math.pow(distance, 1.55) * 70;

      // 🔄 3D coverflow — capped lower so center snaps less aggressively
      const rotateY = -Math.sign(progress) * Math.min(58, distance * 35);

      // 📐 Tiny fan tilt
      const rotateZ = progress * 4.5;

      // 🔍 Scale
      const scale = Math.max(0.68, 1 - distance * 0.11);

      // 🎯 Z-depth
      const translateZ = -Math.min(260, distance * 110);

      // 👻 Opacity
      const opacity = Math.max(0.35, 1 - distance * 0.18);

      // Apply instantly — NO CSS transition on transform
      card.style.transform = `
        translate3d(0px, ${arcDrop}px, ${translateZ}px)
        scale(${scale})
        rotateY(${rotateY}deg)
        rotateZ(${rotateZ}deg)
      `;
      card.style.transformOrigin = side === "left" ? "left center" : "right center";
      card.style.opacity = `${opacity}`;
      card.style.zIndex = `${Math.floor(20 - distance * 5)}`;
    });
  }, []);

  /* ═══════════════════════════════════════════
     🧈 SETTLE LOOP — keeps updating for a few
     frames after the slide ends to kill any snap
     ═══════════════════════════════════════════ */
  const startSettle = useCallback(() => {
    if (settleRafRef.current) cancelAnimationFrame(settleRafRef.current);
    settleCountRef.current = 0;

    const tick = () => {
      if (!swiper || swiper.destroyed) return;
      updateCardTransforms(swiper);
      settleCountRef.current += 1;
      if (settleCountRef.current < 25) {
        settleRafRef.current = requestAnimationFrame(tick);
      }
    };
    settleRafRef.current = requestAnimationFrame(tick);
  }, [swiper, updateCardTransforms]);

  useEffect(() => {
    return () => {
      if (settleRafRef.current) cancelAnimationFrame(settleRafRef.current);
    };
  }, []);

  // Keep arc correct on resize
  useEffect(() => {
    const onResize = () => swiper && updateCardTransforms(swiper);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [swiper, updateCardTransforms]);

  return (
    <main className="w-full bg-transparent overflow-x-hidden">
      {/* ═══════════════════════════════════════════
          🎠 3D ARC SLIDER SECTION
          ═══════════════════════════════════════════ */}
      <section className="relative flex min-h-[610px] w-full select-none flex-col items-center justify-center overflow-hidden bg-transparent px-3 py-14 text-amber-950 sm:min-h-[900px] sm:px-4 sm:py-20">
        {/* Background blobs */}
        <div className="absolute top-[-14%] right-[-16%] h-[420px] w-[420px] rounded-full bg-orange-200/12 blur-[170px] pointer-events-none" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-amber-200/30 rounded-full blur-[120px] pointer-events-none" />

        {/* Floating funk */}
        <Sparkle className="absolute top-[12%] left-[8%] text-amber-400 w-5 h-5 opacity-50" />
        <Sparkle className="absolute top-[20%] right-[8%] text-orange-300 w-5 h-5 opacity-20" />
        <Sparkle className="absolute bottom-[18%] left-[12%] text-amber-500 w-4 h-4 opacity-50" />
        <Blob className="w-28 h-28 top-[8%] left-[18%]" color="bg-yellow-300/25" />
        <Blob className="w-20 h-20 bottom-[12%] right-[22%]" color="bg-orange-300/25" />

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 150, damping: 15, delay: 0.1 }}
          className="relative z-10 mb-8 max-w-3xl pointer-events-none sm:mb-14"
        >
          <SectionHeading
            eyebrow="Interactive Styles"
            title="ToonBee Has a Perfect Style"
            description="For Any Creative Vision"
          />
        </motion.div>

        {/* 3D Arc Swiper */}
        <div
          className="relative w-full"
          style={{ perspective: "1500px", transformStyle: "preserve-3d" }}
        >
          <Swiper
            onSwiper={setSwiper}
            onProgress={updateCardTransforms}
            onSetTranslate={updateCardTransforms}
            onTouchEnd={(instance) => {
              requestAnimationFrame(() => updateCardTransforms(instance));
              startSettle();
            }}
            onTransitionEnd={(instance) => {
              updateCardTransforms(instance);
              startSettle();
            }}
            onSlideChange={(instance) => setCurrentIndex(instance.realIndex)}
            onInit={updateCardTransforms}
            loop
            centeredSlides
            slidesPerView="auto"
            spaceBetween={20}
            speed={850}
            grabCursor
            watchSlidesProgress
            className="h-[300px] w-full !overflow-visible sm:h-[460px] md:h-[540px]"
            style={{ perspective: "1500px", transformStyle: "preserve-3d" }}
          >
            {SLIDES.map((slide, index) => {
              const isCenter = index === currentIndex;

              return (
                <SwiperSlide
                  key={slide.id}
                  className="!h-auto !w-[82vw] sm:!w-[42vw] md:!w-[620px]"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <article
                    onClick={() => {
                      swiper?.slideToLoop(index, 850);
                      startSettle();
                    }}
                    className={`carousel-card relative w-full aspect-video rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden border cursor-pointer transform-gpu will-change-transform ${
                      isCenter
                        ? "border-amber-500/80 shadow-[0_30px_70px_var(--theme-literal-rgba-245-158-11-0p45)] ring-2 ring-amber-400/60"
                        : "border-amber-400/30 shadow-[0_20px_45px_var(--theme-literal-rgba-180-120-60-0p18)]"
                    }`}
                    style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
                  >
                    <img
                      src={slide.image}
                      alt={slide.alt}
                      className="w-full h-full object-cover pointer-events-none select-none"
                      draggable={false}
                    />

                    {/* Top badge */}
                    <div className="absolute top-3 sm:top-4 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full border border-amber-400/60 shadow-lg pointer-events-none">
                      <span className="text-[10px] sm:text-xs font-extrabold tracking-widest text-amber-700 uppercase">
                        {isCenter ? "⭐ " : ""}
                        {slide.badge || "ToonBee Style"}
                        {isCenter ? " ⭐" : ""}
                      </span>
                    </div>

                    {/* Bottom bar */}
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-amber-950/80 via-amber-900/40 to-transparent flex items-end justify-between pointer-events-none">
                      <div className="space-y-0.5 overflow-hidden">
                        <AnimatePresence mode="wait">
                          {isCenter && (
                            <motion.p
                              initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                              exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
                              transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                              className="text-xs sm:text-sm font-bold text-amber-100/95"
                            >
                              {slide.title}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      <motion.div
                        animate={isCenter ? { scale: [1, 1.08, 1] } : {}}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="bg-gradient-to-r from-amber-500 to-orange-500 text-white font-black text-[10px] sm:text-xs px-3 py-1.5 rounded-lg shadow-lg tracking-wider uppercase"
                      >
                        🐝 ToonBee
                      </motion.div>
                    </div>

                    {/* Inner shine */}
                    <div className="absolute inset-0 rounded-[1.5rem] sm:rounded-[2rem] border-2 border-white/20 pointer-events-none" />
                  </article>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>

        {/* Bouncy wrapper easing + no card transition conflicts */}
        <style>{`
          .swiper-wrapper {
            transition-timing-function: cubic-bezier(0.34, 1.56, 0.64, 1) !important;
          }
          .carousel-card {
            /* NO transition on transform — updated purely via JS frame-by-frame */
            transition: opacity 0.25s ease-out, box-shadow 0.3s ease-out;
          }
        `}</style>
      </section>

      {/* ═══════════════════════════════════════════
          🎯 "Turn Complicated into Simple"
          ═══════════════════════════════════════════ */}
   
    </main>
  );
}
