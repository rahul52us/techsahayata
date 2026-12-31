"use client";

import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Code2,
  Columns2,
  Copy,
  Cpu,
  ExternalLink,
  Globe,
  LayoutGrid,
  Maximize2,
  MessageCircle,
  Play,
  Search,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import Link from "next/link";
import React, { useEffect, useMemo, useRef, useState } from "react";

type WebsiteCategory =
  | "SaaS & Enterprise"
  | "Health & EdTech"
  | "Travel & Events"
  | "Business & Real Estate";

interface WebsiteProject {
  title: string;
  description: string;
  video?: string;
  image?: string;
  link: string;
  tag: string;
  category: WebsiteCategory;
}

const CATEGORIES: ("All" | WebsiteCategory)[] = [
  "All",
  "SaaS & Enterprise",
  "Health & EdTech",
  "Travel & Events",
  "Business & Real Estate",
];

const PROJECTS: WebsiteProject[] = [
  {
    title: "MetaMind Health",
    description:
      "Empowering mental wellness with cutting-edge AI tools and therapy solutions for holistic health.",
    video:
      "https://res.cloudinary.com/dtlrp3fzu/video/upload/v1762963670/metamind_ugzwpe.mp4",
    link: "https://www.metamindhealth.com/",
    tag: "AI & Healthcare",
    category: "Health & EdTech",
  },
  {
    title: "Travel Explorer",
    description:
      "Discover and book travel experiences across destinations with seamless search and booking features.",
    video:
      "https://res.cloudinary.com/dtlrp3fzu/video/upload/v1762964003/travel_aez7h2.mp4",
    link: "https://travel-six-tan-34.vercel.app/",
    tag: "Travel Tech",
    category: "Travel & Events",
  },
  {
    title: "Basify",
    description:
      "A complete business management platform for small enterprises to grow and simplify operations.",
    video:
      "https://res.cloudinary.com/dtlrp3fzu/video/upload/v1762963964/basify_myikat.mp4",
    link: "https://basify.vercel.app/",
    tag: "SaaS Platform",
    category: "SaaS & Enterprise",
  },
  {
    title: "Business Sahayata",
    description:
      "Providing digital transformation, engineering, and workflow systems to help teams scale cleanly.",
    video:
      "https://res.cloudinary.com/dtlrp3fzu/video/upload/v1762963829/business_up1a9i.mp4",
    link: "https://businesssahayata.com/",
    tag: "Enterprise",
    category: "SaaS & Enterprise",
  },
  {
    title: "DentalCare",
    description:
      "Modern website for dental clinics with appointment booking, treatments display, and patient management.",
    image:
      "https://res.cloudinary.com/dtlrp3fzu/image/upload/v1763789011/Dentalcare_o3dgep.png",
    link: "https://dental-frontend-sandy.vercel.app/login",
    tag: "HealthTech",
    category: "Health & EdTech",
  },
  {
    title: "FX NTop",
    description:
      "A financial analytics dashboard for tracking forex signals, market trends, and trading insights.",
    image:
      "https://res.cloudinary.com/dtlrp3fzu/image/upload/v1763789011/fxntop_dtogqj.png",
    link: "https://fx.ntop.in/login",
    tag: "Fintech",
    category: "SaaS & Enterprise",
  },
  {
    title: "Travel CRM",
    description:
      "A smart CRM built for travel agencies to manage leads, bookings, follow-ups, and customer pipelines.",
    image:
      "https://res.cloudinary.com/dtlrp3fzu/image/upload/v1763789011/travellcrm_er3zfz.png",
    link: "https://travel-crm-iota.vercel.app/login",
    tag: "CRM Suite",
    category: "Travel & Events",
  },
  {
    title: "HRMS Portal",
    description:
      "A Human Resource Management System with attendance, leave, payroll, and employee management features.",
    image:
      "https://res.cloudinary.com/dtlrp3fzu/image/upload/v1763789011/HRMS_xnjhxy.png",
    link: "https://hrms-portals.vercel.app/login",
    tag: "Enterprise HR",
    category: "SaaS & Enterprise",
  },
  {
    title: "School Management System",
    description:
      "A comprehensive platform for schools to manage students, teachers, classes, and academic records.",
    video:
      "https://res.cloudinary.com/dtlrp3fzu/video/upload/v1763997053/Recording_2025-11-24_203439_h3cl2d.mp4",
    link: "https://school-managent.vercel.app/",
    tag: "EdTech",
    category: "Health & EdTech",
  },
  {
    title: "Kleen Driving School",
    description:
      "Driving school platform offering professional training for safe, confident driving and traffic law mastery.",
    video:
      "https://res.cloudinary.com/dtlrp3fzu/video/upload/v1767023023/Recording_2025-12-29_210800_fr4afk.mp4",
    link: "https://kleen-drive.vercel.app/",
    tag: "Service Web",
    category: "Business & Real Estate",
  },
  {
    title: "VD Properties",
    description:
      "Simplifying real estate with reliable property discovery, curated listings, and guidance you can trust.",
    video:
      "https://res.cloudinary.com/dtlrp3fzu/video/upload/v1767518417/Recording_2026-01-04_143240_jjw0bz.mp4",
    link: "https://www.vdproperties.com.au/",
    tag: "Real Estate",
    category: "Business & Real Estate",
  },
  {
    title: "Meetzy",
    description:
      "Virtual event platform for hosting interactive webinars, conferences, and workshops with ease.",
    image:
      "https://res.cloudinary.com/dtlrp3fzu/image/upload/v1769394128/Screenshot_2026-01-26_075144_knlfww.png",
    link: "https://events-xi-eosin.vercel.app",
    tag: "Live Events",
    category: "Travel & Events",
  },
  {
    title: "Digiwinii",
    description:
      "Digital marketing and business solutions showcase built with crisp responsive layouts.",
    video:
      "https://res.cloudinary.com/dtlrp3fzu/video/upload/v1769394361/Recording_2026-01-26_075520_nuriqg.mp4",
    link: "https://digiwinii.vercel.app/",
    tag: "Web Build",
    category: "Business & Real Estate",
  },
];

const CARD_PALETTES = [
  {
    border: "border-indigo-200/70",
    surface:
      "bg-gradient-to-br from-indigo-50/85 via-white/95 to-white",
    glow: "bg-indigo-400/20",
    hover:
      "hover:border-indigo-300/90 hover:shadow-[0_24px_60px_-18px_rgba(99,102,241,0.24)]",
    tag: "text-indigo-600",
    pill: "border-indigo-200/80 bg-indigo-50/80 text-indigo-700",
    gradient: "from-indigo-600 via-blue-600 to-violet-600",
  },
  {
    border: "border-cyan-200/70",
    surface:
      "bg-gradient-to-br from-cyan-50/85 via-white/95 to-white",
    glow: "bg-cyan-400/20",
    hover:
      "hover:border-cyan-300/90 hover:shadow-[0_24px_60px_-18px_rgba(6,182,212,0.24)]",
    tag: "text-cyan-600",
    pill: "border-cyan-200/80 bg-cyan-50/80 text-cyan-700",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    border: "border-emerald-200/70",
    surface:
      "bg-gradient-to-br from-emerald-50/85 via-white/95 to-white",
    glow: "bg-emerald-400/20",
    hover:
      "hover:border-emerald-300/90 hover:shadow-[0_24px_60px_-18px_rgba(16,185,129,0.24)]",
    tag: "text-emerald-600",
    pill: "border-emerald-200/80 bg-emerald-50/80 text-emerald-700",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    border: "border-rose-200/70",
    surface:
      "bg-gradient-to-br from-rose-50/85 via-white/95 to-white",
    glow: "bg-rose-400/20",
    hover:
      "hover:border-rose-300/90 hover:shadow-[0_24px_60px_-18px_rgba(244,63,94,0.22)]",
    tag: "text-rose-600",
    pill: "border-rose-200/80 bg-rose-50/80 text-rose-700",
    gradient: "from-rose-500 to-orange-500",
  },
  {
    border: "border-violet-200/70",
    surface:
      "bg-gradient-to-br from-violet-50/85 via-white/95 to-white",
    glow: "bg-violet-400/20",
    hover:
      "hover:border-violet-300/90 hover:shadow-[0_24px_60px_-18px_rgba(139,92,246,0.24)]",
    tag: "text-violet-600",
    pill: "border-violet-200/80 bg-violet-50/80 text-violet-700",
    gradient: "from-violet-600 to-fuchsia-500",
  },
  {
    border: "border-amber-200/70",
    surface:
      "bg-gradient-to-br from-amber-50/85 via-white/95 to-white",
    glow: "bg-amber-400/20",
    hover:
      "hover:border-amber-300/90 hover:shadow-[0_24px_60px_-18px_rgba(245,158,11,0.22)]",
    tag: "text-amber-600",
    pill: "border-amber-200/80 bg-amber-50/80 text-amber-700",
    gradient: "from-amber-500 to-orange-500",
  },
];

const TECH_STACK = [
  {
    name: "React & Next.js",
    icon: Code2,
    desc: "Fast, SEO-ready web apps",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    name: "Node.js & APIs",
    icon: Terminal,
    desc: "Scalable backend systems",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    name: "Cloud Architecture",
    icon: Globe,
    desc: "High availability & speed",
    gradient: "from-indigo-600 to-violet-600",
  },
  {
    name: "UI/UX & Motion",
    icon: Cpu,
    desc: "Smooth interactive craft",
    gradient: "from-fuchsia-500 to-indigo-600",
  },
];

function WebsiteCard({
  project,
  index,
  reduceMotion,
  onPreview,
  featured = false,
}: {
  project: WebsiteProject;
  index: number;
  reduceMotion: boolean;
  onPreview: (project: WebsiteProject) => void;
  featured?: boolean;
}) {
  const palette = CARD_PALETTES[index % CARD_PALETTES.length];
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);
  const rx = useSpring(0, { stiffness: 180, damping: 22 });
  const ry = useSpring(0, { stiffness: 180, damping: 22 });
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mx}px ${my}px, rgba(99, 102, 241, 0.1), transparent 70%)`;

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mx.set(x);
    my.set(y);
    ry.set((x / rect.width - 0.5) * 5);
    rx.set(-(y / rect.height - 0.5) * 5);
  };

  const onPointerLeave = () => {
    mx.set(-300);
    my.set(-300);
    rx.set(0);
    ry.set(0);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  const onPointerEnter = () => {
    if (videoRef.current && !reduceMotion) {
      videoRef.current.play().catch(() => {});
    }
  };

  const hostname = (() => {
    try {
      return new URL(project.link).hostname.replace(/^www\./, "");
    } catch {
      return "live-preview";
    }
  })();

  return (
    <motion.div
      layout
      initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      exit={reduceMotion ? undefined : { opacity: 0, scale: 0.92 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 24,
        delay: (index % 3) * 0.05,
      }}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      style={{
        rotateX: reduceMotion ? 0 : rx,
        rotateY: reduceMotion ? 0 : ry,
        transformPerspective: 1000,
      }}
      className={`h-full ${featured ? "md:col-span-2 lg:col-span-2" : ""}`}
    >
      <div
        onPointerMove={onPointerMove}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        className={`group relative flex h-full flex-col overflow-hidden rounded-[26px] border p-3.5 shadow-2xs ring-1 ring-inset ring-white/95 backdrop-blur-md transition-all duration-300 ${
          featured ? "lg:grid lg:grid-cols-12 lg:items-center lg:gap-6 lg:p-5" : ""
        } ${palette.border} ${palette.surface} ${palette.hover}`}
      >
        {/* Top Gradient Accent */}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r opacity-90 ${palette.gradient}`}
        />

        {/* Soft Ambient Corner Glow */}
        <div
          aria-hidden
          className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-50 blur-3xl transition-opacity duration-300 group-hover:opacity-95 ${palette.glow}`}
        />

        {/* Cursor Spotlight */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlight }}
        />

        {/* Clean Edge-to-Edge Media Viewport (Hover to Play + Click to Expand) */}
        <div
          onClick={() => onPreview(project)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onPreview(project);
            }
          }}
          aria-label={`Preview ${project.title}`}
          className="relative z-10 aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[18px] bg-slate-100 ring-1 ring-slate-900/5"
        >
          {project.video ? (
            <video
              ref={videoRef}
              src={`${project.video}#t=0.5`}
              preload={index === 0 ? "auto" : "metadata"}
              autoPlay={index === 0}
              loop
              muted
              playsInline
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : project.image ? (
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : null}

          {/* Subtle Hover Action Overlay */}
          <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-slate-950/45 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-slate-900 shadow-sm backdrop-blur-md">
              {project.video ? (
                <>
                  <Play className="h-2.5 w-2.5 fill-indigo-600 text-indigo-600" />
                  Live Reel
                </>
              ) : (
                "Expand UI"
              )}
            </span>
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-slate-900 shadow-sm backdrop-blur-md">
              <Maximize2 className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>

        {/* Clean Editorial Content */}
        <div className="relative z-10 flex flex-1 flex-col justify-between px-1.5 pb-1 pt-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span
                className={`font-[family-name:var(--font-mono)] text-[10.5px] font-bold uppercase tracking-wider ${palette.tag}`}
              >
                {project.tag}
              </span>
              <span
                className={`shrink-0 rounded-full border px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold ${palette.pill}`}
              >
                {project.category}
              </span>
            </div>

            <h3 className="mt-2 font-[family-name:var(--font-heading)] text-lg font-bold tracking-tight text-slate-950">
              {project.title}
            </h3>
            <p className="mt-1 line-clamp-2 text-[13.5px] leading-relaxed text-slate-600">
              {project.description}
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3">
            <span className="truncate font-[family-name:var(--font-mono)] text-[11px] font-medium text-slate-400">
              {hostname}
            </span>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 ${palette.gradient}`}
            >
              <span>Visit Site</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function WebsitesPortfolioPage() {
  const reduceMotion = useReducedMotion() ?? false;
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | WebsiteCategory
  >("All");
  const [mediaFilter, setMediaFilter] = useState<"all" | "video" | "image">(
    "all"
  );
  const [gridCols, setGridCols] = useState<3 | 2>(3);
  const [viewMode, setViewMode] = useState<"spotlight" | "grid">("grid");
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [spotlightPaused, setSpotlightPaused] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [modalProject, setModalProject] = useState<WebsiteProject | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleCopyLink = (url: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {});
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    }
  };

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      if (!matchesCategory) return false;
      if (mediaFilter === "video" && !project.video) return false;
      if (mediaFilter === "image" && !project.image) return false;
      if (!query) return true;
      return (
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.tag.toLowerCase().includes(query) ||
        project.category.toLowerCase().includes(query)
      );
    });
  }, [selectedCategory, mediaFilter, searchQuery]);

  const modalIndex = modalProject
    ? filteredProjects.findIndex((p) => p.title === modalProject.title)
    : -1;

  useEffect(() => {
    if (!modalProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalProject(null);
      } else if (e.key === "ArrowRight" && filteredProjects.length > 1) {
        const nextIdx = (modalIndex + 1) % filteredProjects.length;
        setModalProject(filteredProjects[nextIdx]);
      } else if (e.key === "ArrowLeft" && filteredProjects.length > 1) {
        const prevIdx =
          (modalIndex - 1 + filteredProjects.length) % filteredProjects.length;
        setModalProject(filteredProjects[prevIdx]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalProject, modalIndex, filteredProjects]);

  const activeSpotlight =
    filteredProjects[spotlightIdx % Math.max(filteredProjects.length, 1)] ??
    PROJECTS[0];

  useEffect(() => {
    setSpotlightIdx(0);
  }, [selectedCategory, mediaFilter, searchQuery]);

  useEffect(() => {
    if (
      reduceMotion ||
      viewMode !== "spotlight" ||
      spotlightPaused ||
      filteredProjects.length <= 1
    )
      return;
    const timer = setInterval(() => {
      setSpotlightIdx((prev) => (prev + 1) % filteredProjects.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [reduceMotion, viewMode, spotlightPaused, filteredProjects.length]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: PROJECTS.length };
    for (const p of PROJECTS) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, []);

  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-gradient-to-b from-white via-white to-indigo-50/35 text-slate-950">
      {/* Continuous 48px Architectural Grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:48px_48px] opacity-35"
      />
      {/* Breathing Ambient Mesh Aura */}
      <motion.div
        aria-hidden
        animate={
          reduceMotion
            ? undefined
            : { scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-24 -top-24 h-[520px] w-[660px] rounded-full bg-gradient-to-tr from-blue-500/20 via-indigo-500/18 to-cyan-400/20 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={
          reduceMotion
            ? undefined
            : { scale: [1.05, 1, 1.05], opacity: [0.5, 0.85, 0.5] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-32 top-60 h-[440px] w-[520px] rounded-full bg-gradient-to-br from-emerald-400/15 via-cyan-400/12 to-violet-500/15 blur-3xl"
      />

      {/* ==================== CENTERED STUDIO HERO ==================== */}
      <section className="relative z-10 pb-6 pt-8 sm:pb-8 sm:pt-12">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-white to-cyan-50/90 px-4 py-1.5 shadow-sm"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-indigo-600 shadow-[0_0_8px_#4f46e5]" />
              <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-slate-800">
                Personal Tech Lab · Web Showcase
              </span>
            </motion.div>

            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mt-4 font-[family-name:var(--font-heading)] text-4xl font-bold tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]"
            >
              Websites &amp; web apps
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                built to perform.
              </span>
            </motion.h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="mx-auto mt-3.5 max-w-2xl text-[15px] font-medium leading-relaxed text-slate-600 sm:text-base"
            >
              Explore 13 live web builds, interactive dashboards, and modern UI
              interfaces across health, SaaS, travel, and education. Hover any
              card to play its reel or click to expand.
            </motion.p>
          </div>

          {/* Unified Frosted Search & Category Dock */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="mx-auto mt-7 max-w-6xl rounded-[26px] border border-slate-200/85 bg-white/90 p-3 shadow-[0_20px_60px_-24px_rgba(79,70,229,0.18)] ring-1 ring-white/90 backdrop-blur-xl sm:p-3.5"
          >
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              {/* Search Input */}
              <div className="relative flex-1">
                <span className="pointer-events-none absolute left-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Search className="h-3.5 w-3.5" />
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search websites, tags, or tech..."
                  aria-label="Search websites"
                  className="w-full rounded-2xl border border-slate-200/80 bg-slate-50/70 py-2.5 pl-11 pr-9 text-sm font-medium text-slate-900 placeholder-slate-400 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-800"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Sliding Spring Category Pills */}
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  const count = categoryCounts[category] || 0;

                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      aria-pressed={active}
                      className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-colors duration-150 ${
                        active
                          ? "text-white"
                          : "border border-slate-200/80 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-700"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="website-category-pill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 shadow-sm"
                        />
                      )}
                      <span className="relative z-10">{category}</span>
                      <span
                        className={`relative z-10 rounded-full px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] leading-none ${
                          active
                            ? "bg-white/20 text-white"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==================== WEBSITES SHOWCASE ==================== */}
      <section className="relative z-10 pb-14 pt-4 sm:pb-18 sm:pt-6">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          {/* Crisp Micro-Header + Media Type Toggle */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-indigo-600" />
              <span className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-slate-600">
                Showing {filteredProjects.length}{" "}
                {filteredProjects.length === 1 ? "Live Build" : "Live Builds"}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (filteredProjects.length === 0) return;
                  const randomItem =
                    filteredProjects[
                      Math.floor(Math.random() * filteredProjects.length)
                    ];
                  setModalProject(randomItem);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-indigo-200/90 bg-gradient-to-r from-indigo-50 via-white to-cyan-50 px-3 py-1 font-[family-name:var(--font-mono)] text-[10.5px] font-semibold text-indigo-700 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-sm"
              >
                <Sparkles className="h-3 w-3 text-indigo-600" />
                Surprise Me
              </button>

              {/* View Mode Switcher (All Cards vs Browser Studio) */}
              <div className="flex items-center gap-1 rounded-full border border-slate-200/80 bg-white/90 p-0.5 shadow-2xs">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={`cursor-pointer rounded-full px-3 py-1 font-[family-name:var(--font-mono)] text-[10.5px] font-semibold transition-all ${
                    viewMode === "grid"
                      ? "bg-indigo-600 text-white shadow-2xs"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  All Cards
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("spotlight")}
                  className={`cursor-pointer rounded-full px-3 py-1 font-[family-name:var(--font-mono)] text-[10.5px] font-semibold transition-all ${
                    viewMode === "spotlight"
                      ? "bg-indigo-600 text-white shadow-2xs"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  Browser Studio
                </button>
              </div>

              {(selectedCategory !== "All" || searchQuery.trim()) && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-slate-600 transition-colors hover:border-indigo-300 hover:text-indigo-700"
                >
                  <X className="h-3 w-3" />
                  Clear
                </button>
              )}
            </div>
          </div>

          {filteredProjects.length > 0 ? (
            viewMode === "spotlight" ? (
              <div
                onMouseEnter={() => setSpotlightPaused(true)}
                onMouseLeave={() => setSpotlightPaused(false)}
                className="relative overflow-hidden rounded-[28px] border border-slate-200/90 bg-white/95 shadow-[0_32px_90px_-24px_rgba(79,70,229,0.22)] ring-1 ring-white backdrop-blur-2xl"
              >
                {/* Top Gradient Hairline */}
                <div
                  aria-hidden
                  className="pointer-events-none h-[3px] w-full bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-400"
                />

                {/* Arc-Style Browser Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-slate-50/85 px-4 py-3 sm:px-6">
                  <div className="flex items-center gap-3">
                    <div className="hidden items-center gap-1.5 sm:flex">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                    </div>
                    <button
                      type="button"
                      onClick={() => setSpotlightPaused((p) => !p)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-indigo-200 bg-white px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-indigo-700 shadow-2xs transition-colors hover:border-indigo-300"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          spotlightPaused
                            ? "bg-amber-500"
                            : "animate-pulse bg-emerald-500"
                        }`}
                      />
                      {spotlightPaused ? "Paused" : "Auto-Tour"}
                    </button>
                  </div>

                  {/* Interactive URL Address Pill */}
                  <div className="flex min-w-0 max-w-md flex-1 items-center justify-between gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 shadow-2xs">
                    <span className="truncate font-[family-name:var(--font-mono)] text-[11px] font-medium text-slate-600">
                      https://
                      {activeSpotlight.link.replace(/^https?:\/\/(www\.)?/, "")}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyLink(activeSpotlight.link)}
                      title="Copy Live URL"
                      className="shrink-0 cursor-pointer text-slate-400 transition-colors hover:text-indigo-600"
                    >
                      {copiedLink ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  {/* Controls: Prev/Next + Desktop/Mobile + Expand */}
                  <div className="flex items-center gap-2">
                    {filteredProjects.length > 1 && (
                      <div className="flex items-center gap-1 rounded-full border border-slate-200 bg-white p-0.5 shadow-2xs">
                        <button
                          type="button"
                          onClick={() =>
                            setSpotlightIdx(
                              (prev) =>
                                (prev - 1 + filteredProjects.length) %
                                filteredProjects.length
                            )
                          }
                          aria-label="Previous website"
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-indigo-50 hover:text-indigo-700"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-1 font-[family-name:var(--font-mono)] text-[10.5px] font-bold text-slate-600">
                          {String(
                            (spotlightIdx % filteredProjects.length) + 1
                          ).padStart(2, "0")}
                          /{String(filteredProjects.length).padStart(2, "0")}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setSpotlightIdx(
                              (prev) => (prev + 1) % filteredProjects.length
                            )
                          }
                          aria-label="Next website"
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-indigo-50 hover:text-indigo-700"
                        >
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setModalProject(activeSpotlight)}
                      aria-label="Expand in theater"
                      title="Expand Full Screen"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-2xs transition-colors hover:border-indigo-300 hover:text-indigo-700"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Split Browser Workspace: Left Arc Tab Rail + Right Live Canvas */}
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left Tab Rail */}
                  <div className="flex flex-col border-b border-slate-200/80 bg-slate-50/75 p-3 lg:col-span-4 lg:border-b-0 lg:border-r">
                    <div className="mb-2 flex items-center justify-between px-2">
                      <span className="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Live Tabs ({filteredProjects.length})
                      </span>
                      <span className="font-[family-name:var(--font-mono)] text-[10px] text-slate-400">
                        Click to switch
                      </span>
                    </div>

                    <div className="max-h-[480px] space-y-1 overflow-y-auto pr-1 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-300/80 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar]:w-1">
                      {filteredProjects.map((proj, idx) => {
                        const isSelected =
                          idx === spotlightIdx % filteredProjects.length;
                        const pal = CARD_PALETTES[idx % CARD_PALETTES.length];
                        return (
                          <button
                            key={proj.title}
                            type="button"
                            onClick={() => setSpotlightIdx(idx)}
                            className={`group relative flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-xl border px-2.5 py-2 text-left transition-all ${
                              isSelected
                                ? `${pal.border} ${pal.surface} shadow-xs ring-1 ring-white`
                                : "border-transparent hover:border-slate-200/80 hover:bg-white/95"
                            }`}
                          >
                            <div className="flex min-w-0 items-center gap-2.5">
                              <span
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-[family-name:var(--font-mono)] text-[10.5px] font-bold transition-all ${
                                  isSelected
                                    ? `bg-gradient-to-br ${pal.gradient} text-white shadow-sm`
                                    : `${pal.pill} border`
                                }`}
                              >
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <div className="min-w-0">
                                <p className="truncate font-[family-name:var(--font-heading)] text-[13px] font-bold text-slate-950">
                                  {proj.title}
                                </p>
                                <p
                                  className={`truncate font-[family-name:var(--font-mono)] text-[9.5px] font-semibold ${
                                    isSelected ? pal.tag : "text-slate-400"
                                  }`}
                                >
                                  {proj.tag}
                                </p>
                              </div>
                            </div>
                            <span
                              className={`inline-flex shrink-0 items-center gap-1 font-[family-name:var(--font-mono)] text-[9px] font-semibold ${
                                isSelected ? pal.tag : "text-slate-300"
                              }`}
                            >
                              {proj.video && (
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${
                                    isSelected
                                      ? "animate-pulse bg-emerald-500"
                                      : "bg-emerald-400/60"
                                  }`}
                                />
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Live Browser Canvas */}
                  <div className="flex flex-col justify-between bg-gradient-to-br from-slate-50/40 via-white to-indigo-50/40 p-4 sm:p-6 lg:col-span-8">
                    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-sm">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeSpotlight.title}
                          initial={
                            reduceMotion ? false : { opacity: 0, scale: 0.98 }
                          }
                          animate={{ opacity: 1, scale: 1 }}
                          exit={
                            reduceMotion ? undefined : { opacity: 0, scale: 0.98 }
                          }
                          transition={{ duration: 0.22 }}
                          className="aspect-video w-full overflow-hidden bg-slate-900"
                        >
                          {activeSpotlight.video ? (
                            <video
                              src={activeSpotlight.video}
                              autoPlay
                              loop
                              muted
                              playsInline
                              className="h-full w-full object-cover object-top"
                            />
                          ) : activeSpotlight.image ? (
                            <img
                              src={activeSpotlight.image}
                              alt={activeSpotlight.title}
                              className="h-full w-full object-cover object-top"
                            />
                          ) : null}
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="rounded-full border border-indigo-200/80 bg-indigo-50 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-indigo-700">
                            {activeSpotlight.category}
                          </span>
                          <span className="font-[family-name:var(--font-mono)] text-[10.5px] font-semibold text-slate-400">
                            {activeSpotlight.tag}
                          </span>
                        </div>
                        <h3 className="mt-1.5 font-[family-name:var(--font-heading)] text-xl font-bold text-slate-950">
                          {activeSpotlight.title}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                          {activeSpotlight.description}
                        </p>
                      </div>

                      <a
                        href={activeSpotlight.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 px-5 py-2.5 text-xs font-bold text-white shadow-md transition-transform hover:-translate-y-0.5"
                      >
                        <span>Visit Live Site</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <motion.div
                layout
                className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project, index) => (
                    <WebsiteCard
                      key={project.title}
                      project={project}
                      index={index}
                      reduceMotion={reduceMotion}
                      onPreview={setModalProject}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            )
          ) : (
            <div className="mt-4 rounded-3xl border border-dashed border-slate-300 bg-white/90 px-6 py-12 text-center">
              <p className="text-sm font-semibold text-slate-700">
                No websites matched &ldquo;{searchQuery}&rdquo; in{" "}
                {selectedCategory}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-indigo-600 px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-indigo-700"
              >
                Reset filters
              </button>
            </div>
          )}

          {/* Clean 4-Pillar Engineering Stack Strip */}
          <div className="mt-16">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-cyan-500" />
                <span className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Core Web Architecture
                </span>
              </div>
              <span className="hidden font-[family-name:var(--font-mono)] text-[11px] text-slate-400 sm:inline">
                Performance · Motion · Responsive Craft
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TECH_STACK.map((item, idx) => {
                const Icon = item.icon;
                const pal = CARD_PALETTES[idx % CARD_PALETTES.length];
                return (
                  <div
                    key={item.name}
                    className={`group flex items-center gap-3.5 rounded-2xl border p-4 shadow-2xs ring-1 ring-inset ring-white/90 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 ${pal.border} ${pal.surface} ${pal.hover}`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3 ${item.gradient}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-[family-name:var(--font-heading)] text-sm font-bold text-slate-950">
                        {item.name}
                      </p>
                      <p className="text-xs font-medium text-slate-600">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Closing Connect & Platforms Showcase Card (Home Obsidian #060813 Theme) */}
          <div className="relative mt-12 overflow-hidden rounded-[28px] border border-slate-800/90 bg-[#060813] p-6 text-white shadow-[0_28px_80px_-24px_rgba(6,8,19,0.55)] sm:p-8 lg:px-10">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-blue-500/30 via-cyan-400 to-violet-500/30"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-indigo-500/18 via-cyan-500/18 to-violet-500/18 blur-3xl"
            />

            <div className="relative z-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 font-[family-name:var(--font-mono)] text-[10.5px] font-semibold uppercase tracking-wider text-cyan-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
                  Personal Tech Lab · Showcase
                </span>
                <h3 className="mt-3 font-[family-name:var(--font-heading)] text-xl font-bold tracking-tight text-white sm:text-2xl">
                  Curious about the UI architecture or tech stack?
                </h3>
                <p className="mt-1.5 max-w-xl text-sm text-slate-300">
                  Explore the full platform showcase or drop a quick note in
                  Connect.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <Link
                  href="/platforms"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-bold text-white backdrop-blur-md transition-all hover:border-white/35 hover:bg-white/10"
                >
                  Explore Platforms
                </Link>
                <Link
                  href="/connect"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 px-5 py-2.5 text-xs font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Connect in Chat</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== LIGHTBOX PREVIEW MODAL ==================== */}
      <AnimatePresence>
        {modalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalProject(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-[24px] border border-slate-200/90 bg-white shadow-2xl sm:rounded-[28px]"
            >
              {/* Top Gradient Hairline */}
              <div
                aria-hidden
                className="pointer-events-none h-[3px] w-full bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-400"
              />

              {/* Clean Responsive Header (Never Truncates Title on Mobile) */}
              <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-4 py-3.5 sm:items-center sm:px-5">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-indigo-700">
                      {modalProject.tag}
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-[10px] text-slate-400">
                      {modalProject.category}
                    </span>
                  </div>
                  <h3 className="mt-1 font-[family-name:var(--font-heading)] text-base font-bold text-slate-950 sm:text-lg">
                    {modalProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setModalProject(null)}
                  aria-label="Close preview"
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 hover:text-slate-950"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Crisp Edge-to-Edge Viewport (Zero Black Bars) */}
              <div className="bg-slate-100">
                <div className="aspect-video w-full overflow-hidden">
                  {modalProject.video ? (
                    <video
                      src={modalProject.video}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="h-full w-full object-cover object-top"
                    />
                  ) : modalProject.image ? (
                    <img
                      src={modalProject.image}
                      alt={modalProject.title}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : null}
                </div>
              </div>

              {/* Clean Responsive Footer */}
              <div className="space-y-4 px-4 py-4 sm:px-5">
                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {modalProject.description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-100 pt-3">
                  {filteredProjects.length > 1 ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          const prevIdx =
                            (modalIndex - 1 + filteredProjects.length) %
                            filteredProjects.length;
                          setModalProject(filteredProjects[prevIdx]);
                        }}
                        aria-label="Previous website preview"
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </button>
                      <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-slate-500">
                        {String(modalIndex + 1).padStart(2, "0")} /{" "}
                        {String(filteredProjects.length).padStart(2, "0")}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const nextIdx =
                            (modalIndex + 1) % filteredProjects.length;
                          setModalProject(filteredProjects[nextIdx]);
                        }}
                        aria-label="Next website preview"
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950"
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : (
                    <span />
                  )}

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopyLink(modalProject.link)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700"
                    >
                      {copiedLink ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy URL</span>
                        </>
                      )}
                    </button>
                    <a
                      href={modalProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 px-4 py-2 text-xs font-bold text-white shadow-md transition-transform hover:-translate-y-0.5 sm:px-5"
                    >
                      <span>Open Live Site</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
