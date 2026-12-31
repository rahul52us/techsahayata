import type { Metadata } from "next";
import { buildPageMetadata } from "../../components/utils/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Mobile & Web Applications | TechSahayata",
  description:
    "Custom mobile and web applications engineered by TechSahayata for healthcare, operations, and enterprise workflows.",
  path: "/platforms/applications",
  keywords: ["Mobile Applications", "Web Apps", "TechSahayata"],
});

export default function ApplicationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
