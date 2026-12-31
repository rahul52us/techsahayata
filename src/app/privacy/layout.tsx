import type { Metadata } from "next";
import { buildPageMetadata } from "../components/utils/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy — TechSahayata",
  description:
    "Zero-tracker privacy policy and interactive data lifecycle for TechSahayata platforms and web applications.",
  path: "/privacy",
  keywords: ["TechSahayata Privacy Policy", "Zero Tracker", "Data Lifecycle"],
});

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
