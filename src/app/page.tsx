// Home Page
import type { Metadata } from "next";
import Home from "./Pages/Home";
import {
  buildPageMetadata,
  SITE_LOGO_URL,
  SITE_NAME,
  SITE_URL,
} from "./components/utils/seo";

const title = "TechSahayata — AI-Native SaaS Platforms & Custom Websites";
const description =
  "Unified AI platforms, Voice AI automation, and custom websites for HRMS, School ERP, Travel CRM, Dental, Gym, Baethak Events, and BusinessSahayata.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/",
  keywords: [
    "TechSahayata",
    "AI-Native SaaS Platforms",
    "Voice AI Automation",
    "HRMS Portal",
    "School ERP",
    "Travel CRM",
    "ToolSahayata",
    "Custom Websites",
  ],
});

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: SITE_LOGO_URL,
      },
      image: `${SITE_URL}/opengraph-image`,
      description,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Home />
    </>
  );
}
