import type { Metadata } from "next";
import ProductsOverviewClient from "../components/Products/ProductsOverviewClient";
import { buildPageMetadata } from "../components/utils/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Platforms — TechSahayata",
  description:
    "Explore TechSahayata's collection of modular cloud platforms, Voice AI systems, Face Verification modules, and modern web interfaces.",
  path: "/platforms",
  keywords: [
    "TechSahayata Platforms",
    "SaaS Suite",
    "HRMS",
    "School ERP",
    "Travel CRM",
    "ToolSahayata",
  ],
});

export default function ProductsPage() {
  return <ProductsOverviewClient />;
}
