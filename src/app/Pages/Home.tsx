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
  BarChart3,
  BookOpen,
  Building2,
  Calendar,
  CalendarDays,
  Check,
  CheckCircle2,
  CreditCard,
  Dumbbell,
  FileCheck2,
  Fingerprint,
  GitBranch,
  Globe,
  GraduationCap,
  Landmark,
  Layers,
  MessageCircle,
  Mic,
  Plane,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import Header from "../components/Header";
import {
  PORTFOLIO_CATEGORIES,
  PRODUCT_PORTFOLIO,
  type PortfolioCategory,
  type PortfolioProduct,
} from "../platforms/productsData";

const ICON_MAP: Record<PortfolioProduct["iconName"], LucideIcon> = {
  ShoppingBag,
  GraduationCap,
  Building2,
  GitBranch,
  Plane,
  Wrench,
  Stethoscope,
  Landmark,
  CalendarDays,
  Users,
  BookOpen,
  Dumbbell,
};

const TICKER_ITEMS = [
  "HRMS Portal",
  "AI Face Verification",
  "School Management",
  "Travel CRM",
  "Dental Management",
  "Gym & Fitness",
  "BusinessSahayata",
  "ToolSahayata",
  "Event Management",
  "FX Treasury",
  "E-Commerce",
  "LMS",
  "Baethak Events",
  "Custom Websites",
];

const IMPACT_STATS = [
  {
    val: "11+",
    label: "Enterprise Products",
    bar: "92%",
    accent: "from-blue-600 to-cyan-400",
  },
  {
    val: "99.4%",
    label: "AI OCR Accuracy",
    bar: "99%",
    accent: "from-indigo-600 to-violet-500",
  },
  {
    val: "10x",
    label: "Faster Workflows",
    bar: "88%",
    accent: "from-cyan-500 to-emerald-400",
  },
  {
    val: "24/7",
    label: "Cloud Reliability",
    bar: "100%",
    accent: "from-violet-600 to-fuchsia-500",
  },
];

const PIPELINE_STEPS = [
  {
    step: "01",
    title: "Capture & Connect",
    subtitle: "Forms, PDFs, Leads & Existing Data",
    desc: "Ingest student records, vendor KYC, travel inquiries, or patient files from web portals, WhatsApp, and spreadsheets.",
    tags: ["Web Portals", "PDF & Scans", "WhatsApp & Email"],
  },
  {
    step: "02",
    title: "AI & Smart Routing",
    subtitle: "OCR, Validations & Multi-Level Logic",
    desc: "Verify documents automatically, run attendance/payroll rules, and route approvals to the right team without manual chasing.",
    tags: ["AI OCR Engine", "Policy Rules", "Role-Based Routing"],
  },
  {
    step: "03",
    title: "Live Action & Insights",
    subtitle: "Dashboards, Receipts, Sync & Alerts",
    desc: "Deliver instant quotes, payslips, fee receipts, ERP updates, and real-time analytics across web and mobile.",
    tags: ["Live Dashboards", "Instant Receipts", "Cloud APIs"],
  },
];

const INTEGRATIONS = [
  {
    name: "WhatsApp Business",
    category: "Messaging & Alerts",
    desc: "Automated travel quotes, fee reminders & clinic appointment alerts",
    badge: "Connected",
    liveAction: "Sending Bali 6N/7D quote & fee receipt on WhatsApp",
    color: "#22c55e",
    icon: MessageCircle,
  },
  {
    name: "Voice AI Agents",
    category: "Conversational AI",
    desc: "Multilingual AI voice calls for fee reminders, bookings & lead qualification",
    badge: "24/7 Voice",
    liveAction: "Confirming clinic appointment & fee reminder call",
    color: "#6366f1",
    icon: Mic,
  },
  {
    name: "UPI & Payment Gateways",
    category: "Billing & Receipts",
    desc: "Instant school fees, gym memberships & automated digital receipts",
    badge: "Instant",
    liveAction: "School fee & gym membership receipt generated",
    color: "#3b82f6",
    icon: CreditCard,
  },
  {
    name: "Google Workspace & Calendar",
    category: "Scheduling & Sync",
    desc: "Sync school timetables, dental chairs & team meetings effortlessly",
    badge: "Synced",
    liveAction: "Dental chair & class timetable synced in real time",
    color: "#06b6d4",
    icon: Calendar,
  },
  {
    name: "Face Verification & Biometrics",
    category: "Vision AI & Attendance",
    desc: "Real-time AI face check-ins, liveness detection, gym access & payroll sync",
    badge: "Face AI",
    liveAction: "Face verified · 248 staff check-ins synced with payroll",
    color: "#f59e0b",
    icon: Fingerprint,
  },
  {
    name: "Live Analytics & Reports",
    category: "Insights & Growth",
    desc: "Real-time revenue, attendance & conversion dashboards in one place",
    badge: "Live",
    liveAction: "Daily revenue & attendance dashboard updated",
    color: "#ec4899",
    icon: BarChart3,
  },
  {
    name: "Automated PDF & Email Engine",
    category: "Documents & Dispatch",
    desc: "Generate & email payslips, fee receipts, itineraries & reports instantly",
    badge: "Auto-Send",
    liveAction: "Generated & emailed monthly payslips and fee receipts",
    color: "#8b5cf6",
    icon: FileCheck2,
  },
  {
    name: "Role-Based Security & Cloud",
    category: "Security & Scale",
    desc: "Granular staff permissions, encrypted backups & 99.9% cloud uptime",
    badge: "Encrypted",
    liveAction: "Encrypted cloud backup & role permissions verified",
    color: "#0ea5e9",
    icon: ShieldCheck,
  },
];

const TOPIC_BLUEPRINTS = [
  {
    name: "HRMS Portal",
    href: "/platforms/hrms-portal",
    stack: "Next.js · Face AI · RBAC",
    summary: "Employee lifecycle, AI face attendance, leave tracking & automated payroll engine.",
    highlights: ["AI Face Verification", "Automated Payslip Pipeline"],
  },
  {
    name: "School Management",
    href: "/platforms/school-management-system",
    stack: "ERP Core · Fee Ledger · Timetables",
    summary: "Unified academic system for admissions, timetables, exams & fee receipts.",
    highlights: ["Student & Parent Portal", "Automated Fee Reminders"],
  },
  {
    name: "Travel CRM",
    href: "/platforms/travel-management-crm",
    stack: "Lead Pipeline · PDF Builder · WhatsApp",
    summary: "DMC & travel agency CRM for itinerary quoting, bookings & vendor vouchers.",
    highlights: ["Instant PDF Itineraries", "1-Click WhatsApp Dispatch"],
  },
  {
    name: "Dental Suite",
    href: "/platforms/dental-management-system",
    stack: "EMR · Multi-Chair · Billing",
    summary: "Clinic management for patient charts, treatment plans & chair scheduling.",
    highlights: ["Digital Dental Charting", "Appointment & Billing Sync"],
  },
  {
    name: "Gym Management",
    href: "/platforms/gym-fitness-management",
    stack: "Face & QR Check-In · Alerts",
    summary: "Fitness studio platform for memberships, trainer slots & renewal alerts.",
    highlights: ["Face & QR Access", "Auto-Renewal Reminders"],
  },
  {
    name: "BusinessSahayata",
    href: "/platforms/workflow-approval-management",
    stack: "Routing Engine · Audit Logs · SLAs",
    summary: "Configurable multi-tier operations & department request routing system.",
    highlights: ["Conditional Routing Rules", "Complete Audit Trail"],
  },
  {
    name: "ToolSahayata",
    href: "/platforms/toolsahayata",
    stack: "Browser Utilities · PDF Engine · QR",
    summary: "Fast browser-native document utilities, PDF tools & custom QR generators.",
    highlights: ["Zero-Latency PDF Tools", "Smart QR & Utility Suite"],
  },
  {
    name: "Event Management",
    href: "/platforms/baethak",
    stack: "Baethak · Ticketing · Check-In",
    summary: "Event discovery, attendee passes, online registrations & live join links.",
    highlights: ["QR Pass Generation", "Live Registration Tracking"],
  },
  {
    name: "Custom Website",
    href: "/platforms/websites",
    stack: "Next.js · Tailwind · Framer Motion",
    summary: "High-craft interactive web apps & brand sites across multiple industries.",
    highlights: ["Responsive 3D Motion", "Performance & SEO Tuned"],
  },
];

const QUICK_DEMO_TOPICS = TOPIC_BLUEPRINTS.map((t) => t.name);

const FAQS = [
  {
    q: "What systems are featured in TechSahayata?",
    a: "A unified collection of full-stack cloud platforms—spanning HRMS & Payroll, School & Dental ERP, Travel CRM, Gym Management, Baethak Events, BusinessSahayata, and ToolSahayata.",
  },
  {
    q: "How are Voice AI and Face Verification used?",
    a: "Attendance and access modules use AI Face Verification with liveness detection for touchless check-ins, while conversational Voice AI handles automated reminders and booking confirmations.",
  },
  {
    q: "What's inside the Web & UI Showcase?",
    a: "Alongside full-stack cloud platforms, the showcase features responsive Next.js websites, interactive dashboards, and modern UI systems built across Health, EdTech, Travel, and SaaS.",
  },
  {
    q: "How are these platforms architected?",
    a: "Every project is engineered with clean modular code, role-based access control, automated PDF & WhatsApp pipelines, and real-time analytics dashboards.",
  },
  {
    q: "How are security, access, and cloud sync handled?",
    a: "Each system implements role-based access control (RBAC), encrypted cloud storage, automated backups, and sub-second API sync across modules.",
  },
];

function InteractiveProductCard({
  product,
  index,
}: {
  product: PortfolioProduct;
  index: number;
}) {
  const Icon = ICON_MAP[product.iconName] ?? Building2;
  const cardRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);

  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${mx}px ${my}px, rgba(99, 102, 241, 0.12), transparent 68%)`;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.2) }}
      whileHover={{ y: -6 }}
      onPointerMove={onMove}
      onPointerLeave={() => {
        mx.set(-300);
        my.set(-300);
      }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_10px_30px_-12px_rgba(15,23,42,0.08)] transition-all duration-300 hover:border-indigo-300 hover:shadow-[0_24px_50px_-12px_rgba(79,70,229,0.2)]"
    >
      {/* Interactive Cursor Spotlight */}
      <motion.div
        aria-hidden
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Top Gradient Accent Bar */}
      <div
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${product.accentGradient} opacity-80 transition-opacity group-hover:opacity-100`}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3 pt-1">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${product.accentGradient} text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
          >
            <Icon size={21} strokeWidth={1.9} />
          </div>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-slate-600">
            {product.category}
          </span>
        </div>

        <h3 className="mt-5 font-[family-name:var(--font-heading)] text-xl font-bold tracking-tight text-slate-950 transition-colors group-hover:text-indigo-950">
          {product.name}
        </h3>
        <p className="mt-1 text-xs font-semibold text-indigo-600">
          {product.subtitle}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {product.description}
        </p>

        <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">
          {product.features.slice(0, 3).map((feat) => (
            <div
              key={feat}
              className="flex items-center gap-2 text-xs text-slate-700"
            >
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <Check size={11} strokeWidth={2.7} />
              </span>
              <span className="truncate">{feat}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="truncate font-[family-name:var(--font-mono)] text-[11px] text-slate-500">
          For {product.idealFor[0]}
        </span>
        <Link
          href={product.route}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-slate-950 px-4 py-1.5 text-xs font-semibold text-white transition-all group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-indigo-600"
        >
          Explore
          <ArrowRight
            size={13}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </motion.div>
  );
}

function ShowcaseCard({
  product,
  index,
}: {
  product: PortfolioProduct;
  index: number;
}) {
  const Icon = ICON_MAP[product.iconName] ?? Building2;
  const cardRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);
  const rx = useSpring(0, { stiffness: 220, damping: 20 });
  const ry = useSpring(0, { stiffness: 220, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mx}px ${my}px, rgba(99, 102, 241, 0.14), transparent 70%)`;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    mx.set(x);
    my.set(y);
    ry.set((x / r.width - 0.5) * 9);
    rx.set(-(y / r.height - 0.5) * 9);
  };

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.25, delay: index * 0.04 }}
      whileHover={{ y: -6 }}
      onPointerMove={onMove}
      onPointerLeave={() => {
        mx.set(-300);
        my.set(-300);
        rx.set(0);
        ry.set(0);
      }}
      style={{
        rotateX: rx,
        rotateY: ry,
        transformPerspective: 900,
      }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_10px_30px_-12px_rgba(15,23,42,0.07)] transition-shadow duration-300 hover:border-indigo-300 hover:shadow-[0_24px_50px_-12px_rgba(79,70,229,0.2)]"
    >
      <motion.div
        aria-hidden
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div
        aria-hidden
        className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${product.accentGradient} opacity-[0.09] blur-2xl transition-opacity duration-300 group-hover:opacity-20`}
      />
      <div
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${product.accentGradient} opacity-85 transition-opacity group-hover:opacity-100`}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3 pt-1">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${product.accentGradient} text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
          >
            <Icon size={21} />
          </div>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-slate-600">
            {product.category}
          </span>
        </div>

        <h3 className="mt-5 font-[family-name:var(--font-heading)] text-xl font-bold tracking-tight text-slate-950">
          {product.name}
        </h3>
        <p className="mt-1 text-xs font-semibold text-indigo-600">
          {product.subtitle}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {product.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.features.slice(0, 2).map((feat) => (
            <span
              key={feat}
              className="inline-flex items-center gap-1 rounded-full border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700"
            >
              <Check size={11} className="text-emerald-600" />
              {feat}
            </span>
          ))}
        </div>

        {/* Mini Live Activity / Status Widget */}
        <div className="mt-4 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-[family-name:var(--font-mono)] text-slate-500">
              {product.idealFor[0]}
            </span>
            <span className="inline-flex items-center gap-1 font-[family-name:var(--font-mono)] font-semibold text-emerald-600">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              Cloud Ready
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
            <motion.div
              initial={{ width: "25%" }}
              whileInView={{ width: `${78 + ((index * 7) % 20)}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: index * 0.06 }}
              className={`h-full rounded-full bg-gradient-to-r ${product.accentGradient}`}
            />
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="font-[family-name:var(--font-mono)] text-[11px] text-slate-500">
          {product.idealFor[0]}
        </span>
        <Link
          href={product.route}
          className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-4 py-1.5 text-xs font-semibold text-white transition-all group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-indigo-600"
        >
          Explore <ArrowRight size={13} />
        </Link>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | PortfolioCategory
  >("All");
  const [activeSlug, setActiveSlug] = useState<string>(
    PRODUCT_PORTFOLIO[0]?.slug ?? "hrms-portal"
  );
  const [activeIntegrationIdx, setActiveIntegrationIdx] = useState<number>(1);
  const [integrationPaused, setIntegrationPaused] = useState<boolean>(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqMx = useMotionValue(-300);
  const faqMy = useMotionValue(-300);
  const faqRx = useSpring(0, { stiffness: 160, damping: 22 });
  const faqRy = useSpring(0, { stiffness: 160, damping: 22 });
  const faqGlow = useMotionTemplate`radial-gradient(360px circle at ${faqMx}px ${faqMy}px, rgba(99, 102, 241, 0.16), transparent 65%)`;

  useEffect(() => {
    if (integrationPaused) return;
    const t = setInterval(() => {
      setActiveIntegrationIdx((prev) => (prev + 1) % INTEGRATIONS.length);
    }, 4000);
    return () => clearInterval(t);
  }, [integrationPaused]);

  const activeIntegration =
    INTEGRATIONS[activeIntegrationIdx] ?? INTEGRATIONS[0];
  const ActiveIntegrationIcon = activeIntegration.icon;

  const allItems: PortfolioProduct[] = [
    ...PRODUCT_PORTFOLIO.filter((p) => p.slug !== "vendorflow"),
    {
      slug: "gym-management",
      name: "Gym & Fitness Management",
      subtitle: "Memberships, attendance, trainers & renewals",
      category: "Healthcare & Edu",
      description:
        "Complete gym and fitness studio platform for member subscriptions, QR/biometric check-ins, trainer schedules, and automated renewal alerts.",
      route: "/platforms",
      iconName: "Users",
      accentGradient: "from-teal-500 to-emerald-500",
      features: [
        "Membership & renewal tracking",
        "QR & biometric attendance",
        "Trainer & batch scheduling",
        "Automated fee reminders",
      ],
      idealFor: ["Gyms & Fitness Clubs", "Yoga Studios", "Wellness Centers"],
    },
    {
      slug: "custom-websites",
      name: "Custom Websites & Web Apps",
      subtitle: "Bespoke Next.js, SaaS & brand experiences",
      category: "Enterprise & Ops",
      description:
        "High-converting websites and custom web applications engineered for SaaS, Health, EdTech, Travel, and Real Estate.",
      route: "/platforms/websites",
      iconName: "BookOpen",
      accentGradient: "from-blue-500 to-cyan-400",
      features: [
        "Animated modern UI/UX",
        "Sub-second cloud performance",
        "AI & API integrations",
        "SEO & conversion architecture",
      ],
      idealFor: ["Growing Brands", "SaaS Startups", "Enterprises"],
    },
  ];

  const filteredProducts =
    selectedCategory === "All"
      ? allItems
      : allItems.filter((p) => p.category === selectedCategory);

  const activeProduct =
    filteredProducts.find((p) => p.slug === activeSlug) ??
    filteredProducts[0] ??
    allItems[0];

  const ActiveIcon = ICON_MAP[activeProduct.iconName] ?? Building2;

  return (
    <main className="home-page w-full overflow-x-clip bg-white text-slate-950">
      {/* 1. Animated Light Hero + Orbital AI Hub + 3D Tilt Pillars */}
      <Header />

      {/* 2. Kinetic Product Marquee */}
      <div className="overflow-hidden border-y border-slate-800 bg-slate-950 py-3.5 text-white">
        <div className="marquee-track flex items-center gap-8 whitespace-nowrap">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8">
              <span className="font-[family-name:var(--font-mono)] text-xs font-medium uppercase tracking-widest text-slate-300">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            </div>
          ))}
        </div>
      </div>

      {/* 3. Connected Integrations & Voice AI Hub */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50/70 via-white to-white pb-10 pt-10 sm:pb-12 sm:pt-12">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:48px_48px] opacity-35"
        />
        {/* Soft Radiant Aura behind Integration Matrix */}
        <div
          aria-hidden
          className="pointer-events-none absolute right-[5%] top-1/2 h-[440px] w-[540px] -translate-y-1/2 rounded-full bg-gradient-to-tr from-blue-500/15 via-violet-500/15 to-cyan-400/15 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Copy (Flush with top of right cards) */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3.5 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-indigo-700 shadow-xs">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-indigo-600" />
                System Integrations
              </span>
              <h2 className="mt-4 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl lg:leading-[1.08]">
                Built to connect with{" "}
                <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
                  modern APIs &amp; tools.
                </span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Each project explores real-world workflows—linking payments,
                WhatsApp alerts, Voice AI, and live analytics into clean,
                unified dashboards.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/platforms"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-950/15 transition-transform hover:-translate-y-0.5"
                >
                  Explore All Platforms
                  <ArrowUpRight size={15} />
                </Link>
                <Link
                  href="/platforms/websites"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-xs transition-all hover:-translate-y-0.5 hover:border-indigo-400"
                >
                  Websites Portfolio
                </Link>
              </div>

              {/* Interactive Dark-Glass Live Integration Equalizer Preview */}
              <div className="mt-6 overflow-hidden rounded-2xl border border-slate-800 bg-[#070913] p-4 text-white shadow-xl shadow-slate-950/15">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIntegration.name}
                    initial={{ opacity: 0.4, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0.4, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-md"
                        style={{
                          backgroundColor: activeIntegration.color,
                          boxShadow: `0 0 20px -4px ${activeIntegration.color}`,
                        }}
                      >
                        <ActiveIntegrationIcon size={17} />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-white">
                          {activeIntegration.name}{" "}
                          <span
                            className="ml-1 font-[family-name:var(--font-mono)] text-[10px]"
                            style={{ color: activeIntegration.color }}
                          >
                            · {activeIntegration.badge}
                          </span>
                        </p>
                        <p className="mt-0.5 font-[family-name:var(--font-mono)] text-[11px] text-slate-300">
                          {activeIntegration.liveAction}
                        </p>
                      </div>
                    </div>
                    <div className="flex h-7 shrink-0 items-center gap-1">
                      {[40, 85, 55, 100, 65, 90, 45].map((h, i) => (
                        <motion.span
                          key={i}
                          animate={{
                            height: [`${h * 0.35}%`, `${h}%`, `${h * 0.45}%`],
                          }}
                          transition={{
                            duration: 1.2,
                            delay: i * 0.1,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          style={{ backgroundColor: activeIntegration.color }}
                          className="w-1 rounded-full"
                        />
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Balanced Metrics Row below Equalizer */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  { val: "< 90ms", label: "Real-Time Sync" },
                  { val: "24/7", label: "Voice & Alerts" },
                  { val: "99.9%", label: "Cloud Uptime" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-slate-200/90 bg-white/90 p-3.5 text-center shadow-xs"
                  >
                    <p className="font-[family-name:var(--font-heading)] text-lg font-bold text-slate-950">
                      {stat.val}
                    </p>
                    <p className="mt-0.5 font-[family-name:var(--font-mono)] text-[10px] text-slate-500">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Unified API Layer Card (Balances Left & Right Column Heights) */}
              <div className="mt-4 rounded-2xl border border-indigo-200/70 bg-gradient-to-br from-indigo-50/60 via-white to-cyan-50/50 p-4 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-indigo-700">
                    Unified Cloud Layer
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-emerald-600">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                    Connected
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Every module shares one event pipeline—syncing Face AI, Voice
                  calls, WhatsApp alerts, and PDF reports automatically.
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {[
                    "HRMS · Face AI",
                    "School & Dental",
                    "Travel CRM",
                    "Baethak Events",
                    "Gym CRM",
                  ].map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-slate-200/80 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-700"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Interactive Tinted Integration Matrix */}
            <div
              onMouseEnter={() => setIntegrationPaused(true)}
              onMouseLeave={() => setIntegrationPaused(false)}
              className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7"
            >
              {INTEGRATIONS.map((item, idx) => {
                const IntIcon = item.icon;
                const isActive = idx === activeIntegrationIdx;
                return (
                  <motion.div
                    key={item.name}
                    onClick={() => setActiveIntegrationIdx(idx)}
                    onMouseEnter={() => setActiveIntegrationIdx(idx)}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ duration: 0.35, delay: idx * 0.06 }}
                    whileHover={{ y: -5 }}
                    style={{
                      background: `linear-gradient(135deg, ${item.color}${isActive ? "22" : "10"} 0%, rgba(255,255,255,0.97) 55%)`,
                      borderColor: isActive ? item.color : undefined,
                      boxShadow: isActive
                        ? `0 20px 45px -12px ${item.color}45`
                        : undefined,
                    }}
                    className={`group relative cursor-pointer overflow-hidden rounded-3xl border p-4.5 backdrop-blur-md transition-all duration-300 sm:p-5 ${
                      isActive
                        ? "scale-[1.01]"
                        : "border-slate-200/90 shadow-[0_10px_30px_-14px_rgba(15,23,42,0.08)] hover:border-slate-300"
                    }`}
                  >
                    {/* Colored Top Accent Line */}
                    <div
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-[3px] opacity-80 transition-opacity group-hover:opacity-100"
                      style={{ backgroundColor: item.color }}
                    />

                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="flex h-10 w-10 items-center justify-center rounded-2xl text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                          style={{
                            backgroundColor: item.color,
                            boxShadow: `0 8px 20px -6px ${item.color}80`,
                          }}
                        >
                          <IntIcon size={18} />
                        </span>
                        <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                          {item.category}
                        </span>
                      </div>
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold"
                        style={{
                          backgroundColor: `${item.color}18`,
                          color: item.color,
                        }}
                      >
                        <span
                          className="h-1.5 w-1.5 animate-pulse rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="mt-4 font-[family-name:var(--font-heading)] text-lg font-bold text-slate-950">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {item.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Live Animated Capability Previews (GIF-Style Motion) */}
      <section className="relative overflow-hidden bg-[#060813] text-white">
        {/* Top Angled Glowing Horizon (Bridges Light Integrations into Dark Previews) */}
        <div className="relative w-full bg-white">
          <svg
            aria-hidden
            viewBox="0 0 1440 72"
            preserveAspectRatio="none"
            className="block h-10 w-full sm:h-16"
          >
            <defs>
              <linearGradient
                id="previewTopHorizon"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <polygon points="0,60 1440,10 1440,72 0,72" fill="#060813" />
            <line
              x1="0"
              y1="60"
              x2="1440"
              y2="10"
              stroke="url(#previewTopHorizon)"
              strokeWidth="2"
            />
          </svg>
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:48px_48px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-indigo-500/15 via-cyan-500/15 to-violet-500/15 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 pb-8 pt-6 sm:px-6 sm:pb-10 sm:pt-8 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
                Live Module Previews
              </span>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                Core capabilities in{" "}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                  live motion.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-slate-400 sm:text-sm">
              Real-time interactive previews of Face Verification, Voice AI,
              Automated PDFs, and Biometric Sync.
            </p>
          </div>

          {/* 2x2 Wide Live Demo Grid (All 4 Visible Simultaneously) */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* 1. AI Face Verification Live Preview */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-white/[0.035] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-white/[0.055]">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-80"
              />
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                    Vision AI · 01
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/15 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-cyan-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
                    Liveness Verified
                  </span>
                </div>

                {/* Wide Split Face Scanner + Live Telemetry */}
                <div className="mt-4 grid grid-cols-12 gap-3 rounded-2xl border border-cyan-400/20 bg-[#050814] p-4">
                  <div className="relative col-span-5 flex h-36 items-center justify-center overflow-hidden rounded-xl border border-cyan-400/20 bg-[#080e20]">
                    <span className="absolute left-2.5 top-2.5 h-3 w-3 border-l-2 border-t-2 border-cyan-400" />
                    <span className="absolute right-2.5 top-2.5 h-3 w-3 border-r-2 border-t-2 border-cyan-400" />
                    <span className="absolute bottom-2.5 left-2.5 h-3 w-3 border-b-2 border-l-2 border-cyan-400" />
                    <span className="absolute bottom-2.5 right-2.5 h-3 w-3 border-b-2 border-r-2 border-cyan-400" />

                    <svg
                      viewBox="0 0 64 64"
                      className="h-16 w-16 text-cyan-300/80"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <circle cx="32" cy="26" r="12" />
                      <path
                        d="M14 54c2-10 10-14 18-14s16 4 18 14"
                        strokeLinecap="round"
                      />
                      <circle cx="27" cy="24" r="1.5" fill="#22d3ee" />
                      <circle cx="37" cy="24" r="1.5" fill="#22d3ee" />
                      <circle cx="32" cy="29" r="1.1" fill="#22d3ee" />
                    </svg>

                    <motion.div
                      animate={{ top: ["10%", "86%", "10%"] }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute inset-x-3 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_14px_#22d3ee]"
                    />
                  </div>

                  <div className="col-span-7 flex flex-col justify-between py-0.5">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-400">Face Match</span>
                        <span className="font-[family-name:var(--font-mono)] font-bold text-cyan-300">
                          99.4%
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          animate={{ width: ["30%", "99.4%", "99.4%", "30%"] }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-400"
                        />
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-400">Anti-Spoof</span>
                        <span className="font-[family-name:var(--font-mono)] font-bold text-emerald-300">
                          Passed ✓
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between rounded-lg border border-cyan-400/20 bg-cyan-500/10 px-2.5 py-1.5 text-[10px]">
                      <span className="text-cyan-200">Check-In Logged</span>
                      <span className="font-[family-name:var(--font-mono)] font-semibold text-white">
                        09:02 AM
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-white">
                    AI Face Verification
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Touchless staff &amp; member check-ins with liveness detection.
                  </p>
                </div>
                <Link
                  href="/platforms/hrms-portal"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-cyan-300 transition-colors hover:bg-cyan-500/20"
                >
                  Open <ArrowUpRight size={12} />
                </Link>
              </div>
            </div>

            {/* 2. Voice AI Agent Live Preview */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-white/[0.035] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/50 hover:bg-white/[0.055]">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-violet-500 to-transparent opacity-80"
              />
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-violet-300">
                    Voice AI · 02
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/15 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-violet-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-400" />
                    24/7 Active Call
                  </span>
                </div>

                {/* Wide Voice Orb + 14-Bar Equalizer + Live Transcript */}
                <div className="mt-4 flex h-[178px] flex-col justify-between rounded-2xl border border-violet-400/20 bg-[#050814] p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="relative flex items-center justify-center">
                      <motion.span
                        animate={{ scale: [1, 1.65], opacity: [0.55, 0] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeOut",
                        }}
                        className="absolute h-10 w-10 rounded-full border border-violet-400"
                      />
                      <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-[0_0_24px_rgba(168,85,247,0.65)]">
                        <Mic size={17} />
                      </span>
                    </div>

                    <div className="flex h-10 flex-1 items-center justify-center gap-1.5">
                      {[
                        0.35, 0.7, 0.5, 0.95, 0.6, 1, 0.8, 0.45, 0.9, 0.65,
                        0.85, 0.5, 0.75, 0.4,
                      ].map((h, i) => (
                        <motion.span
                          key={i}
                          animate={{ scaleY: [h * 0.3, h, h * 0.4] }}
                          transition={{
                            duration: 0.85 + (i % 5) * 0.12,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="h-full w-1.5 origin-center rounded-full bg-gradient-to-t from-violet-500 to-fuchsia-400"
                        />
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="rounded-xl border border-violet-400/20 bg-violet-500/10 px-3 py-1.5 text-[11px] text-violet-100">
                      <span className="font-semibold text-violet-300">
                        AI Agent:
                      </span>{" "}
                      &ldquo;Confirming 4 PM appointment &amp; fee receipt.&rdquo;
                    </div>
                    <div className="flex items-center justify-between px-1 font-[family-name:var(--font-mono)] text-[10px]">
                      <span className="text-slate-400">Multilingual Voice</span>
                      <span className="text-emerald-300">Slot Confirmed ✓</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-white">
                    Voice AI Agent
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Automated calls for reminders, bookings &amp; follow-ups.
                  </p>
                </div>
                <Link
                  href="/platforms/school-management-system"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-violet-300 transition-colors hover:bg-violet-500/20"
                >
                  Open <ArrowUpRight size={12} />
                </Link>
              </div>
            </div>

            {/* 3. Automatic PDF & Dispatch Preview */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-white/[0.035] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/50 hover:bg-white/[0.055]">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-80"
              />
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-blue-300">
                    Auto Dispatch · 03
                  </span>
                  <span className="rounded-full bg-blue-500/15 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-blue-300">
                    &lt; 1.8s Build
                  </span>
                </div>

                {/* Wide PDF Builder + WhatsApp Delivery Flow */}
                <div className="mt-4 grid grid-cols-12 gap-3 rounded-2xl border border-blue-400/20 bg-[#050814] p-4">
                  <div className="col-span-6 flex h-36 flex-col justify-between rounded-xl border border-white/10 bg-white/[0.04] p-3">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-300">
                        <FileCheck2 size={13} />
                        Invoice_248.pdf
                      </span>
                      <span className="rounded bg-blue-500/20 px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[8px] text-blue-200">
                        PDF
                      </span>
                    </div>
                    <div className="space-y-2">
                      {[100, 72, 90, 58].map((w, i) => (
                        <div
                          key={i}
                          className="h-1.5 w-full overflow-hidden rounded-full bg-white/10"
                        >
                          <motion.div
                            animate={{
                              width: ["12%", `${w}%`, `${w}%`, "12%"],
                            }}
                            transition={{
                              duration: 2.8,
                              delay: i * 0.2,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                          />
                        </div>
                      ))}
                    </div>
                    <span className="font-[family-name:var(--font-mono)] text-[9px] text-slate-400">
                      Auto-Formatted
                    </span>
                  </div>

                  <div className="col-span-6 flex flex-col justify-between py-0.5">
                    <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/10 p-2.5">
                      <p className="font-[family-name:var(--font-mono)] text-[9px] uppercase text-emerald-300">
                        WhatsApp
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-white">
                        Delivered ✓
                      </p>
                    </div>
                    <div className="rounded-xl border border-blue-400/20 bg-blue-500/10 p-2.5">
                      <p className="font-[family-name:var(--font-mono)] text-[9px] uppercase text-blue-300">
                        Email Copy
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-white">
                        Sent Instantly
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-white">
                    Automatic PDF Engine
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Generates &amp; dispatches payslips, receipts &amp; itineraries.
                  </p>
                </div>
                <Link
                  href="/platforms/travel-management-crm"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-blue-300 transition-colors hover:bg-blue-500/20"
                >
                  Open <ArrowUpRight size={12} />
                </Link>
              </div>
            </div>

            {/* 4. Biometric & Attendance Sync Preview */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-white/[0.035] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/50 hover:bg-white/[0.055]">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent opacity-80"
              />
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                    Biometric Sync · 04
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    Real-Time
                  </span>
                </div>

                {/* Wide Fingerprint Ripple + Live Attendance Feed */}
                <div className="mt-4 grid grid-cols-12 gap-3 rounded-2xl border border-emerald-400/20 bg-[#050814] p-4">
                  <div className="relative col-span-5 flex h-36 items-center justify-center overflow-hidden rounded-xl border border-emerald-400/20 bg-[#071510]">
                    {[0, 1].map((ring) => (
                      <motion.span
                        key={ring}
                        animate={{ scale: [0.65, 1.85], opacity: [0.55, 0] }}
                        transition={{
                          duration: 2.2,
                          delay: ring * 1.1,
                          repeat: Infinity,
                          ease: "easeOut",
                        }}
                        className="pointer-events-none absolute h-14 w-14 rounded-full border border-emerald-400/60"
                      />
                    ))}
                    <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300 shadow-[0_0_24px_rgba(16,185,129,0.4)]">
                      <Fingerprint size={24} />
                    </span>
                  </div>

                  <div className="col-span-7 flex flex-col justify-between py-0.5">
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
                      <p className="font-[family-name:var(--font-mono)] text-[9px] uppercase text-slate-400">
                        Staff &amp; Gym Access
                      </p>
                      <p className="mt-0.5 font-[family-name:var(--font-heading)] text-sm font-bold text-emerald-300">
                        248 / 248 Synced
                      </p>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-3 py-2 text-[11px]">
                      <span className="text-emerald-100">Monthly Payroll</span>
                      <span className="font-[family-name:var(--font-mono)] font-bold text-emerald-300">
                        Ready ✓
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-white">
                    Biometric &amp; Attendance
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Real-time hardware &amp; QR punches tied to payroll.
                  </p>
                </div>
                <Link
                  href="/platforms/gym-fitness-management"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
                >
                  Open <ArrowUpRight size={12} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Angled Glowing Horizon (Bridges Dark Previews back to Light FAQ) */}
        <div className="relative w-full">
          <svg
            aria-hidden
            viewBox="0 0 1440 72"
            preserveAspectRatio="none"
            className="block h-10 w-full sm:h-16"
          >
            <defs>
              <linearGradient
                id="previewBottomHorizon"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#6366f1" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <polygon points="0,10 1440,60 1440,72 0,72" fill="#ffffff" />
            <line
              x1="0"
              y1="10"
              x2="1440"
              y2="60"
              stroke="url(#previewBottomHorizon)"
              strokeWidth="2"
            />
          </svg>
        </div>
      </section>

      {/* 4. Interactive Card-Style FAQ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-white to-indigo-50/35 pb-12 pt-8 sm:pb-14 sm:pt-10">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:48px_48px] opacity-35"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-12 h-72 w-96 rounded-full bg-gradient-to-tr from-indigo-500/15 via-violet-500/10 to-cyan-400/15 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3.5 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-indigo-700 shadow-xs">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-indigo-600" />
                FAQ · Architecture Guide
              </span>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-[2.65rem]">
                Answers on how it{" "}
                <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
                  all works.
                </span>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                Pick any topic below to explore the platforms, AI modules, and
                web architecture in detail.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 p-1.5 shadow-sm backdrop-blur-md">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                5 Topics
              </span>
              <Link
                href="/platforms/websites"
                className="rounded-full px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950"
              >
                Web Showcase
              </Link>
              <Link
                href="/platforms"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
              >
                Explore All Platforms
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>

          {(() => {
            const faqMeta = [
              {
                tag: "PLATFORMS",
                href: "/platforms",
                cta: "Explore All Platforms",
                color: "#6366f1",
                accent: "from-indigo-500 to-blue-600",
                chips: ["HRMS & School ERP", "Travel & Dental", "Baethak Events"],
                icon: Building2,
              },
              {
                tag: "VOICE & FACE AI",
                href: "/platforms/hrms-portal",
                cta: "See AI Modules",
                color: "#a855f7",
                accent: "from-violet-600 to-fuchsia-500",
                chips: ["Liveness Detection", "24/7 Voice Calls", "Auto Check-In"],
                icon: Fingerprint,
              },
              {
                tag: "WEB SYSTEMS",
                href: "/platforms/websites",
                cta: "Open Web Showcase",
                color: "#06b6d4",
                accent: "from-cyan-500 to-blue-500",
                chips: ["Next.js App Router", "Framer Motion", "Responsive UI"],
                icon: Globe,
              },
              {
                tag: "ARCHITECTURE",
                href: "/about",
                cta: "About TechSahayata",
                color: "#10b981",
                accent: "from-emerald-500 to-teal-600",
                chips: ["Modular Code", "PDF & WhatsApp Sync", "Cloud Analytics"],
                icon: Layers,
              },
              {
                tag: "SECURITY & CLOUD",
                href: "/platforms/workflow-approval-management",
                cta: "See BusinessSahayata",
                color: "#38bdf8",
                accent: "from-sky-500 to-indigo-600",
                chips: ["Role-Based Access", "Encrypted Backups", "Real-Time Sync"],
                icon: ShieldCheck,
              },
            ];
            const activeIdx = openFaq ?? 0;
            const activeFaq = FAQS[activeIdx] ?? FAQS[0];
            const activeMeta = faqMeta[activeIdx] ?? faqMeta[0];
            const ActiveMetaIcon = activeMeta.icon;

            return (
              <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
                {/* LEFT: Interactive Question Selector */}
                <div className="flex flex-col justify-center gap-2 lg:col-span-5">
                  {FAQS.map((item, idx) => {
                    const meta = faqMeta[idx] ?? faqMeta[0];
                    const MetaIcon = meta.icon;
                    const isSelected = idx === activeIdx;

                    return (
                      <button
                        key={item.q}
                        type="button"
                        onClick={() => setOpenFaq(idx)}
                        className={`group relative flex items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all duration-200 ${
                          isSelected
                            ? "border-indigo-300 bg-white shadow-lg shadow-indigo-950/10"
                            : "border-slate-200/90 bg-white/85 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-white hover:shadow-md"
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="faq-spotlight-pill"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 32,
                            }}
                            className={`absolute inset-y-2.5 left-0 w-1 rounded-r-full bg-gradient-to-b ${meta.accent}`}
                          />
                        )}
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all ${
                            isSelected
                              ? `bg-gradient-to-br ${meta.accent} text-white shadow-md`
                              : "bg-slate-100 text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600"
                          }`}
                        >
                          <MetaIcon size={17} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <span
                            className="block font-[family-name:var(--font-mono)] text-[9px] font-semibold uppercase tracking-widest"
                            style={{ color: isSelected ? meta.color : "#64748b" }}
                          >
                            0{idx + 1} · {meta.tag}
                          </span>
                          <span className="mt-0.5 block font-[family-name:var(--font-heading)] text-sm font-bold leading-snug text-slate-950 sm:text-[15px]">
                            {item.q}
                          </span>
                        </div>
                        <ArrowRight
                          size={15}
                          className={`shrink-0 transition-all ${
                            isSelected
                              ? "translate-x-0 text-indigo-600 opacity-100"
                              : "-translate-x-1 text-slate-400 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* RIGHT: Dark Obsidian Spotlight Answer Stage */}
                <div className="lg:col-span-7">
                  <motion.div
                    onPointerMove={(e) => {
                      const r = e.currentTarget.getBoundingClientRect();
                      const x = e.clientX - r.left;
                      const y = e.clientY - r.top;
                      faqMx.set(x);
                      faqMy.set(y);
                      faqRy.set((x / r.width - 0.5) * 6);
                      faqRx.set(-(y / r.height - 0.5) * 6);
                    }}
                    onPointerLeave={() => {
                      faqMx.set(-300);
                      faqMy.set(-300);
                      faqRx.set(0);
                      faqRy.set(0);
                    }}
                    className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-800 bg-[#080c18] p-7 text-white shadow-2xl sm:p-9"
                    style={{
                      rotateX: faqRx,
                      rotateY: faqRy,
                      transformPerspective: 1100,
                      boxShadow: `0 28px 80px -24px ${activeMeta.color}45`,
                    }}
                  >
                    {/* Cursor Spotlight + Subtle Architectural Grid + Dynamic Ambient Glow + Top Rim */}
                    <motion.div
                      aria-hidden
                      className="pointer-events-none absolute inset-0"
                      style={{ background: faqGlow }}
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_85%_85%_at_70%_20%,#000_30%,transparent_100%)]"
                    />
                    <motion.div
                      aria-hidden
                      animate={{ scale: [1, 1.12, 1], opacity: [0.2, 0.34, 0.2] }}
                      transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl transition-colors duration-500"
                      style={{ backgroundColor: activeMeta.color }}
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${activeMeta.color}, transparent)`,
                      }}
                    />

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeFaq.q}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.22 }}
                        className="relative z-10 flex h-full flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <span
                              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-slate-950"
                              style={{ backgroundColor: activeMeta.color }}
                            >
                              <ActiveMetaIcon size={12} />
                              {activeMeta.tag}
                            </span>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  setOpenFaq(
                                    (activeIdx - 1 + FAQS.length) % FAQS.length
                                  )
                                }
                                aria-label="Previous question"
                                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xs text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
                              >
                                ←
                              </button>
                              <span className="whitespace-nowrap font-[family-name:var(--font-mono)] text-xs text-slate-400">
                                0{activeIdx + 1} / 0{FAQS.length}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  setOpenFaq((activeIdx + 1) % FAQS.length)
                                }
                                aria-label="Next question"
                                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xs text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
                              >
                                →
                              </button>
                            </div>
                          </div>

                          <h3 className="mt-5 font-[family-name:var(--font-heading)] text-2xl font-bold leading-snug text-white sm:text-[1.75rem]">
                            {activeFaq.q}
                          </h3>
                          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                            {activeFaq.a}
                          </p>

                          {/* Capability Chips */}
                          <div className="mt-6 flex flex-wrap gap-2">
                            {activeMeta.chips.map((chip, chipIdx) => (
                              <motion.span
                                key={chip}
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                  duration: 0.25,
                                  delay: 0.06 * chipIdx,
                                }}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-slate-200"
                              >
                                <CheckCircle2
                                  size={12}
                                  style={{ color: activeMeta.color }}
                                />
                                {chip}
                              </motion.span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                          <Link
                            href={activeMeta.href}
                            className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${activeMeta.accent} px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5`}
                          >
                            {activeMeta.cta}
                            <ArrowUpRight size={15} />
                          </Link>
                          <div className="flex items-center gap-2">
                            {FAQS.map((f, dotIdx) => (
                              <button
                                key={f.q}
                                type="button"
                                onClick={() => setOpenFaq(dotIdx)}
                                aria-label={`View question ${dotIdx + 1}`}
                                className={`h-2 rounded-full transition-all duration-300 ${
                                  dotIdx === activeIdx
                                    ? "w-6 bg-white"
                                    : "w-2 bg-white/25 hover:bg-white/50"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </motion.div>
                </div>
              </div>
            );
          })()}
        </div>
      </section>
    </main>
  );
}
