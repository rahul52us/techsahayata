import type { Metadata } from "next";
import { buildPageMetadata } from "../components/utils/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Use — TechSahayata",
  description:
    "Lab usage notes, service guidelines, and sandbox boundaries for TechSahayata platforms and showcases.",
  path: "/terms",
  keywords: ["TechSahayata Terms", "Usage Guidelines", "Platform Terms"],
});

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
