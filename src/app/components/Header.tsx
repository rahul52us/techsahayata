"use client";

import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  CalendarDays,
  CheckCircle2,
  Dumbbell,
  Globe,
  GraduationCap,
  Mic,
  Plane,
  Sparkles,
  Stethoscope,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

type CardId = "hrms" | "school" | "travel" | "ai";

interface HubNode {
  id: string;
  label: string;
  title: string;
  category: string;
  desc: string;
  href: string;
  icon: typeof Users;
  color: string;
  gradient: string;
  metrics: { k: string; v: string }[];
  angle: number;
}

const HUB_NODES: HubNode[] = [
  {
    id: "hrms",
    label: "HRMS",
    title: "HRMS Portal",
    category: "People & Payroll",
    desc: "Automated attendance, leave tracking, digital onboarding, and 1-click monthly payroll.",
    href: "/platforms/hrms-portal",
    icon: Users,
    color: "#22d3ee",
    gradient: "linear-gradient(135deg, #22d3ee, #0284c7)",
    metrics: [
      { k: "Payroll", v: "Automated" },
      { k: "Attendance", v: "Real-Time" },
      { k: "Compliance", v: "100%" },
    ],
    angle: 0,
  },
  {
    id: "school",
    label: "School ERP",
    title: "School Management System",
    category: "Education",
    desc: "Complete campus ERP for admissions, fee receipts, timetables, exams, and parent alerts.",
    href: "/platforms/school-management-system",
    icon: GraduationCap,
    color: "#818cf8",
    gradient: "linear-gradient(135deg, #818cf8, #4f46e5)",
    metrics: [
      { k: "Fees", v: "Instant" },
      { k: "Exams", v: "Report Cards" },
      { k: "Parents", v: "Live Portal" },
    ],
    angle: 40,
  },
  {
    id: "travel",
    label: "Travel CRM",
    title: "Travel Management & CRM",
    category: "Travel & DMC",
    desc: "Manage travel leads, build polished day-by-day itineraries, and share quotes on WhatsApp.",
    href: "/platforms/travel-management-crm",
    icon: Plane,
    color: "#fb923c",
    gradient: "linear-gradient(135deg, #fb923c, #e11d48)",
    metrics: [
      { k: "Quotes", v: "< 60 sec" },
      { k: "Sharing", v: "WhatsApp" },
      { k: "Leads", v: "Pipeline" },
    ],
    angle: 80,
  },
  {
    id: "dental",
    label: "Dental",
    title: "Dental Management System",
    category: "Healthcare",
    desc: "Patient charts, treatment plans, digital prescriptions, chair scheduling, and clinic billing.",
    href: "/platforms/dental-management-system",
    icon: Stethoscope,
    color: "#34d399",
    gradient: "linear-gradient(135deg, #34d399, #059669)",
    metrics: [
      { k: "Charts", v: "Digital" },
      { k: "Booking", v: "Multi-Chair" },
      { k: "Billing", v: "Instant" },
    ],
    angle: 120,
  },
  {
    id: "business",
    label: "BusinessSahayata",
    title: "BusinessSahayata Suite",
    category: "Operations",
    desc: "Configurable internal approvals, SLA tracking, and department workflows built for scale.",
    href: "/platforms/workflow-approval-management",
    icon: Briefcase,
    color: "#c084fc",
    gradient: "linear-gradient(135deg, #c084fc, #9333ea)",
    metrics: [
      { k: "Approvals", v: "Multi-Tier" },
      { k: "Routing", v: "Conditional" },
      { k: "Audit", v: "Logged" },
    ],
    angle: 160,
  },
  {
    id: "tools",
    label: "ToolSahayata",
    title: "ToolSahayata",
    category: "AI Utilities",
    desc: "Browser-fast AI document OCR, PDF merge/split/compress, and custom QR utilities.",
    href: "/platforms/toolsahayata",
    icon: Wrench,
    color: "#fbbf24",
    gradient: "linear-gradient(135deg, #fbbf24, #d97706)",
    metrics: [
      { k: "AI OCR", v: "99.4%" },
      { k: "PDF Tools", v: "Instant" },
      { k: "Speed", v: "Browser Fast" },
    ],
    angle: 200,
  },
  {
    id: "events",
    label: "Event Management",
    title: "Baethak Event Management",
    category: "Events & Ticketing",
    desc: "Create & publish events, manage attendee registrations, accept online payments, and share live check-in & join links.",
    href: "/platforms/baethak",
    icon: CalendarDays,
    color: "#60a5fa",
    gradient: "linear-gradient(135deg, #60a5fa, #2563eb)",
    metrics: [
      { k: "Ticketing", v: "Online Pay" },
      { k: "Check-In", v: "Instant" },
      { k: "Discovery", v: "Public Hub" },
    ],
    angle: 240,
  },
  {
    id: "gym",
    label: "Gym CRM",
    title: "Gym & Fitness Management",
    category: "Fitness & Wellness",
    desc: "Manage memberships, biometric/QR check-ins, trainer schedules, diet plans, and automated renewal alerts.",
    href: "/platforms",
    icon: Dumbbell,
    color: "#14b8a6",
    gradient: "linear-gradient(135deg, #14b8a6, #0d9488)",
    metrics: [
      { k: "Members", v: "Auto-Renew" },
      { k: "Check-In", v: "QR & Biometric" },
      { k: "Billing", v: "Automated" },
    ],
    angle: 280,
  },
  {
    id: "websites",
    label: "Websites",
    title: "Custom Websites & Apps",
    category: "Web & AI",
    desc: "High-converting websites and custom web apps across SaaS, Health, EdTech, and Travel.",
    href: "/platforms/websites",
    icon: Globe,
    color: "#f472b6",
    gradient: "linear-gradient(135deg, #f472b6, #db2777)",
    metrics: [
      { k: "Stack", v: "Next.js" },
      { k: "Motion", v: "Interactive" },
      { k: "SEO", v: "Optimized" },
    ],
    angle: 320,
  },
];

const CARD_ORDER: CardId[] = ["hrms", "school", "travel", "ai"];

const HERO_DECK: {
  id: CardId;
  title: string;
  tag: string;
  prompt: string;
  response: string;
  metric: string;
  sub: string;
  href: string;
  accent: string;
  barColor: string;
  icon: typeof Users;
  kpis: { label: string; value: string }[];
  rows: { title: string; status: string }[];
}[] = [
  {
    id: "hrms",
    title: "HRMS & Payroll",
    tag: "PEOPLE OPERATIONS",
    prompt: "Sync 248 logs & dispatch payslips",
    response: "248 payslips generated · Attendance synced",
    metric: "96.8%",
    sub: "Attendance Synced",
    href: "/platforms/hrms-portal",
    accent: "from-blue-600 to-cyan-400",
    barColor: "#38bdf8",
    icon: Users,
    kpis: [
      { label: "Employees", value: "248 Active" },
      { label: "Attendance", value: "96.8%" },
      { label: "Payslips", value: "Dispatched" },
    ],
    rows: [
      { title: "Face Verification & Punch Sync", status: "Live" },
      { title: "Monthly Payroll Run", status: "Completed" },
    ],
  },
  {
    id: "school",
    title: "School & Dental ERP",
    tag: "EDUCATION & CLINICS",
    prompt: "Send fee alerts & 4 PM clinic slots",
    response: "1,840 records synced · 94% fees cleared",
    metric: "1,840",
    sub: "Active Records",
    href: "/platforms/school-management-system",
    accent: "from-indigo-600 to-violet-500",
    barColor: "#818cf8",
    icon: GraduationCap,
    kpis: [
      { label: "Students", value: "1,840" },
      { label: "Fee Sync", value: "94% Paid" },
      { label: "Dental Chairs", value: "12 Booked" },
    ],
    rows: [
      { title: "Automated Fee Receipts", status: "WhatsApp Sent" },
      { title: "4 PM Clinic Schedule", status: "Confirmed" },
    ],
  },
  {
    id: "travel",
    title: "Travel Management CRM",
    tag: "TRAVEL & DMC",
    prompt: "Build Bali 6N/7D PDF & send on WhatsApp",
    response: "Branded PDF itinerary delivered on WhatsApp",
    metric: "< 60s",
    sub: "Quote Delivery",
    href: "/platforms/travel-management-crm",
    accent: "from-teal-500 to-emerald-500",
    barColor: "#2dd4bf",
    icon: Plane,
    kpis: [
      { label: "Active Leads", value: "312" },
      { label: "Quote Speed", value: "< 60s" },
      { label: "WhatsApp", value: "Delivered" },
    ],
    rows: [
      { title: "Bali 6N/7D Custom Quote", status: "Sent" },
      { title: "Hotel & Flight Voucher", status: "Synced" },
    ],
  },
  {
    id: "ai",
    title: "Event Tool & BusinessSahayata",
    tag: "BAETHAK & VOICE AI",
    prompt: "Trigger Voice AI & issue event passes",
    response: "Voice AI active · Event passes dispatched",
    metric: "24/7",
    sub: "Voice AI Active",
    href: "/platforms/baethak",
    accent: "from-violet-600 to-fuchsia-500",
    barColor: "#c084fc",
    icon: Mic,
    kpis: [
      { label: "Event Passes", value: "840 Issued" },
      { label: "Voice AI", value: "24/7 Live" },
      { label: "Check-In", value: "Instant QR" },
    ],
    rows: [
      { title: "Baethak Event Registrations", status: "Paid" },
      { title: "BusinessSahayata Tasks", status: "Routed" },
    ],
  },
];

export default function Header() {
  const [focusedCard, setFocusedCard] = useState<CardId>("hrms");
  const [collagePaused, setCollagePaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isExecuting, setIsExecuting] = useState(false);

  const selectCommand = (id: CardId) => {
    setFocusedCard(id);
    setIsExecuting(true);
    setTimeout(() => setIsExecuting(false), 320);
  };

  const studioMx = useMotionValue(-300);
  const studioMy = useMotionValue(-300);
  const studioRx = useSpring(0, { stiffness: 180, damping: 20 });
  const studioRy = useSpring(0, { stiffness: 180, damping: 20 });
  const studioGlow = useMotionTemplate`radial-gradient(360px circle at ${studioMx}px ${studioMy}px, rgba(56, 189, 248, 0.14), transparent 65%)`;

  const onStudioMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    studioMx.set(x);
    studioMy.set(y);
    studioRy.set((x / r.width - 0.5) * 6);
    studioRx.set(-(y / r.height - 0.5) * 6);
  };

  const onStudioLeave = () => {
    setCollagePaused(false);
    studioMx.set(-300);
    studioMy.set(-300);
    studioRx.set(0);
    studioRy.set(0);
  };

  useEffect(() => {
    if (collagePaused) return;
    const timer = setInterval(() => {
      setFocusedCard((prev) => {
        const idx = CARD_ORDER.indexOf(prev);
        return CARD_ORDER[(idx + 1) % CARD_ORDER.length];
      });
    }, 4000);
    return () => clearInterval(timer);
  }, [collagePaused]);

  useEffect(() => {
    const t = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HUB_NODES.length);
    }, 4500);
    return () => clearInterval(t);
  }, []);

  const activeNode = HUB_NODES[activeIndex];
  const ActiveIcon = activeNode.icon;
  const activeHeroItem =
    HERO_DECK.find((c) => c.id === focusedCard) ?? HERO_DECK[0];
  const HeroItemIcon = activeHeroItem.icon;

  return (
    <div className="w-full">
      {/* ==================== STRIPE-INSPIRED LIGHT HERO + LAYERED UI COLLAGE ==================== */}
      <section className="relative overflow-hidden bg-white pb-16 pt-8 sm:pb-28 sm:pt-12">
        {/* Crisp Architectural Grid */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:48px_48px] opacity-40 [mask-image:radial-gradient(ellipse_85%_70%_at_55%_25%,#000_35%,transparent_100%)]"
        />

        {/* Vibrant Animated Mesh Aura */}
        <motion.div
          aria-hidden
          animate={{ scale: [1, 1.08, 1], rotate: [0, 4, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-24 -top-28 h-[560px] w-[720px] rounded-full bg-gradient-to-tr from-blue-500/25 via-violet-500/20 to-cyan-400/25 blur-3xl"
        />
        <motion.div
          aria-hidden
          animate={{ scale: [1, 1.1, 1], y: [0, 20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -left-32 top-24 h-[380px] w-[480px] rounded-full bg-gradient-to-br from-indigo-400/15 via-sky-400/10 to-transparent blur-3xl"
        />

        <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
          {/* Left: Crisp Value Proposition */}
          <div className="text-center lg:col-span-5 lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex max-w-full items-center gap-2 rounded-full border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-white to-cyan-50/90 px-3.5 py-1 shadow-sm backdrop-blur-md sm:px-4 sm:py-1.5"
            >
              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-indigo-600 shadow-[0_0_8px_#4f46e5]" />
              <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-slate-800 sm:text-[11px]">
                Personal Tech Lab · Full-Stack &amp; AI
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mt-5 font-[family-name:var(--font-heading)] text-[2.15rem] font-bold leading-[1.12] tracking-[-0.03em] text-slate-950 sm:mt-6 sm:text-5xl lg:text-[3.9rem] lg:leading-[1.06]"
            >
              Building practical{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                software with AI.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mx-auto mt-5 max-w-xl text-base font-medium leading-relaxed text-slate-600 sm:text-lg lg:mx-0"
            >
              A curated collection of{" "}
              <span className="font-semibold text-slate-900">
                production-ready web apps
              </span>
              ,{" "}
              <span className="font-semibold text-indigo-600">
                Voice AI systems
              </span>
              , and cloud platforms—crafted with clean architecture and modern
              UI.
            </motion.p>

            {/* Crisp Scannable Capability Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.13 }}
              className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-medium text-slate-700 lg:justify-start"
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-emerald-500" />
                Production-Ready Code
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-indigo-500" />
                Voice AI &amp; Automation
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-cyan-500" />
                Modern Web Interfaces
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:gap-3.5 lg:justify-start"
            >
              <Link
                href="/platforms"
                className="group inline-flex w-full max-w-[270px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(79,70,229,0.55)] transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-10px_rgba(79,70,229,0.7)] sm:w-auto sm:max-w-none"
              >
                Explore Platforms
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                href="/platforms/websites"
                className="inline-flex w-full max-w-[270px] items-center justify-center gap-2 rounded-full border border-slate-300/90 bg-white/95 px-6 py-3.5 text-sm font-semibold text-slate-900 shadow-sm backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-md sm:w-auto sm:max-w-none"
              >
                <Globe size={15} className="text-indigo-600" />
                Web Showcase
              </Link>
            </motion.div>

            {/* Sleek Gradient Glass Highlight Cards */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-7 grid grid-cols-1 gap-2.5 border-t border-slate-200/80 pt-5 text-left sm:mt-8 sm:grid-cols-3 sm:gap-3 sm:pt-6"
            >
              <div className="group relative overflow-hidden rounded-2xl border border-emerald-200/70 bg-gradient-to-br from-emerald-50/70 via-white to-white p-3.5 shadow-[0_8px_24px_-12px_rgba(16,185,129,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-[0_14px_30px_-10px_rgba(16,185,129,0.35)]">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 rounded-full bg-emerald-400/20 blur-xl transition-opacity group-hover:opacity-80"
                />
                <div className="relative flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/25">
                    <Building2 size={16} />
                  </span>
                  <div>
                    <p className="font-[family-name:var(--font-heading)] text-base font-bold leading-tight text-slate-950 sm:text-lg">
                      9+
                    </p>
                    <p className="font-[family-name:var(--font-mono)] text-[9px] font-semibold uppercase tracking-wider text-emerald-700">
                      Cloud Platforms
                    </p>
                  </div>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-2xl border border-indigo-200/70 bg-gradient-to-br from-indigo-50/70 via-white to-white p-3.5 shadow-[0_8px_24px_-12px_rgba(99,102,241,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-[0_14px_30px_-10px_rgba(99,102,241,0.35)]">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 rounded-full bg-indigo-400/20 blur-xl transition-opacity group-hover:opacity-80"
                />
                <div className="relative flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25">
                    <Mic size={16} />
                  </span>
                  <div>
                    <p className="font-[family-name:var(--font-heading)] text-base font-bold leading-tight text-slate-950 sm:text-lg">
                      Voice AI
                    </p>
                    <p className="font-[family-name:var(--font-mono)] text-[9px] font-semibold uppercase tracking-wider text-indigo-700">
                      Smart Automation
                    </p>
                  </div>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-2xl border border-cyan-200/70 bg-gradient-to-br from-cyan-50/70 via-white to-white p-3.5 shadow-[0_8px_24px_-12px_rgba(6,182,212,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-[0_14px_30px_-10px_rgba(6,182,212,0.35)]">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 rounded-full bg-cyan-400/20 blur-xl transition-opacity group-hover:opacity-80"
                />
                <div className="relative flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/25">
                    <Zap size={16} />
                  </span>
                  <div>
                    <p className="font-[family-name:var(--font-heading)] text-base font-bold leading-tight text-slate-950 sm:text-lg">
                      Full-Stack
                    </p>
                    <p className="font-[family-name:var(--font-mono)] text-[9px] font-semibold uppercase tracking-wider text-cyan-700">
                      Cloud &amp; Web UI
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: 3D Layered SaaS Workspace Mockup + Overlapping Voice AI Co-Pilot */}
          <div className="relative lg:col-span-7 lg:pl-2">
            {/* Vibrant Multi-Tone Ambient Halo */}
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-6 rounded-[40px] bg-gradient-to-tr from-blue-500/25 via-violet-500/20 to-cyan-400/25 blur-3xl"
            />

            {/* Top-Right Floating Glass Pill (Clear of macOS Window Dots) */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-5 right-6 z-30 hidden items-center gap-2 rounded-full border border-slate-200/90 bg-white/95 px-3.5 py-1.5 shadow-lg shadow-slate-900/10 backdrop-blur-md sm:flex"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
              <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-slate-800">
                9+ Cloud Platforms · Live
              </span>
            </motion.div>

            {/* Main 3D-Tilting Obsidian SaaS App Window */}
            <motion.div
              onPointerEnter={() => setCollagePaused(true)}
              onPointerMove={onStudioMove}
              onPointerLeave={onStudioLeave}
              style={{
                rotateX: studioRx,
                rotateY: studioRy,
                transformPerspective: 1200,
                boxShadow: `0 32px 90px -20px ${activeHeroItem.barColor}45, 0 24px 60px -15px rgba(15,23,42,0.55)`,
              }}
              className="relative overflow-hidden rounded-[26px] border border-white/15 bg-[#0b1120] text-white ring-1 ring-white/10 transition-shadow duration-500"
            >
              {/* Cursor Spotlight Glow + Glass Reflection Sheen */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0 z-10"
                style={{ background: studioGlow }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-br from-white/[0.06] via-transparent to-transparent"
              />

              {/* Top Iridescent Rim */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[2px]"
                style={{
                  background: `linear-gradient(90deg, transparent, ${activeHeroItem.barColor}, transparent)`,
                }}
              />

              {/* Top Browser / App Bar */}
              <div className="relative z-20 flex items-center justify-between gap-2 border-b border-white/10 bg-[#070b16] px-3 py-2.5 sm:px-4 sm:py-3">
                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                </div>
                <div className="truncate rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[9px] text-slate-400 sm:px-3 sm:text-[10px]">
                  app.techsahayata.com
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="hidden items-center gap-1.5 font-[family-name:var(--font-mono)] text-[10px] text-emerald-400 sm:inline-flex">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    99.9% Uptime
                  </span>
                  <Link
                    href={activeHeroItem.href}
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-cyan-300 transition-colors hover:bg-white/20"
                  >
                    Open
                    <ArrowUpRight size={11} />
                  </Link>
                </div>
              </div>

              {/* App Body: Full-Width Top-Tabbed Command Deck */}
              <div className="relative z-20">
                {/* Horizontal Segmented Tab Bar */}
                <div className="border-b border-white/10 bg-[#080d1a] px-3 py-2.5 sm:px-5">
                  <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                    {HERO_DECK.map((item) => {
                      const active = item.id === focusedCard;
                      const ItemIcon = item.icon;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => selectCommand(item.id)}
                          className={`relative flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                            active
                              ? "text-white"
                              : "text-slate-400 hover:bg-white/[0.05] hover:text-slate-200"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="hero-top-tab-pill"
                              transition={{
                                type: "spring",
                                stiffness: 380,
                                damping: 30,
                              }}
                              className={`absolute inset-0 rounded-xl bg-gradient-to-r ${item.accent} opacity-95 shadow-md`}
                            />
                          )}
                          <span
                            className={`relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${
                              active ? "bg-white/20 text-white" : "bg-white/[0.06]"
                            }`}
                            style={!active ? { color: item.barColor } : undefined}
                          >
                            <ItemIcon size={12} />
                          </span>
                          <span className="relative z-10 truncate">
                            {item.id === "hrms"
                              ? "HRMS"
                              : item.id === "school"
                                ? "School ERP"
                                : item.id === "travel"
                                  ? "Travel CRM"
                                  : "Events & AI"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Full-Width Main App Canvas (Fixed Uniform Height, Zero Overflow) */}
                <div className="min-h-[325px] p-5 sm:h-[335px] sm:p-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeHeroItem.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="flex h-full flex-col justify-between"
                    >
                      {/* Module Header */}
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="font-[family-name:var(--font-mono)] text-[9px] font-semibold uppercase tracking-widest text-cyan-400">
                            {activeHeroItem.tag}
                          </p>
                          <h3 className="font-[family-name:var(--font-heading)] text-base font-bold text-white sm:text-lg">
                            {activeHeroItem.title}
                          </h3>
                        </div>
                        <div className="text-right">
                          <span className="font-[family-name:var(--font-heading)] text-xl font-bold text-white sm:text-2xl">
                            {activeHeroItem.metric}
                          </span>
                          <p className="font-[family-name:var(--font-mono)] text-[9px] uppercase text-slate-400">
                            {activeHeroItem.sub}
                          </p>
                        </div>
                      </div>

                      {/* Module-Specific Custom Inner UI */}
                      {activeHeroItem.id === "hrms" && (
                        <>
                          {/* Split HR Command Center: Attendance Chart + Live Team Feed */}
                          <div className="mt-3 grid grid-cols-12 gap-3">
                            {/* Left: Weekly Attendance Velocity */}
                            <div className="col-span-12 rounded-xl border border-white/10 bg-white/[0.035] p-3.5 sm:col-span-7">
                              <div className="flex items-center justify-between">
                                <span className="font-[family-name:var(--font-mono)] text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                                  Weekly Attendance
                                </span>
                                <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[9px] font-semibold text-cyan-300">
                                  248 Active
                                </span>
                              </div>
                              <div className="mt-3 flex h-20 items-end gap-2">
                                {[0.52, 0.74, 0.62, 0.88, 0.7, 0.94, 0.82, 1].map(
                                  (val, idx) => (
                                    <motion.div
                                      key={`hrms-bar-${idx}`}
                                      initial={{ scaleY: 0.2 }}
                                      animate={{ scaleY: val }}
                                      transition={{
                                        duration: 0.45,
                                        delay: idx * 0.04,
                                        ease: "easeOut",
                                      }}
                                      style={{
                                        background: `linear-gradient(to top, ${activeHeroItem.barColor}25, ${activeHeroItem.barColor})`,
                                      }}
                                      className="h-full flex-1 origin-bottom rounded-t-md border-t border-white/40"
                                    />
                                  )
                                )}
                              </div>
                              <div className="mt-2 flex justify-between font-[family-name:var(--font-mono)] text-[8px] uppercase text-slate-500">
                                <span>Mon</span>
                                <span>Tue</span>
                                <span>Wed</span>
                                <span>Thu</span>
                                <span>Fri</span>
                                <span>Sat</span>
                                <span>Sun</span>
                                <span className="text-cyan-400">Live</span>
                              </div>
                            </div>

                            {/* Right: Live Team Check-Ins & Payslips */}
                            <div className="col-span-12 flex flex-col justify-between gap-2 sm:col-span-5">
                              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                                <div className="flex items-center justify-between">
                                  <span className="font-[family-name:var(--font-mono)] text-[9px] uppercase text-slate-400">
                                    Payslip Dispatch
                                  </span>
                                  <span className="font-[family-name:var(--font-mono)] text-[10px] font-bold text-cyan-300">
                                    248 / 248
                                  </span>
                                </div>
                                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                                  <motion.div
                                    initial={{ width: "0%" }}
                                    animate={{ width: "100%" }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                                  />
                                </div>
                              </div>

                              <div className="space-y-1.5 rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
                                <div className="flex items-center justify-between text-[11px]">
                                  <span className="flex items-center gap-1.5 text-slate-200">
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                    Aarav S. · Punch In
                                  </span>
                                  <span className="font-[family-name:var(--font-mono)] text-[9px] text-slate-400">
                                    09:02 AM
                                  </span>
                                </div>
                                <div className="flex items-center justify-between text-[11px]">
                                  <span className="flex items-center gap-1.5 text-slate-200">
                                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                                    Priya M. · Leave Sync
                                  </span>
                                  <span className="font-[family-name:var(--font-mono)] text-[9px] text-emerald-300">
                                    Approved
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Live Payroll & Biometric Rows (Side-by-Side, Zero Overflow) */}
                          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {activeHeroItem.rows.map((row) => (
                              <div
                                key={row.title}
                                className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs"
                              >
                                <div className="flex min-w-0 items-center gap-2">
                                  <CheckCircle2
                                    size={13}
                                    className="shrink-0 text-emerald-400"
                                  />
                                  <span className="truncate font-medium text-slate-200">
                                    {row.title}
                                  </span>
                                </div>
                                <span className="shrink-0 rounded-full bg-emerald-500/15 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-emerald-300">
                                  {row.status}
                                </span>
                              </div>
                            ))}
                          </div>
                        </>
                      )}

                      {activeHeroItem.id === "school" && (
                        <>
                          {/* Circular Fee Sync Ring + Dual Schedule Cards */}
                          <div className="mt-3.5 grid grid-cols-12 gap-2.5">
                            <div className="col-span-5 flex flex-col items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] p-3 text-center">
                              <div className="relative flex h-20 w-20 items-center justify-center drop-shadow-[0_0_12px_rgba(129,140,248,0.45)]">
                                <svg
                                  viewBox="0 0 64 64"
                                  className="h-full w-full -rotate-90"
                                >
                                  <circle
                                    cx="32"
                                    cy="32"
                                    r="26"
                                    stroke="rgba(255,255,255,0.1)"
                                    strokeWidth="6"
                                    fill="none"
                                  />
                                  <motion.circle
                                    cx="32"
                                    cy="32"
                                    r="26"
                                    stroke="#818cf8"
                                    strokeWidth="6"
                                    strokeLinecap="round"
                                    fill="none"
                                    strokeDasharray="163.36"
                                    initial={{ strokeDashoffset: 163.36 }}
                                    animate={{ strokeDashoffset: 163.36 * 0.06 }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                  />
                                </svg>
                                <span className="absolute font-[family-name:var(--font-heading)] text-xs font-bold text-white">
                                  94%
                                </span>
                              </div>
                              <p className="mt-1.5 font-[family-name:var(--font-mono)] text-[9px] uppercase text-indigo-300">
                                Fees Cleared
                              </p>
                            </div>

                            <div className="col-span-7 flex flex-col justify-between gap-2">
                              <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
                                <div className="flex items-center justify-between">
                                  <span className="font-[family-name:var(--font-mono)] text-[9px] uppercase text-slate-400">
                                    School Timetables
                                  </span>
                                  <span className="rounded-full bg-indigo-500/20 px-2 py-0.5 text-[9px] font-semibold text-indigo-300">
                                    32 Classes
                                  </span>
                                </div>
                                <p className="mt-1 text-xs font-semibold text-white">
                                  1,840 Students Synced
                                </p>
                              </div>

                              <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
                                <div className="flex items-center justify-between">
                                  <span className="font-[family-name:var(--font-mono)] text-[9px] uppercase text-slate-400">
                                    Dental Clinic
                                  </span>
                                  <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[9px] font-semibold text-emerald-300">
                                    12 Chairs
                                  </span>
                                </div>
                                <p className="mt-1 text-xs font-semibold text-white">
                                  4 PM Appointments Ready
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="mt-3 flex items-center justify-between rounded-xl border border-indigo-400/20 bg-indigo-500/10 px-3 py-2 text-xs">
                            <span className="font-medium text-indigo-200">
                              WhatsApp Fee & Slot Alerts
                            </span>
                            <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold text-emerald-300">
                              Auto-Sent ✓
                            </span>
                          </div>
                        </>
                      )}

                      {activeHeroItem.id === "travel" && (
                        <>
                          {/* Horizontal Itinerary Delivery Pipeline */}
                          <div className="mt-3.5 rounded-xl border border-white/10 bg-white/[0.04] p-3">
                            <div className="flex items-center justify-between text-[9px] font-semibold text-slate-300 sm:text-[10px]">
                              <span className="whitespace-nowrap rounded-md bg-teal-500/20 px-1.5 py-0.5 text-teal-300 sm:px-2">
                                1. Lead<span className="hidden sm:inline"> Captured</span>
                              </span>
                              <span className="relative mx-1.5 h-[2px] flex-1 overflow-hidden rounded-full bg-teal-400/25">
                                <motion.span
                                  animate={{ x: ["-100%", "200%"] }}
                                  transition={{
                                    duration: 1.6,
                                    repeat: Infinity,
                                    ease: "linear",
                                  }}
                                  className="absolute inset-y-0 w-1/2 rounded-full bg-gradient-to-r from-transparent via-teal-300 to-transparent"
                                />
                              </span>
                              <span className="whitespace-nowrap rounded-md bg-teal-500/20 px-1.5 py-0.5 text-teal-300 sm:px-2">
                                2. PDF<span className="hidden sm:inline"> Built</span>
                              </span>
                              <span className="relative mx-1.5 h-[2px] flex-1 overflow-hidden rounded-full bg-emerald-400/25">
                                <motion.span
                                  animate={{ x: ["-100%", "200%"] }}
                                  transition={{
                                    duration: 1.6,
                                    delay: 0.4,
                                    repeat: Infinity,
                                    ease: "linear",
                                  }}
                                  className="absolute inset-y-0 w-1/2 rounded-full bg-gradient-to-r from-transparent via-emerald-300 to-transparent"
                                />
                              </span>
                              <span className="whitespace-nowrap rounded-md bg-emerald-500/25 px-1.5 py-0.5 text-emerald-300 sm:px-2">
                                3. WhatsApp ✓
                              </span>
                            </div>

                            <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-black/30 px-3 py-2">
                              <div className="min-w-0">
                                <p className="truncate text-xs font-bold text-white">
                                  Bali 6N/7D Luxury Package
                                </p>
                                <p className="truncate text-[10px] text-slate-400">
                                  Flights + Villa + Transfers · Branded PDF
                                </p>
                              </div>
                              <span className="shrink-0 whitespace-nowrap rounded-full bg-teal-500/20 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-teal-300">
                                &lt; 60s
                              </span>
                            </div>
                          </div>

                          {/* Dual DMC Status Cards */}
                          <div className="mt-3 grid grid-cols-2 gap-2">
                            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                              <p className="font-[family-name:var(--font-mono)] text-[9px] uppercase text-slate-400">
                                Active Leads
                              </p>
                              <p className="mt-0.5 font-[family-name:var(--font-heading)] text-base font-bold text-teal-300">
                                312 Pipeline
                              </p>
                            </div>
                            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                              <p className="font-[family-name:var(--font-mono)] text-[9px] uppercase text-slate-400">
                                Voucher Sync
                              </p>
                              <p className="mt-0.5 font-[family-name:var(--font-heading)] text-base font-bold text-emerald-300">
                                100% Cloud
                              </p>
                            </div>
                          </div>

                          <div className="mt-3 flex items-center justify-between rounded-xl border border-teal-400/20 bg-teal-500/10 px-3 py-2 text-xs">
                            <span className="font-medium text-teal-100">
                              Client Itinerary &amp; Payment Link
                            </span>
                            <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold text-emerald-300">
                              Delivered ✓
                            </span>
                          </div>
                        </>
                      )}

                      {activeHeroItem.id === "ai" && (
                        <>
                          {/* Live Baethak Event Pass + BusinessSahayata Card */}
                          <div className="mt-3.5 rounded-xl border border-fuchsia-400/25 bg-gradient-to-br from-violet-500/15 via-fuchsia-500/10 to-transparent p-3.5">
                            <div className="flex items-center justify-between gap-2">
                              <div>
                                <span className="rounded-full bg-fuchsia-500/25 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[9px] font-semibold uppercase text-fuchsia-200">
                                  Baethak Event Pass
                                </span>
                                <h4 className="mt-1.5 font-[family-name:var(--font-heading)] text-sm font-bold text-white">
                                  Tech & Founders Summit
                                </h4>
                                <p className="text-[10px] text-slate-300">
                                  840 Passes Issued · Instant QR Check-In
                                </p>
                              </div>
                              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-fuchsia-400/30 bg-white/10 p-2 shadow-inner">
                                <svg
                                  viewBox="0 0 24 24"
                                  className="h-full w-full text-fuchsia-200"
                                  fill="currentColor"
                                >
                                  <rect x="2" y="2" width="7" height="7" rx="1.5" />
                                  <rect x="15" y="2" width="7" height="7" rx="1.5" />
                                  <rect x="2" y="15" width="7" height="7" rx="1.5" />
                                  <rect x="11" y="11" width="3" height="3" rx="0.5" />
                                  <rect x="16" y="16" width="6" height="6" rx="1" />
                                  <rect x="11" y="18" width="3" height="4" rx="0.5" />
                                  <rect x="18" y="11" width="4" height="3" rx="0.5" />
                                </svg>
                              </div>
                            </div>
                          </div>

                          {/* BusinessSahayata & Voice AI Strip */}
                          <div className="mt-3 grid grid-cols-2 gap-2">
                            <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
                              <p className="font-[family-name:var(--font-mono)] text-[9px] uppercase text-slate-400">
                                BusinessSahayata
                              </p>
                              <p className="mt-0.5 text-xs font-bold text-violet-300">
                                Tasks & Ops Routed
                              </p>
                            </div>
                            <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
                              <p className="font-[family-name:var(--font-mono)] text-[9px] uppercase text-slate-400">
                                Voice AI Calls
                              </p>
                              <p className="mt-0.5 text-xs font-bold text-emerald-300">
                                24/7 Active
                              </p>
                            </div>
                          </div>

                          <div className="mt-3 flex items-center justify-between rounded-xl border border-fuchsia-400/20 bg-fuchsia-500/10 px-3 py-2 text-xs">
                            <span className="font-medium text-fuchsia-100">
                              WhatsApp Event Passes &amp; Reminders
                            </span>
                            <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold text-emerald-300">
                              Dispatched ✓
                            </span>
                          </div>
                        </>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Bottom Connected Suite Strip */}
                <div className="border-t border-white/10 bg-[#080d1a] px-4 pb-5 pt-3 sm:px-6 sm:pb-7">
                  <div className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap sm:items-center">
                    {[
                      {
                        name: "BusinessSahayata",
                        href: "/platforms/workflow-approval-management",
                        dot: "#c084fc",
                      },
                      {
                        name: "ToolSahayata",
                        href: "/platforms/toolsahayata",
                        dot: "#fbbf24",
                      },
                      {
                        name: "Gym CRM",
                        href: "/platforms/gym-fitness-management",
                        dot: "#14b8a6",
                      },
                      {
                        name: "Websites",
                        href: "/platforms/websites",
                        dot: "#f472b6",
                      },
                    ].map((app) => (
                      <Link
                        key={app.name}
                        href={app.href}
                        className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-medium text-slate-300 transition-colors hover:border-white/25 hover:bg-white/10 hover:text-white sm:justify-start"
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: app.dot }}
                        />
                        {app.name}
                      </Link>
                    ))}
                  </div>
                  <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      key={`hero-prog-${activeHeroItem.id}`}
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 4, ease: "linear" }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: activeHeroItem.barColor }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Front Overlapping Card: Crisp White Voice AI Co-Pilot */}
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-30 mt-4 flex items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white/95 p-3.5 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.28)] ring-4 ring-indigo-500/10 backdrop-blur-xl sm:absolute sm:-bottom-6 sm:-right-2 sm:mt-0 sm:w-[355px]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${activeHeroItem.accent} text-white shadow-md`}
                >
                  <Mic size={17} />
                </div>
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[9px] font-semibold uppercase tracking-wider text-indigo-600">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                    Voice AI Co-Pilot · Active
                  </p>
                  <p className="truncate text-xs font-bold text-slate-900">
                    {activeHeroItem.prompt}
                  </p>
                </div>
              </div>
              <div className="flex h-6 shrink-0 items-end gap-0.5">
                {[0.5, 0.95, 0.65, 1, 0.7].map((h, i) => (
                  <motion.span
                    key={i}
                    animate={{
                      scaleY: isExecuting ? [0.3, 1, 0.4] : [h * 0.5, h, h * 0.5],
                    }}
                    transition={{
                      duration: 0.8 + i * 0.12,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    style={{ backgroundColor: activeHeroItem.barColor }}
                    className="h-full w-1 origin-bottom rounded-full"
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Angled Horizon Transition into Dark AI Ecosystem */}
        <svg
          aria-hidden
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full sm:h-24"
        >
          <defs>
            <linearGradient id="horizonGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <polygon points="0,84 1440,12 1440,96 0,96" fill="#070913" />
          <line
            x1="0"
            y1="84"
            x2="1440"
            y2="12"
            stroke="url(#horizonGlow)"
            strokeWidth="2"
          />
          <motion.circle
            r="3"
            fill="#22d3ee"
            animate={{
              cx: [0, 1440],
              cy: [84, 12],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </svg>
      </section>

      {/* ==================== FULL-BLEED INTERACTIVE ORBITAL AI HUB ==================== */}
      <section className="relative w-full overflow-hidden bg-[#070913] pb-16 pt-4 text-white sm:pb-24 sm:pt-8">

        {/* Dynamic multi-color ambient glows */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/4 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-[130px] transition-colors duration-700"
          style={{ backgroundColor: activeNode.color }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gradient-to-br from-indigo-500/25 via-violet-500/20 to-cyan-400/25 blur-[120px]"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">
              Connected AI Ecosystem
            </span>
            <h2 className="mt-2.5 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              One neural core powering every platform.
            </h2>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* LEFT: Neuralink-Style Organic Synaptic Constellation (Scaled Cleanly for Mobile) */}
              <div className="relative mx-auto flex h-[375px] w-full max-w-[380px] items-center justify-center sm:h-[480px] sm:max-w-[480px] lg:col-span-6 lg:h-[540px] lg:max-w-[540px]">
                <div className="relative flex h-[540px] w-[540px] shrink-0 scale-[0.68] items-center justify-center sm:scale-[0.88] lg:scale-100">
                {/* Soft Ambient Neural Nebula */}
                <motion.div
                  aria-hidden
                  animate={{ scale: [1, 1.08, 1], opacity: [0.18, 0.3, 0.18] }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute inset-12 rounded-full blur-2xl"
                  style={{
                    background: `radial-gradient(circle, ${activeNode.color}55 0%, transparent 70%)`,
                  }}
                />

                {/* Subtle Floating Neural Particles */}
                {[
                  { x: "18%", y: "22%", d: 0 },
                  { x: "82%", y: "28%", d: 0.8 },
                  { x: "24%", y: "78%", d: 1.4 },
                  { x: "78%", y: "76%", d: 2.1 },
                ].map((pt, i) => (
                  <motion.span
                    key={i}
                    aria-hidden
                    animate={{ opacity: [0.2, 0.9, 0.2], scale: [0.8, 1.3, 0.8] }}
                    transition={{
                      duration: 3.2,
                      delay: pt.d,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    style={{
                      left: pt.x,
                      top: pt.y,
                      backgroundColor: activeNode.color,
                    }}
                    className="pointer-events-none absolute h-1.5 w-1.5 rounded-full blur-[0.5px]"
                  />
                ))}

                {/* Continuously Revolving Constellation (Curved Synapses + Nodes) */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 90,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  {/* Neuralink-Style Curved Synaptic Threads (No Straight Wheel Spokes) */}
                  <svg
                    viewBox="0 0 540 540"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    fill="none"
                  >
                    {/* Organic cross-synapse bezier threads */}
                    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                      const a = HUB_NODES[i];
                      const b = HUB_NODES[(i + 2) % HUB_NODES.length];
                      const r1 = (a.angle * Math.PI) / 180;
                      const r2 = (b.angle * Math.PI) / 180;
                      const radA = i % 2 === 0 ? 210 : 180;
                      const radB = (i + 2) % 2 === 0 ? 210 : 180;
                      const x1 = 270 + Math.cos(r1) * radA;
                      const y1 = 270 + Math.sin(r1) * radA;
                      const x2 = 270 + Math.cos(r2) * radB;
                      const y2 = 270 + Math.sin(r2) * radB;
                      return (
                        <path
                          key={`syn-${i}`}
                          d={`M ${x1} ${y1} Q 270 270 ${x2} ${y2}`}
                          stroke="rgba(255,255,255,0.06)"
                          strokeWidth="0.9"
                        />
                      );
                    })}

                    {/* Curved Glowing Synaptic Path ONLY to Active Node */}
                    {HUB_NODES.map((node, idx) => {
                      if (idx !== activeIndex) return null;
                      const rad = (node.angle * Math.PI) / 180;
                      const radius = idx % 2 === 0 ? 210 : 180;
                      const x2 = 270 + Math.cos(rad) * radius;
                      const y2 = 270 + Math.sin(rad) * radius;
                      const cx = 270 + Math.cos(rad + 0.35) * (radius * 0.55);
                      const cy = 270 + Math.sin(rad + 0.35) * (radius * 0.55);
                      return (
                        <g key={node.id}>
                          <path
                            d={`M 270 270 Q ${cx} ${cy} ${x2} ${y2}`}
                            stroke={node.color}
                            strokeWidth="2.2"
                            strokeDasharray="5 5"
                          />
                          <motion.circle
                            r="4.5"
                            fill={node.color}
                            animate={{
                              cx: [270, cx, x2],
                              cy: [270, cy, y2],
                              opacity: [1, 0.9, 0.2],
                            }}
                            transition={{
                              duration: 1.6,
                              repeat: Infinity,
                              ease: "easeOut",
                            }}
                          />
                        </g>
                      );
                    })}
                  </svg>

                  {/* 8 Interactive Floating Nodes (Varied Radii for Organic Look) */}
                  {HUB_NODES.map((node, idx) => {
                    const Icon = node.icon;
                    const rad = (node.angle * Math.PI) / 180;
                    const radius = idx % 2 === 0 ? 210 : 180;
                    const x = Math.cos(rad) * radius;
                    const y = Math.sin(rad) * radius;
                    const isActive = idx === activeIndex;

                    return (
                      <div
                        key={node.id}
                        style={{
                          transform: `translate(${x}px, ${y}px)`,
                        }}
                        className={`absolute ${isActive ? "z-20" : "z-10"}`}
                      >
                        <motion.button
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          animate={{ rotate: -360 }}
                          transition={{
                            duration: 90,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                          className={`flex flex-col items-center gap-1.5 transition-transform duration-300 ${
                            isActive
                              ? "scale-110"
                              : "opacity-80 hover:scale-105 hover:opacity-100"
                          }`}
                        >
                          <span
                            className={`flex h-12 w-12 items-center justify-center rounded-2xl border backdrop-blur-md transition-all sm:h-16 sm:w-16 ${
                              isActive
                                ? "border-white/70 text-slate-950 shadow-xl"
                                : "hover:scale-105"
                            }`}
                            style={
                              isActive
                                ? {
                                    background: node.gradient,
                                    boxShadow: `0 0 32px ${node.color}`,
                                  }
                                : {
                                    backgroundColor: `${node.color}18`,
                                    borderColor: `${node.color}45`,
                                    color: node.color,
                                  }
                            }
                          >
                            <Icon size={20} />
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold ${
                              isActive
                                ? "bg-white/15 text-white"
                                : "bg-black/40 text-slate-300"
                            }`}
                          >
                            {node.label}
                          </span>
                        </motion.button>
                      </div>
                    );
                  })}
                </motion.div>

                <motion.div
                  animate={{
                    scale: [1, 1.05, 1],
                    opacity: [0.35, 0.75, 0.35],
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute inset-24 rounded-full border border-white/15"
                />

                {/* Breathing AI Core Signal Ripple */}
                <motion.div
                  aria-hidden
                  animate={{ scale: [1, 1.45], opacity: [0.45, 0] }}
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                  style={{ borderColor: activeNode.color }}
                  className="pointer-events-none absolute h-36 w-36 rounded-full border"
                />

                {/* Center AI Hub Core with Rotating Gradient Halo */}
                <div className="relative z-10 flex h-36 w-36 items-center justify-center rounded-full p-[2px]">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 14,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    aria-hidden
                    className="absolute inset-0 rounded-full opacity-80"
                    style={{
                      background: `conic-gradient(from 0deg, transparent 0%, ${activeNode.color} 35%, transparent 70%)`,
                    }}
                  />
                  <div className="relative flex h-full w-full flex-col items-center justify-center rounded-full bg-[#090d1a] text-center shadow-2xl">
                    <Zap
                      size={24}
                      style={{ color: activeNode.color }}
                      className="transition-colors duration-300"
                    />
                    <span className="mt-1 font-[family-name:var(--font-heading)] text-sm font-bold tracking-tight text-white">
                      TechSahayata
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-slate-400">
                      AI Core
                    </span>
                  </div>
                </div>
              </div>
              </div>

              {/* RIGHT: Active Product Details Panel */}
              <div className="lg:col-span-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeNode.id}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.25 }}
                    style={{
                      boxShadow: `0 20px 60px -24px ${activeNode.color}40`,
                    }}
                    className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-xl sm:p-8"
                  >
                    <div
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-[2px] opacity-80"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${activeNode.color}, transparent)`,
                      }}
                    />

                    <div className="mb-3 flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] tracking-widest text-slate-500">
                      <span>SYS.NODE // 0{activeIndex + 1}</span>
                      <span>SYNAPTIC LINK · ACTIVE</span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-slate-950"
                        style={{ backgroundColor: activeNode.color }}
                      >
                        <ActiveIcon size={12} />
                        {activeNode.category}
                      </span>

                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveIndex(
                              (prev) =>
                                (prev - 1 + HUB_NODES.length) % HUB_NODES.length
                            );
                          }}
                          aria-label="Previous platform"
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xs text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
                        >
                          ←
                        </button>
                        <span className="whitespace-nowrap font-[family-name:var(--font-mono)] text-xs text-slate-400">
                          {activeIndex + 1} / {HUB_NODES.length}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveIndex(
                              (prev) => (prev + 1) % HUB_NODES.length
                            );
                          }}
                          aria-label="Next platform"
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xs text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
                        >
                          →
                        </button>
                      </div>
                    </div>

                    <h2 className="mt-5 font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {activeNode.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {activeNode.desc}
                    </p>

                    <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
                      {activeNode.metrics.map((m) => (
                        <div
                          key={m.k}
                          className="rounded-xl border border-white/10 bg-black/40 p-2.5 transition-colors hover:border-white/20 sm:p-3.5"
                        >
                          <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase text-slate-400">
                            {m.k}
                          </p>
                          <p
                            className="mt-1 font-[family-name:var(--font-heading)] text-sm font-bold sm:text-base"
                            style={{ color: activeNode.color }}
                          >
                            {m.v}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                      <Link
                        href={activeNode.href}
                        className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.03]"
                        style={{ background: activeNode.gradient }}
                      >
                        Explore {activeNode.label}
                        <ArrowUpRight size={15} />
                      </Link>
                      <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[11px] text-slate-400">
                        <span
                          className="h-1.5 w-1.5 animate-pulse rounded-full"
                          style={{ backgroundColor: activeNode.color }}
                        />
                        Auto-cycling
                      </span>
                    </div>

                    <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        key={`prog-${activeNode.id}`}
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 4.5, ease: "linear" }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: activeNode.color }}
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
      </section>
    </div>
  );
}
