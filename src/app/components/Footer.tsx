"use client";

import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import React from "react";
import TechSahayataLogo from "./TechSahayataLogo";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const productLinks = [
    { href: "/platforms/hrms-portal", label: "HRMS Portal" },
    { href: "/platforms/school-management-system", label: "School ERP" },
    { href: "/platforms/travel-management-crm", label: "Travel CRM" },
    { href: "/platforms/baethak", label: "Baethak Events" },
    { href: "/platforms/websites", label: "Web Showcase" },
    { href: "/platforms", label: "All Platforms" },
  ];

  const companyLinks = [
    { href: "/about", label: "About" },
    { href: "/connect", label: "Connect" },
    { href: "/faqs", label: "FAQs" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms & Conditions" },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#060813] text-slate-400">
      {/* Angled Glowing Horizon Transition (Bridges Light Page into Dark Footer) */}
      <div className="relative w-full bg-indigo-50/35">
        <svg
          aria-hidden
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-16"
        >
          <defs>
            <linearGradient id="footerHorizonGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <polygon points="0,60 1440,10 1440,72 0,72" fill="#060813" />
          <line
            x1="0"
            y1="60"
            x2="1440"
            y2="10"
            stroke="url(#footerHorizonGlow)"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Subtle Cosmic Grid + Ambient Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_30%,#000_35%,transparent_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-10 h-64 w-[540px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/15 via-cyan-500/15 to-violet-500/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pt-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center transition-transform duration-200 hover:scale-[1.02]"
              aria-label="TechSahayata Home"
            >
              <TechSahayataLogo variant="dark" size="lg" />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              A curated collection of production-ready web apps, Voice AI
              systems, and modular cloud platforms—crafted with clean
              architecture.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                { label: "Cloud Platforms", dot: "#10b981" },
                { label: "Voice & Face AI", dot: "#a855f7" },
                { label: "Web Architecture", dot: "#06b6d4" },
              ].map((tag) => (
                <span
                  key={tag.label}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] text-slate-300 backdrop-blur-sm"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: tag.dot }}
                  />
                  {tag.label}
                </span>
              ))}
            </div>
          </div>

          {/* Products */}
          <div className="lg:col-span-2">
            <h4 className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-white">
              Platforms
            </h4>
            <ul className="mt-4 space-y-3">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-slate-400 transition-all hover:translate-x-1 hover:text-white"
                  >
                    <span className="h-1 w-1 rounded-full bg-cyan-400/0 transition-colors group-hover:bg-cyan-400" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-2">
            <h4 className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-white">
              Resources
            </h4>
            <ul className="mt-4 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-slate-400 transition-all hover:translate-x-1 hover:text-white"
                  >
                    <span className="h-1 w-1 rounded-full bg-indigo-400/0 transition-colors group-hover:bg-indigo-400" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-white">
              Connect
            </h4>
            <div className="mt-4 space-y-3">
              <a
                href="mailto:support@techsahayata.com"
                className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 transition-all hover:border-cyan-400/30 hover:bg-white/[0.06]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-400 transition-colors group-hover:bg-cyan-500/25">
                  <Mail size={15} />
                </span>
                <span className="truncate text-sm text-slate-200">
                  support@techsahayata.com
                </span>
              </a>
              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-400">
                  <MapPin size={15} />
                </span>
                <span className="text-sm text-slate-300">
                  Personal Lab · Tech Showcase
                </span>
              </div>
              <Link
                href="/platforms"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-950/40 transition-all hover:-translate-y-0.5 hover:brightness-110"
              >
                Explore Platforms
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-slate-500 sm:flex-row">
          <p>© {currentYear} TechSahayata. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/privacy"
              className="text-slate-400 transition-colors hover:text-white"
            >
              Privacy
            </Link>
            <span className="text-slate-700">·</span>
            <Link
              href="/terms"
              className="text-slate-400 transition-colors hover:text-white"
            >
              Terms
            </Link>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] text-slate-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              TechSahayata · Full-Stack &amp; AI
            </span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-slate-300 transition-colors hover:border-white/30 hover:text-white"
            >
              Top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
