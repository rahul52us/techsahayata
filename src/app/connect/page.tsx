import type { Metadata } from "next";
import ContactFaqSpotlight from "@/app/components/Contact/ContactFaqSpotlight";
import ContactHeroAndForm from "@/app/components/Contact/ContactHeroAndForm";
import { buildPageMetadata } from "@/app/components/utils/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Connect — TechSahayata",
  description:
    "Interactive assistant channel for platform walkthroughs, AI & web architecture discussions, and technical collaborations.",
  path: "/connect",
  keywords: ["Connect TechSahayata", "Platform Demo", "Walkthrough", "AI Consultation"],
});

export default function ConnectPage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-white via-white to-indigo-50/35">
      {/* Unified Continuous 48px Architectural Grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:48px_48px] opacity-35"
      />
      <div className="relative z-10">
        <ContactHeroAndForm />
        <ContactFaqSpotlight />
      </div>
    </main>
  );
}
