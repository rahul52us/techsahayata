"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronRight, Plane, Sparkles } from "lucide-react";
import { Fredoka } from "next/font/google";
import Link from "next/link";
import HeroBg from "../../Homepage/HeroBg";
import TravelCRMDashboardMockup from "./TravelCRMDashboardMockup";

const heroFont = Fredoka({ subsets: ["latin"], weight: ["600", "700"] });
const liveUrl = "https://travel-crm-admin-frontend.vercel.app/dashboard/super-admin";

export default function TravelCRMHero() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="overview" className="relative w-full scroll-mt-16 overflow-hidden text-white" style={{ backgroundColor: "var(--theme-header-background-start)" }}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[180%]"><HeroBg /></div><div aria-hidden className="pointer-events-none absolute inset-0 z-[1] opacity-[0.14]" style={{ backgroundImage: "radial-gradient(rgba(186,230,253,0.55) 1px, transparent 1px)", backgroundSize: "24px 24px", maskImage: "radial-gradient(ellipse 80% 80% at 65% 40%, black 0%, transparent 78%)" }} /><div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-20 bg-gradient-to-b from-transparent to-white sm:h-24" />
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] items-center gap-8 px-4 pb-14 pt-20 sm:px-6 sm:pb-16 sm:pt-24 lg:grid-cols-12 lg:gap-8 lg:px-10"><div className="lg:col-span-5"><motion.div initial={reduceMotion ? false : { opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mb-4 flex items-center gap-1.5 text-xs font-medium text-blue-200/75"><Link href="/platforms" className="hover:text-white">Platforms</Link><ChevronRight className="h-3.5 w-3.5 text-blue-300/60" /><span className="font-semibold text-cyan-300">TravelCRM</span></motion.div>
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-white/[0.07] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-cyan-100 sm:text-[11px]"><Sparkles className="h-3.5 w-3.5 text-cyan-300" /> Travel Leads, Quotes & Itineraries</motion.div>
        <motion.h1 initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.08 }} className={`${heroFont.className} mt-4 leading-[1.08] tracking-[-0.025em] text-white`} style={{ fontSize: "clamp(1.9rem, 3.2vw, 3.1rem)" }}>Every Enquiry. Every Hotel. Every Itinerary.<span className="block bg-gradient-to-r from-cyan-200 via-teal-300 to-emerald-200 bg-clip-text text-transparent">One Travel Workspace.</span></motion.h1>
        <motion.p initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.16 }} className="mt-4 max-w-xl text-sm font-medium leading-relaxed text-blue-100/85 sm:text-[15px]">Track trip enquiries through their sales stages, assign each lead, prepare quotations, and manage the hotels, sightseeing, and packages behind each trip.</motion.p>
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.24 }} className="mt-6 flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center"><Link href="/demo" className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-600 via-teal-500 to-emerald-500 px-5 py-2.5 text-sm font-bold text-white shadow-[0_14px_35px_rgba(13,148,136,0.35)] transition hover:-translate-y-0.5">Request a Demo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link><a href="#platform-overview" className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-5 py-2.5 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/[0.14]"><Plane className="h-4 w-4 text-cyan-300" /> Explore Modules</a></motion.div>
        <a href={liveUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-cyan-200 transition hover:text-white">Open the live TravelCRM dashboard <ArrowRight className="h-3.5 w-3.5" /></a>
      </div><motion.div initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }} className="relative lg:col-span-7"><TravelCRMDashboardMockup /></motion.div></div>
    </section>
  );
}
