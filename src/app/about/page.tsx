import type { Metadata } from "next";
import AboutPageClient from "../components/About/AboutPageClient";

export const metadata: Metadata = {
  title: "About — TechSahayata",
  description:
    "TechSahayata Personal Tech Lab — clean web interfaces, modular cloud platforms, and practical AI engineering.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
