import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Outfit } from "next/font/google";
import Navbar from "../app/components/Navbar";
import Footer from "../app/components/Footer";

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
  title: "TechSahayata — AI-Native SaaS Platforms & Custom Websites",
  description:
    "Unified AI platforms, Voice AI automation, and custom websites for HRMS, School ERP, Travel CRM, Dental, Gym, Baethak Events, and BusinessSahayata.",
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
