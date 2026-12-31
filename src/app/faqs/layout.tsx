import type { Metadata } from "next";
import { buildPageMetadata } from "../components/utils/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "FAQs — TechSahayata",
  description:
    "Frequently asked questions about TechSahayata platforms, AI systems, Voice AI automation, pricing, and technical architecture.",
  path: "/faqs",
  keywords: ["TechSahayata FAQs", "Platform Questions", "AI SaaS Support"],
});

export default function FaqsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
