"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Expand,
  Film,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Fredoka } from "next/font/google";
import React, { useRef, useState } from "react";
import { FX_DEMO_VIDEO_URL } from "./fxData";

const headingFont = Fredoka({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const VIDEO_CHAPTERS = [
  {
    num: "01",
    title: "Executive Dashboard & RMP",
    desc: "Live hedge status %, USD summary filters, and hedging gap charts.",
  },
  {
    num: "02",
    title: "Core FX Registers & Settlements",
    desc: "Export, Import, Forward, Cancellation, PCFC, EEFC, and Daily Sheet.",
  },
  {
    num: "03",
    title: "Excel Bulk Ops & Approvals",
    desc: "Row-by-row upload validation and Maker-Checker field-level diffing.",
  },
];

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

export default function FxVideoSection() {
  const reduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const togglePlay = async () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      try {
        await v.play();
      } catch {
        // Ignore autoplay rejection
      }
    } else {
      v.pause();
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const restart = async () => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    try {
      await v.play();
    } catch {
      // Ignore
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current;
    if (!v || !duration) return;
    const pct = Number(e.target.value);
    v.currentTime = (pct / 100) * duration;
    setProgress(pct);
  };

  const toggleFullscreen = async () => {
    const el = wrapperRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      await el.requestFullscreen?.();
    } else {
      await document.exitFullscreen?.();
    }
  };

  return (
    <section
      id="demo-video"
      className="relative bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-700">
            <Film className="h-3.5 w-3.5" />
            <span>Product Walkthrough Video</span>
          </div>
          <h2
            className={`${headingFont.className} font-bold tracking-[-0.02em] text-slate-900`}
            style={{ fontSize: "clamp(1.6rem, 3vw, 2.45rem)" }}
          >
            See the Platform in{" "}
            <span className="text-[var(--theme-primary)]">Action</span>
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            A quick look at how treasury teams manage exposures, hedging,
            settlements, MTM valuations, and approvals without spreadsheets.
          </p>
        </motion.div>

        {/* Framed Video Player */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-10 max-w-4xl"
        >
          <div
            ref={wrapperRef}
            className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 shadow-[0_24px_70px_rgba(15,23,42,0.18)]"
          >
            {/* Top chrome bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-slate-900/90 px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-sky-300/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 text-[11px] font-semibold text-slate-300">
                  FX Management Platform — Demo Preview
                </span>
              </div>
              <span className="rounded-full border border-sky-400/30 bg-sky-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky-300">
                Video Ready
              </span>
            </div>

            {/* Video container */}
            <div className="relative aspect-video w-full bg-slate-950">
              <video
                ref={videoRef}
                src={FX_DEMO_VIDEO_URL}
                muted={isMuted}
                playsInline
                preload="metadata"
                onClick={togglePlay}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                onTimeUpdate={(e) => {
                  const v = e.currentTarget;
                  setCurrentTime(v.currentTime);
                  setProgress(v.duration ? (v.currentTime / v.duration) * 100 : 0);
                }}
                className="h-full w-full cursor-pointer object-cover"
              />

              {/* Center Play Overlay when paused */}
              {!isPlaying && (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label="Play demo video"
                  className="absolute inset-0 flex items-center justify-center bg-slate-950/35 transition-colors hover:bg-slate-950/25"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-secondary)] text-white shadow-[0_14px_40px_rgba(37,99,235,0.55)] transition-transform hover:scale-105 sm:h-20 sm:w-20">
                    <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" />
                  </span>
                </button>
              )}
            </div>

            {/* Controls bar */}
            <div className="flex flex-wrap items-center gap-3 border-t border-white/10 bg-slate-900/95 px-4 py-3 text-white">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause" : "Play"}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 transition-colors hover:bg-blue-600"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                )}
              </button>

              <button
                type="button"
                onClick={restart}
                aria-label="Restart video"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 transition-colors hover:bg-white/20"
              >
                <RotateCcw className="h-4 w-4" />
              </button>

              <span className="min-w-[74px] font-mono text-[11px] text-slate-300">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>

              <input
                type="range"
                min={0}
                max={100}
                step={0.1}
                value={progress}
                onChange={handleSeek}
                aria-label="Seek video"
                className="h-1.5 flex-1 cursor-pointer accent-sky-400"
              />

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute" : "Mute"}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 transition-colors hover:bg-white/20"
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label="Fullscreen"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 transition-colors hover:bg-white/20"
              >
                <Expand className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* 3 Chapter highlights below video */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {VIDEO_CHAPTERS.map((ch) => (
              <div
                key={ch.num}
                className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 transition-colors hover:border-blue-300 hover:bg-blue-50/40"
              >
                <span className="font-mono text-[11px] font-bold text-blue-600">
                  {ch.num}
                </span>
                <h3 className="mt-1 text-sm font-bold text-slate-900">
                  {ch.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {ch.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
