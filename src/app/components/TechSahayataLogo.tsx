import React from "react";

interface TechSahayataLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}

export default function TechSahayataLogo({
  variant = "dark",
  size = "md",
}: TechSahayataLogoProps) {
  const isDark = variant === "dark";

  const dims =
    size === "sm"
      ? { ring: "h-9 w-9", icon: "h-7 w-7", title: "text-base", tag: "text-[9px]" }
      : size === "lg"
        ? { ring: "h-12 w-12", icon: "h-9 w-9", title: "text-xl sm:text-2xl", tag: "text-[11px]" }
        : { ring: "h-11 w-11", icon: "h-8 w-8", title: "text-lg sm:text-xl", tag: "text-[10px]" };

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* Crisp Gradient Ring + Swoosh Emblem */}
      <span
        className={`relative flex shrink-0 items-center justify-center rounded-full p-[1.5px] ${dims.ring}`}
        style={{
          background: isDark
            ? "linear-gradient(135deg, rgba(148,163,184,0.75) 0%, rgba(56,189,248,0.85) 55%, rgba(34,211,238,0.45) 100%)"
            : "linear-gradient(135deg, rgba(148,163,184,0.85) 0%, rgba(21,101,140,0.85) 60%, rgba(16,185,129,0.5) 100%)",
        }}
      >
        <span
          className={`flex h-full w-full items-center justify-center rounded-full ${
            isDark ? "bg-[#060813]" : "bg-white"
          }`}
        >
          <img
            src="/assets/techsahayata-mark.png"
            alt=""
            aria-hidden="true"
            className={`${dims.icon} object-contain`}
          />
        </span>
      </span>

      {/* Razor-Sharp Vector Typography */}
      <span className="flex flex-col leading-none">
        <span
          className={`font-[family-name:var(--font-heading)] font-extrabold tracking-[0.05em] ${dims.title} ${
            isDark ? "text-white" : "text-[#15658c]"
          }`}
        >
          TECHSAHAYATA
        </span>
        <span
          className={`mt-0.5 font-semibold tracking-[0.02em] ${dims.tag} ${
            isDark ? "text-cyan-300/90" : "text-[#2c7da0]"
          }`}
        >
          &ldquo;Your Partner in Technology&rdquo;
        </span>
      </span>
    </span>
  );
}
