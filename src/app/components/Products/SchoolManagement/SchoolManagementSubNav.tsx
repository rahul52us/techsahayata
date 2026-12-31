"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, GraduationCap } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const items = [
  { id: "overview", label: "Overview" },
  { id: "school-challenges", label: "Why It Helps" },
  { id: "onboarding-flow", label: "School Setup" },
  { id: "platform-overview", label: "Features" },
  { id: "teams", label: "Roles" },
  { id: "architecture", label: "Access Model" },
  { id: "faq", label: "FAQ" },
];

export default function SchoolManagementSubNav() {
  const [activeId, setActiveId] = useState("overview");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    items.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (!element) return;
      const observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setActiveId(id);
      }, { rootMargin: "-25% 0px -60% 0px", threshold: 0.05 });
      observer.observe(element);
      observers.push(observer);
    });
    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  return (
    <div className="sticky top-0 z-[90] w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2.5 px-3.5 py-2 sm:px-5 md:px-6 lg:px-8 xl:px-10">
        <div className="flex shrink-0 items-center gap-2.5"><Link href="/platforms" className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-600 sm:px-3 sm:py-1.5 sm:text-xs"><ArrowLeft className="h-3.5 w-3.5" /><span className="hidden sm:inline">All Platforms</span><span className="sm:hidden">Platforms</span></Link><div className="hidden items-center gap-2 border-l border-slate-200 pl-2.5 md:flex"><span className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-100 text-blue-600"><GraduationCap className="h-3.5 w-3.5" /></span><span className="text-xs font-extrabold tracking-tight text-slate-900">School ERP</span></div></div>
        <nav aria-label="School Management sections" className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto py-0.5 [scrollbar-width:none] sm:flex-none [&::-webkit-scrollbar]:hidden">{items.map((item) => { const active = activeId === item.id; return <a key={item.id} href={`#${item.id}`} onClick={() => setActiveId(item.id)} className={`relative shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors sm:px-3.5 sm:py-1.5 sm:text-xs ${active ? "text-white" : "text-slate-600 hover:bg-blue-50 hover:text-slate-900"}`}>{active && <motion.span layoutId="schoolSubNavActive" transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 30 }} className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 shadow-[0_4px_12px_rgba(37,99,235,0.3)]" />}<span className="relative z-10">{item.label}</span></a>; })}</nav>
        <Link href="/demo" className="hidden shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5 sm:inline-flex">Request Demo <ArrowRight className="h-3.5 w-3.5" /></Link>
      </div>
    </div>
  );
}
