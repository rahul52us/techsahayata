import type { Metadata } from "next";
import { buildPageMetadata } from "../../components/utils/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Custom Websites & UI Gallery | TechSahayata",
  description:
    "Interactive showcase of custom websites, high-converting landing pages, and modern web UI builds engineered by TechSahayata.",
  path: "/platforms/websites",
  keywords: ["Custom Websites", "Web Design", "UI Gallery", "TechSahayata"],
});

export default function WebsitesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
