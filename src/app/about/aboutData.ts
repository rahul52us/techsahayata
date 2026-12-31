export interface LabHighlight {
  label: string;
  value: string;
}

export interface LabPillar {
  id: string;
  tabLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
  metricLabel: string;
  metricValue: string;
}

export interface LabPrinciple {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: "lightbulb" | "code" | "shield" | "zap" | "heart" | "layers";
}

export interface LabMetric {
  id: string;
  value: string;
  label: string;
  sublabel: string;
}

export const ABOUT_LAB_HERO = {
  eyebrow: "Personal Tech Lab · Overview",
  headlineTop: "Engineering clarity",
  headlineHighlight: "through modular craft.",
  description:
    "TechSahayata is a personal software lab showcasing clean web interfaces, modular full-stack platforms, and practical AI & Voice workflows built with modern cloud architecture.",
  primaryCta: {
    label: "Explore Platforms",
    href: "/platforms",
  },
  secondaryCta: {
    label: "Connect in Chat",
    href: "/connect",
  },
  highlights: [
    { label: "Focus", value: "Web, SaaS & AI" },
    { label: "Craft", value: "Clean UI Systems" },
    { label: "Stack", value: "Next.js & Cloud" },
  ] satisfies LabHighlight[],
};

export const LAB_PILLARS: LabPillar[] = [
  {
    id: "architecture",
    tabLabel: "System Architecture",
    eyebrow: "01 · MODULAR BACKENDS",
    title: "Structured multi-tenant systems built for real workflows.",
    description:
      "Every platform in the showcase is architected around clean role-based access, predictable state, and scalable APIs—spanning HR, healthcare, education, travel, and gym operations.",
    points: [
      "Role-based permissions & clean data isolation",
      "Modular schemas that adapt across verticals",
      "Fast cloud deployments with Next.js & Node.js",
    ],
    metricLabel: "Platforms",
    metricValue: "10 Live",
  },
  {
    id: "interface",
    tabLabel: "UI & Motion Craft",
    eyebrow: "02 · INTERFACE DESIGN",
    title: "Fast, responsive interfaces without visual clutter.",
    description:
      "Interfaces are designed to feel calm and intuitive—pairing crisp typography, subtle spring animations, and responsive layouts that work cleanly across desktop and mobile.",
    points: [
      "Tailwind CSS + Framer Motion micro-interactions",
      "Accessible keyboard & screen-friendly navigation",
      "Clean light + Obsidian hybrid visual language",
    ],
    metricLabel: "Web Builds",
    metricValue: "13 Sites",
  },
  {
    id: "ai",
    tabLabel: "AI & Automation",
    eyebrow: "03 · PRACTICAL AI",
    title: "Applied AI pipelines that remove repetitive manual steps.",
    description:
      "From face-verified attendance and voice AI agents to smart PDF utilities, AI is used only where it makes everyday workflows noticeably faster and simpler.",
    points: [
      "Voice AI & automated follow-up workflows",
      "Smart document & PDF productivity utilities",
      "Real-time analytics and actionable summaries",
    ],
    metricLabel: "Core Focus",
    metricValue: "Applied AI",
  },
];

export const LAB_PRINCIPLES: LabPrinciple[] = [
  {
    id: "simplicity",
    number: "01",
    title: "Simplicity First",
    description:
      "Strip away unnecessary clutter so every screen stays clear, scannable, and effortless to use.",
    iconName: "lightbulb",
  },
  {
    id: "rigor",
    number: "02",
    title: "Clean Engineering",
    description:
      "Readable TypeScript, modular components, and maintainable patterns across every build.",
    iconName: "code",
  },
  {
    id: "privacy",
    number: "03",
    title: "Privacy & Reliability",
    description:
      "Thoughtful data boundaries, role-based access, and dependable cloud behavior by default.",
    iconName: "shield",
  },
  {
    id: "speed",
    number: "04",
    title: "Smooth Performance",
    description:
      "Fast page loads, GPU-friendly motion, and responsive layouts tailored for everyday devices.",
    iconName: "zap",
  },
  {
    id: "empathy",
    number: "05",
    title: "Human-Centered UX",
    description:
      "Workflows shaped around real daily habits—reducing clicks and friction at every step.",
    iconName: "heart",
  },
  {
    id: "modular",
    number: "06",
    title: "Reusable Systems",
    description:
      "Shared design tokens and composable modules that keep every platform consistent.",
    iconName: "layers",
  },
];

export const LAB_METRICS: LabMetric[] = [
  {
    id: "platforms",
    value: "10",
    label: "Modular Platforms",
    sublabel: "HRMS, School, Gym, Dental & AI",
  },
  {
    id: "websites",
    value: "13",
    label: "Live Web Builds",
    sublabel: "Interactive dashboards & UI sites",
  },
  {
    id: "verticals",
    value: "05",
    label: "Core Verticals",
    sublabel: "Ops, Health, Edu, Travel & Tools",
  },
  {
    id: "stack",
    value: "100%",
    label: "Modern Web Stack",
    sublabel: "Next.js, TypeScript & Tailwind",
  },
];
