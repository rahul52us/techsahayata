import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TechSahayata",
    short_name: "TechSahayata",
    description:
      "Unified AI platforms, Voice AI automation, and custom websites for HRMS, School ERP, Travel CRM, Dental, Gym, Baethak Events, and BusinessSahayata.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#2563eb",
    icons: [
      {
        src: "/assets/techsahayata-mark.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/assets/techsahayata-logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
