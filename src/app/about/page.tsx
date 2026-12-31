import type { Metadata } from "next";
import AboutPageClient from "../components/About/AboutPageClient";
import { buildPageMetadata } from "../components/utils/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About — TechSahayata",
  description:
    "TechSahayata Personal Tech Lab — clean web interfaces, modular cloud platforms, and practical AI engineering.",
  path: "/about",
  keywords: ["About TechSahayata", "Tech Lab", "AI Engineering", "Cloud Platforms"],
});

export default function AboutPage() {
  return <AboutPageClient />;
}
