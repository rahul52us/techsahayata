"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Building2, GraduationCap, ShieldCheck, UsersRound } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import SectionHeading from "../../common/SectionHeading";

const roles = [
  { id: "superadmin", label: "Super Admin", icon: Building2, title: "Platform-wide school oversight", description: "Create schools, view existing institutions, and manage school-level details from the central dashboard.", items: ["Create and configure schools", "Review school list and details", "Provide Principal login credentials"] },
  { id: "principal", label: "Principal", icon: GraduationCap, title: "A workspace for the assigned school", description: "Sign in with credentials created during school onboarding and manage the school’s people and records.", items: ["Manage teachers, students, and staff", "Review records in tables", "Work within the assigned school"] },
  { id: "staff", label: "Teachers & Staff", icon: UsersRound, title: "Role-based access for school teams", description: "Teachers and staff receive access according to their role and responsibilities in the school system.", items: ["Restricted account permissions", "School-specific information", "Relevant records and tasks"] },
];

export default function SchoolManagementTeams() {
  const [active, setActive] = useState(roles[0].id);
  const reduceMotion = useReducedMotion();
  const selected = roles.find((role) => role.id === active) ?? roles[0];

  return (
    <section id="teams" className="relative w-full scroll-mt-20 overflow-hidden bg-gradient-to-b from-[#f8fbff] via-white to-[#fffdfa] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
      <div aria-hidden className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-indigo-200/25 blur-3xl" /><div className="relative mx-auto max-w-[1280px]"><SectionHeading size="compact" eyebrow="Roles & Workspaces" title="Give every school role" highlight="a clear place to work." description="The platform starts with Super Admin control and moves into school-level operations for Principals, Teachers, and Staff." />
        <div className="mt-8 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_70px_-24px_rgba(37,99,235,0.2)] lg:grid-cols-[0.85fr_1.15fr]"><div className="border-b border-slate-200 bg-slate-50/70 p-3 lg:border-b-0 lg:border-r lg:p-5"><p className="px-2 pb-2 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Choose a workspace</p>{roles.map(({ id, label, icon: Icon }) => <button key={id} onClick={() => setActive(id)} type="button" aria-pressed={active === id} className={`mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-xs font-bold transition ${active === id ? "bg-gradient-to-r from-blue-700 to-sky-600 text-white shadow-md" : "text-slate-600 hover:bg-white hover:text-blue-700"}`}><span className={`flex h-8 w-8 items-center justify-center rounded-lg ${active === id ? "bg-white/15" : "bg-blue-50 text-blue-600"}`}><Icon className="h-4 w-4" /></span>{label}<span className="ml-auto text-[10px] opacity-70">→</span></button>)}</div><div className="min-h-[280px] p-5 sm:p-7"><AnimatePresence mode="wait"><motion.div key={selected.id} initial={reduceMotion ? false : { opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={reduceMotion ? undefined : { opacity: 0, x: -5 }} transition={{ duration: 0.22 }}><span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700"><ShieldCheck className="h-3 w-3" /> {selected.label} Workspace</span><h3 className="mt-4 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">{selected.title}</h3><p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">{selected.description}</p><div className="mt-5 grid gap-2 sm:grid-cols-3">{selected.items.map((item, i) => <div key={item} className="rounded-xl border border-slate-200 bg-slate-50 p-3"><span className="font-mono text-[10px] font-bold text-blue-600">0{i + 1}</span><p className="mt-2 text-xs font-semibold leading-relaxed text-slate-700">{item}</p></div>)}</div><Link href="/demo" className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-blue-700 hover:text-blue-900">Explore a school workflow <ArrowRight className="h-3.5 w-3.5" /></Link></motion.div></AnimatePresence></div></div>
      </div>
    </section>
  );
}
