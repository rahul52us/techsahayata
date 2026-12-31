import type { MetadataRoute } from "next";
import { SITE_URL } from "./components/utils/seo";
import { PRODUCT_PORTFOLIO } from "./platforms/productsData";

const STATIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/platforms", changeFrequency: "weekly", priority: 0.9 },
  { path: "/platforms/hrms-portal", changeFrequency: "weekly", priority: 0.9 },
  { path: "/platforms/school-management-system", changeFrequency: "weekly", priority: 0.9 },
  { path: "/platforms/travel-management-crm", changeFrequency: "weekly", priority: 0.9 },
  { path: "/platforms/toolsahayata", changeFrequency: "weekly", priority: 0.9 },
  { path: "/platforms/vendorflow", changeFrequency: "weekly", priority: 0.85 },
  { path: "/platforms/workflow-approval-management", changeFrequency: "weekly", priority: 0.85 },
  { path: "/platforms/fx-financial-tools", changeFrequency: "weekly", priority: 0.85 },
  { path: "/platforms/websites", changeFrequency: "weekly", priority: 0.85 },
  { path: "/platforms/vaom", changeFrequency: "monthly", priority: 0.8 },
  { path: "/platforms/applications", changeFrequency: "monthly", priority: 0.8 },
  { path: "/platforms/expense", changeFrequency: "monthly", priority: 0.8 },
  { path: "/platforms/ocr", changeFrequency: "monthly", priority: 0.8 },
  { path: "/platforms/pry", changeFrequency: "monthly", priority: 0.8 },
  { path: "/platforms/rpa-automation", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/connect", changeFrequency: "monthly", priority: 0.8 },
  { path: "/ondc", changeFrequency: "monthly", priority: 0.75 },
  { path: "/faqs", changeFrequency: "monthly", priority: 0.75 },
  { path: "/security", changeFrequency: "monthly", priority: 0.7 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.4 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticSet = new Set(STATIC_ROUTES.map((item) => item.path));

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((item) => ({
    url: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    lastModified: now,
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));

  const dynamicSlugs = Array.from(
    new Set(PRODUCT_PORTFOLIO.map((product) => product.slug))
  );
  const dynamicEntries: MetadataRoute.Sitemap = dynamicSlugs
    .filter((slug) => !staticSet.has(`/platforms/${slug}`))
    .map((slug) => ({
      url: `${SITE_URL}/platforms/${slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));

  return [...staticEntries, ...dynamicEntries];
}
