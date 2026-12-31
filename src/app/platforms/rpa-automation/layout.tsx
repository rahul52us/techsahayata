import type { Metadata } from "next";
import { buildPageMetadata } from "../../components/utils/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "RPA Automation | Automated Data Entry & Bots | TechSahayata",
  description:
    "Robotic Process Automation (RPA) by TechSahayata for automated data entry, email processing, and repetitive workflow execution.",
  path: "/platforms/rpa-automation",
  keywords: ["RPA Automation", "Automated Data Entry", "Workflow Bots", "TechSahayata"],
});

export default function RpaAutomationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
