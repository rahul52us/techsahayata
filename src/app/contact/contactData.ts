export interface ContactFocusOption {
  id: string;
  title: string;
  subtitle: string;
  placeholder: string;
  tag: string;
  accent: "cyan" | "indigo" | "emerald";
}

export const CONTACT_FOCUS_OPTIONS: ContactFocusOption[] = [
  {
    id: "Platform Walkthrough",
    title: "Platform Walkthrough",
    subtitle: "Explore HRMS, School ERP, Travel CRM, or Baethak modules.",
    placeholder:
      "Which platform or module would you like to explore or discuss?",
    tag: "SaaS · Modules",
    accent: "cyan",
  },
  {
    id: "AI & Architecture",
    title: "AI & Architecture",
    subtitle: "Discuss Voice AI agents, Face Verification, or PDF pipelines.",
    placeholder:
      "Share what kind of AI workflow, automation, or system architecture you have in mind...",
    tag: "Voice AI · Vision",
    accent: "indigo",
  },
  {
    id: "Web & UI Collaboration",
    title: "Web & UI Collaboration",
    subtitle: "Feedback, custom web interfaces, or technical collaboration.",
    placeholder:
      "Tell me a bit about the idea, web interface, or collaboration you're exploring...",
    tag: "Next.js · UI",
    accent: "emerald",
  },
];

export const CONTACT_SUBJECT_OPTIONS = CONTACT_FOCUS_OPTIONS.map(
  (item) => item.id
);

export const CONTACT_HERO_DATA = {
  eyebrow: "LAB NOTES · OPEN CHANNEL",
  headlinePrefix: "Questions, feedback,",
  headlineHighlight: "or new ideas",
  description:
    "Curious how any of these platforms are architected, want a closer look at a live module, or exploring a web & AI collaboration? Pick a topic and drop a quick note.",
  email: "support@techsahayata.com",
};
