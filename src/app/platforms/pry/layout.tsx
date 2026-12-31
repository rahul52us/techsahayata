import type { Metadata } from "next";
import { buildPageMetadata } from "../../components/utils/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "PRY Platform | Process & Resource Yield | TechSahayata",
  description:
    "PRY by TechSahayata — streamline operational processes, resource tracking, and enterprise workflow automation.",
  path: "/platforms/pry",
  keywords: ["PRY Platform", "Process Automation", "TechSahayata"],
});

export default function PryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
