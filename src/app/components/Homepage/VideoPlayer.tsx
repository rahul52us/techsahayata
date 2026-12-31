"use client";

import { motion } from "framer-motion";
import {
  Expand,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

interface VideoPlayerProps {
  videoUrl: string;
  poster?: string;
}

export default function VideoPlayer({
  videoUrl,
  poster,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      await video.play();
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const restartVideo = () => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    video.play();
  };
const handleProgressChange = (
  event: React.ChangeEvent<HTMLInputElement>
) => {
  const video = videoRef.current;

  if (!video || !duration) return;

  const value = Number(event.target.value);

  video.currentTime = (value / 100) * duration;
  setProgress(value);
};

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;

    if (!document.fullscreenElement) {
      await containerRef.current.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  };

  const formatTime = (time: number) => {
    if (!Number.isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

useEffect(() => {
  const video = videoRef.current;
  const section = sectionRef.current;

  if (!video || !section) return;

  let animationFrameId: number;

  const updateProgressSmoothly = () => {
    const current = video.currentTime;
    const total = video.duration || 0;

    setCurrentTime(current);
    setDuration(total);

    if (total > 0) {
      setProgress((current / total) * 100);
    }

    if (!video.paused && !video.ended) {
      animationFrameId = requestAnimationFrame(updateProgressSmoothly);
    }
  };

  const handlePlay = () => {
    setIsPlaying(true);

    cancelAnimationFrame(animationFrameId);
    animationFrameId = requestAnimationFrame(updateProgressSmoothly);
  };

  const handlePause = () => {
    setIsPlaying(false);
    cancelAnimationFrame(animationFrameId);

    // Make sure progress is accurate at the exact pause point
    updateProgressSmoothly();
  };

  const handleMetadata = () => {
    setDuration(video.duration || 0);
    updateProgressSmoothly();
  };

  video.addEventListener("play", handlePlay);
  video.addEventListener("pause", handlePause);
  video.addEventListener("loadedmetadata", handleMetadata);

  // ============================
  // AUTOPLAY WHEN IN VIEW
  // ============================

  const observer = new IntersectionObserver(
    async ([entry]) => {
      if (entry.isIntersecting) {
        try {
          await video.play();
        } catch (error) {
          console.warn("Autoplay was blocked:", error);
        }
      } else {
        video.pause();
      }
    },
    {
      threshold: 0.4,
    }
  );

  observer.observe(section);

  return () => {
    observer.disconnect();

    cancelAnimationFrame(animationFrameId);

    video.removeEventListener("play", handlePlay);
    video.removeEventListener("pause", handlePause);
    video.removeEventListener("loadedmetadata", handleMetadata);
  };
}, []);

  return (
    <motion.section
      initial={{ opacity: 0, y: 35 }}
      animate={{ opacity: 1, y: 0 }}
      ref={sectionRef}
      transition={{ duration: 0.8, delay: 0.35 }}
      className="relative mx-auto w-full max-w-6xl px-0 sm:px-6"
    >
      {/* ==================================================== */}
      {/* VIDEO FRAME                                          */}
      {/* ==================================================== */}

      <div className="relative">

        {/* Cartoon shadow behind player */}
        <div
          className="
            absolute
            left-3
            top-4
            h-full
            w-full
            rounded-[20px]
            bg-black/40
            sm:left-4
            sm:top-5
            sm:rounded-[32px]
          "
        />

        {/* Orange funky shape */}
        <motion.div
          animate={{
            rotate: [-5, -2, -5],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            -left-5
            -top-5
            hidden
            h-20
            w-20
            rounded-[25px]
            bg-orange-400
            opacity-80
            md:block
          "
        />

        {/* Yellow funky blob */}
        <motion.div
          animate={{
            rotate: [7, 12, 7],
            scale: [1, 1.06, 1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            -right-6
            -top-6
            hidden
            h-24
            w-24
            rounded-full
            border-[3px]
            border-dashed
            border-amber-300/70
            md:block
          "
        />

        {/* Main player */}
        <div
          ref={containerRef}
          className="
            group
            relative
            z-10
            aspect-video
            w-full
            overflow-hidden
            rounded-[18px]
            border-2
            border-white
            bg-black
            shadow-[0_25px_70px_var(--theme-literal-rgba-0-0-0-0p45)]
            sm:rounded-[28px]
          "
        >
          {/* VIDEO */}
          <video
  ref={videoRef}
  src={videoUrl}
  poster={poster}
  muted={isMuted}
  loop
  playsInline
  preload="metadata"
  onClick={togglePlay}
  className="
    absolute
    inset-0
    h-full
    w-full
    cursor-pointer
    object-cover
  "
/>

          {/* Very subtle contrast overlay */}
          <div
            className="
              pointer-events-none
              absolute
              inset-0
              bg-gradient-to-t
              from-black/55
              via-transparent
              to-black/10
            "
          />

          {/* ================================================= */}
          {/* BIG PLAY BUTTON                                   */}
          {/* ================================================= */}

          {!isPlaying && (
            <motion.button
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{
                scale: 1.1,
                rotate: -4,
              }}
              whileTap={{ scale: 0.92 }}
              onClick={togglePlay}
              className="
                absolute
                left-1/2
                top-1/2
                z-20
                flex
                h-14
                w-14
                -translate-x-1/2
                -translate-y-1/2
                items-center
                justify-center
                rounded-[18px]
                border-2
                border-white
                bg-orange-400
                text-black
                shadow-[6px_7px_0px_var(--theme-literal-rgba-0-0-0-0p8)]
                sm:h-24
                sm:w-24
                sm:rounded-[24px]
              "
            >
              <Play
                className="ml-1 h-7 w-7 fill-current sm:h-11 sm:w-11"
                strokeWidth={2.5}
              />
            </motion.button>
          )}

          {/* ================================================= */}
          {/* CUSTOM CONTROLS                                   */}
          {/* ================================================= */}

          <div
            className="
              absolute
              bottom-0
              left-0
              right-0
              z-30
              px-2
              pb-2
              sm:px-5
              sm:pb-5
            "
          >
            <div
              className="
                rounded-[18px]
                border
                border-white/15
                bg-black/70
                p-2
                shadow-xl
                backdrop-blur-xl
                sm:p-3
              "
            >
              {/* Progress */}
              <input
                type="range"
                min={0}
                max={100}
               step="any"
                value={progress}
                onChange={handleProgressChange}
                className="
                  video-progress
                  mb-2
                  h-1.5
                  w-full
                  cursor-pointer
                  appearance-none
                  rounded-full
                  bg-white/20
                  accent-orange-400
                "
              />

              <div className="flex items-center gap-2 sm:gap-3">
                {/* Play */}
                <motion.button
                  whileHover={{ scale: 1.1, rotate: -4 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={togglePlay}
                  className="
                    flex
                    h-10
                    w-10
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    bg-orange-400
                    text-black
                    transition-colors
                    hover:bg-amber-300
                    sm:h-10
                    sm:w-10
                  "
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4 fill-current sm:h-5 sm:w-5" />
                  ) : (
                    <Play className="ml-0.5 h-4 w-4 fill-current sm:h-5 sm:w-5" />
                  )}
                </motion.button>

                {/* Restart */}
                <button
                  onClick={restartVideo}
                  className="
                    hidden
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-xl
                    text-white/70
                    transition
                    hover:bg-white/10
                    hover:text-white
                    sm:flex
                  "
                  aria-label="Restart video"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>

                {/* Mute */}
                <button
                  onClick={toggleMute}
                  className="
                    flex
                    h-10
                    w-10
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    text-white/80
                    transition
                    hover:bg-white/10
                    hover:text-white
                  "
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                >
                  {isMuted ? (
                    <VolumeX className="h-5 w-5" />
                  ) : (
                    <Volume2 className="h-5 w-5" />
                  )}
                </button>

                {/* Time */}
                <span
                  className="
                    min-w-max
                    text-xs
                    font-semibold
                    text-white/70
                    sm:text-sm
                  "
                >
                  {formatTime(currentTime)}
                  <span className="mx-1 text-white/30">/</span>
                  {formatTime(duration)}
                </span>

                <div className="flex-1" />

                {/* Fullscreen */}
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 3 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={toggleFullscreen}
                  className="
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    text-white/80
                    transition
                    hover:bg-white/10
                    hover:text-white
                  "
                  aria-label="Fullscreen"
                >
                  <Expand className="h-5 w-5" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ==================================================== */}
      {/* FUNKY TECHSAHAYATA LABEL                             */}
      {/* ==================================================== */}

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="
          relative
          z-20
          mt-8
          flex
          flex-col
          items-center
          justify-center
          sm:mt-10
        "
      >
        {/* ================= LEFT ARROW ================= */}

        <motion.svg
          animate={{
            x: [0, 5, 0],
            rotate: [-5, -1, -5],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          viewBox="0 0 150 100"
          fill="none"
          className="
            absolute
            -left-4
            -top-[72px]
            hidden
            h-24
            w-36
            -rotate-[18deg]
            md:block
            lg:left-[14%]
          "
        >
          <path
            d="M15 83C30 42 70 23 126 24"
            stroke="var(--theme-warning)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="9 8"
          />

          <path
            d="M109 10L131 23L113 41"
            stroke="var(--theme-warning)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>

        {/* ================= RIGHT ARROW ================= */}

        <motion.svg
          animate={{
            x: [0, -5, 0],
            rotate: [5, 1, 5],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.4,
          }}
          viewBox="0 0 150 100"
          fill="none"
          className="
            absolute
            -right-4
            -top-[72px]
            hidden
            h-24
            w-36
            rotate-[18deg]
            md:block
            lg:right-[14%]
          "
        >
          <path
            d="M135 83C120 42 80 23 24 24"
            stroke="var(--theme-literal-fb923c)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="9 8"
          />

          <path
            d="M41 10L19 23L37 41"
            stroke="var(--theme-literal-fb923c)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>

        {/* ================= STICKER ================= */}

        <motion.div
          whileHover={{
            scale: 1.04,
            rotate: -1,
          }}
          className="
            relative
            inline-flex
            max-w-xl
            items-center
            gap-3
            rounded-[22px]
            border-2
            border-black
            bg-amber-300
            px-5
            py-3
            text-center
            text-black
            shadow-[5px_6px_0px_var(--theme-literal-rgba-0-0-0-0p85)]
            sm:px-7
            sm:py-3.5
          "
        >
          {/* small decorative code mark */}
          <span
            className="
              hidden
              font-mono
              text-lg
              font-black
              text-orange-700
              sm:block
            "
          >
            {"</>"}
          </span>

       <span
  className="
    text-base
    font-extrabold
    leading-[1.15]
    sm:text-lg
    md:text-xl
  "
>
  Made with{" "}

  <span className="relative inline-block whitespace-nowrap text-orange-700">
    big ideas

    <span
      className="
        absolute
        bottom-[1px]
        left-0
        h-[2px]
        w-full
        -rotate-1
        rounded-full
        bg-orange-600/80
      "
    />
  </span>

  {" "}& lots of code by{" "}

  <span className="inline-block whitespace-nowrap font-black text-black">
    TechSahayata
  </span>
</span>

          <span
            className="
              hidden
              font-mono
              text-lg
              font-black
              text-orange-700
              sm:block
            "
          >
            {"{ }"}
          </span>
        </motion.div>

        {/* tiny handwritten-style text */}
        <motion.span
          animate={{
            rotate: [-2, 1, -2],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            mt-4
            text-sm
            font-bold
            text-amber-100/70
            sm:text-base
          "
        >
          ↑ yep, we built this cool thing ↑
        </motion.span>
      </motion.div>
    </motion.section>
  );
}
