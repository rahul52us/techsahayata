import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Outfit } from "next/font/google";
import Navbar from "../app/components/Navbar";
import Footer from "../app/components/Footer";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "./components/utils/seo";

const bodyFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const headingFont = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-heading",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "TechSahayata — AI-Native SaaS Platforms & Custom Websites",
  description:
    "Unified AI platforms, Voice AI automation, and custom websites for HRMS, School ERP, Travel CRM, Dental, Gym, Baethak Events, and BusinessSahayata.",
  applicationName: SITE_NAME,
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
    url: SITE_URL,
    title: "TechSahayata — AI-Native SaaS Platforms & Custom Websites",
    description:
      "Unified AI platforms, Voice AI automation, and custom websites for HRMS, School ERP, Travel CRM, Dental, Gym, Baethak Events, and BusinessSahayata.",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "TechSahayata — AI-Native SaaS Platforms & Custom Websites",
    description:
      "Unified AI platforms, Voice AI automation, and custom websites for HRMS, School ERP, Travel CRM, Dental, Gym, Baethak Events, and BusinessSahayata.",
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="light" style={{ colorScheme: "light" }}>
      <head>
        <meta name="color-scheme" content="only light" />
      </head>
      <body
        className={`${bodyFont.variable} ${bodyFont.className} ${headingFont.variable} ${monoFont.variable} min-h-screen bg-white text-slate-950 antialiased selection:bg-blue-600 selection:text-white`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
