"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react";
import styles from "@/app/platforms/hrms-portal/hrms.module.css";
import { useProductReducedMotion } from "../useProductReducedMotion";

type Screen = {
  id: string;
  name: string;
  alt: string;
  description: string;
};

export function Screenshot({ screen, priority = false, zoomed = false }: {
  screen: Screen;
  priority?: boolean;
  zoomed?: boolean;
}) {
  const path = "/assets/hrms/" + screen.id;
  return (
    <picture className={styles.screen} key={screen.id} data-zoomed={zoomed}>
      <source media="(max-width: 639px) and (orientation: portrait)" srcSet={path + "-mobile.webp"} width={515} height={935} />
      <img src={path + ".webp"} alt={screen.alt} width={1800} height={1128}
        loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />
    </picture>
  );
}

export function ScreenTour({ screens, startIndex, autoplay = false, onClose }: {
  screens: Screen[];
  startIndex: number;
  autoplay?: boolean;
  onClose: () => void;
}) {
  const [step, setStep] = useState(startIndex);
  const [playing, setPlaying] = useState(autoplay);
  const [zoomed, setZoomed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const reducedMotion = useProductReducedMotion();
  const last = step === screens.length - 1;

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  useEffect(() => {
    if (reducedMotion) setPlaying(false);
  }, [reducedMotion]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (last) setPlaying(false);
      else setStep(step + 1);
    }, 6500);
    return () => window.clearTimeout(timer);
  }, [playing, step, last]);

  function move(delta: number) {
    setPlaying(false);
    setZoomed(false);
    setStep((value) => Math.max(0, Math.min(screens.length - 1, value + delta)));
  }

  const ZoomIcon = zoomed ? ZoomOut : ZoomIn;
  const zoomLabel = zoomed ? "Fit screen" : "Zoom in";
  const playbackLabel = playing ? "Pause demo" : last ? "Replay demo" : "Play demo";
  const PlaybackIcon = playing ? Pause : last ? RotateCcw : Play;

  return (
    <dialog ref={dialog} className={styles.tour} aria-label="HRMS Portal demo"
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}>
      <div className={styles.tourHeader}>
        <strong>{screens[step].name}</strong>
        <span>{step + 1} / {screens.length}</span>
        <button type="button" className={styles.iconButton} aria-label={zoomLabel} title={zoomLabel}
          onClick={() => { setPlaying(false); setZoomed(!zoomed); }}>
          <ZoomIcon size={19} />
        </button>
        <button type="button" className={styles.iconButton} aria-label="Close demo" title="Close demo" onClick={() => dialog.current?.close()}>
          <X size={20} />
        </button>
      </div>
      <Screenshot screen={screens[step]} priority zoomed={zoomed} />
      <div className={styles.tourFooter}>
        <p aria-live={playing ? "off" : "polite"}>{screens[step].description}</p>
        <div className={styles.controls}>
          <button type="button" aria-label="Previous screen" title="Previous screen" disabled={step === 0} onClick={() => move(-1)}>
            <ChevronLeft size={20} />
          </button>
          <button type="button" aria-label={playbackLabel} title={playbackLabel} onClick={() => {
            setZoomed(false);
            if (!playing && last) setStep(0);
            setPlaying(!playing);
          }}>
            <PlaybackIcon size={16} />
          </button>
          <button type="button" aria-label="Next screen" title="Next screen" disabled={last} onClick={() => move(1)}>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </dialog>
  );
}
