import { Sparkles } from "lucide-react";
import { Fredoka } from "next/font/google";

// OPTION 7 — Fredoka
// Cleaner and softer
const funkyFont = Fredoka({
  weight: "700",
  subsets: ["latin"],
});


interface SectionHeadingProps {
  title: string;
  highlight?: string;

  eyebrow?: string;
  description?: string;

  theme?: "light" | "dark";

  size?: "section" | "subsection" | "compact";

  align?: "left" | "center";

  className?: string;
}

export default function SectionHeading({
  title,
  highlight,
  eyebrow,
  description,
  theme = "light",
  size = "section",
  align = "center",
  className = "",
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const isCenter = align === "center";

  return (
    <div
      className={`
        relative
        z-10
        w-full

        ${isCenter ? "mx-auto text-center" : "text-left"}

        ${
          size === "section"
            ? "max-w-6xl"
            : "max-w-4xl"
        }

        ${className}
      `}
    >
      {/* ======================================================
          EYEBROW
      ====================================================== */}

      {eyebrow && (
        <div
          className={`
            mb-5
            flex
            items-center
            gap-2.5

            ${
              isCenter
                ? "justify-center"
                : "justify-start"
            }
          `}
        >
          {/* LEFT LINE */}
          <div
            className="
              h-px
              w-7
              bg-gradient-to-r
              from-transparent
              via-amber-400
              to-amber-500

              sm:w-12
            "
          />

          {/* BADGE */}
          <div
            className={`
              flex
              items-center
              gap-2
              rounded-full
              border
              px-4
              py-2
              backdrop-blur-md

              ${
                isDark
                  ? `
                    border-amber-400/20
                    bg-amber-400/[0.07]
                    text-amber-300
                  `
                  : `
                    border-amber-500/20
                    bg-amber-500/[0.07]
                    text-amber-700
                  `
              }
            `}
          >
            <Sparkles className="h-3.5 w-3.5" />

            <span
              className="
                text-[9px]
                font-black
                uppercase
                tracking-[0.22em]

                sm:text-[10px]
                md:text-[11px]
              "
            >
              {eyebrow}
            </span>
          </div>

          {/* RIGHT LINE */}
          <div
            className="
              h-px
              w-7
              bg-gradient-to-l
              from-transparent
              via-orange-400
              to-amber-500

              sm:w-12
            "
          />
        </div>
      )}

      {/* ======================================================
          HEADING
      ====================================================== */}

      <div className="relative inline-block">
        {/* BACKGROUND GLOW */}
        <div
          className="
            pointer-events-none
            absolute
            bottom-0
            left-1/2
            h-16
            w-[70%]
            -translate-x-1/2
            rounded-full
            bg-amber-400/10
            blur-3xl
          "
        />

        <h2
          style={{
            /*
             * Using clamp instead of Tailwind breakpoints
             * so the size difference is obvious and responsive.
             */
            fontSize:
              size === "section"
                ? "clamp(2.25rem, 7vw, 3.5rem)"
                : size === "compact"
                  ? "clamp(1.4rem, 4.2vw, 2.75rem)"
                  : "clamp(1.9rem, 5vw, 4rem)",
            textShadow: isDark
              ? "0 6px 22px var(--theme-literal-rgba-0-0-0-0p35)"
              : "0 4px 16px var(--theme-literal-rgba-217-119-6-0p12)",
          }}
          className={`
            relative
            font-black
            ${
              size === "compact"
                ? "leading-[1.12] sm:leading-[0.98]"
                : "leading-[1.02] sm:leading-[0.94]"
            }
             tracking-[-0.025em]
            ${funkyFont.className}

            ${
              isDark
                ? "text-white"
                : "text-[var(--theme-literal-17120d)]"
            }
          `}
        >
          {/* NORMAL HEADING */}
          <span>{title}</span>

          {highlight && (
            <>
              {" "}

              {/* ==================================================
                  FUNKY GRADIENT WORD
              ================================================== */}

              <span
                className={`
                  relative
                  inline-block

                  bg-gradient-to-r
                  from-[var(--theme-warning)]
                  via-[var(--theme-primary)]
                  to-[var(--theme-secondary-hover)]

                  bg-clip-text
                  text-transparent

                  tracking-[-0.025em]

                  ${funkyFont.className}
                `}
              >
                {highlight}

                {/* STATIC STAR */}
                <span
                  className="
                    absolute
                    -right-5
                    -top-3
                    hidden
                    rotate-12
                    text-[0.25em]
                    text-amber-400

                    sm:block
                  "
                >
                  ✦
                </span>
              </span>
            </>
          )}
        </h2>

        {/* ======================================================
            DECORATIVE UNDERLINE
        ====================================================== */}

        <div
          className={`
            mt-5
            flex
            items-center
            gap-2.5

            ${
              isCenter
                ? "justify-center"
                : "justify-start"
            }
          `}
        >
          <div
            className="
              h-[3px]
              w-28
              rounded-full

              bg-gradient-to-r
              from-yellow-300
              via-amber-500
              to-orange-500

              shadow-[0_0_18px_var(--theme-literal-rgba-245-158-11-0p25)]

              sm:w-36
            "
          />

          <span
            className="
              h-1.5
              w-1.5
              rounded-full
              bg-amber-400
            "
          />

          <span
            className="
              h-1
              w-1
              rounded-full
              bg-orange-400
            "
          />
        </div>
      </div>

      {/* ======================================================
          DESCRIPTION
      ====================================================== */}

      {description && (
        <p
          className={`
            mt-6
            font-medium
            leading-relaxed

            ${
              size === "section"
                ? `
                  text-base
                  sm:text-lg
                  md:text-xl
                `
                : `
                  text-sm
                  sm:text-base
                  md:text-lg
                `
            }

            ${
              isCenter
                ? "mx-auto max-w-2xl"
                : "max-w-xl"
            }

            ${
              isDark
                ? "text-white/50"
                : "text-slate-500"
            }
          `}
        >
          {description}
        </p>
      )}
    </div>
  );
}
