"use client";

import { useState } from "react";
import {
  Bell,
  BookOpenCheck,
  CalendarCheck2,
  ChevronDown,
  CircleDollarSign,
  GraduationCap,
  LayoutDashboard,
  Search,
  Settings,
  UsersRound,
} from "lucide-react";

const views = [
  { id: "principal", label: "Principal", icon: GraduationCap },
  { id: "superadmin", label: "Super Admin", icon: LayoutDashboard },
] as const;

export default function SchoolDashboardMockup() {
  const [view, setView] = useState<(typeof views)[number]["id"]>("principal");
  const isAdmin = view === "superadmin";
  const metrics = isAdmin
    ? [
        { label: "Total Students", value: "44", tone: "blue" },
        { label: "Teachers", value: "55", tone: "teal" },
        { label: "Staff", value: "15", tone: "purple" },
        { label: "Schools", value: "35", tone: "orange" },
      ]
    : [
        { label: "Students", value: "18", tone: "blue" },
        { label: "Teachers", value: "26", tone: "teal" },
        { label: "Attendance", value: "0%", tone: "green" },
        { label: "Pending Classes", value: "13", tone: "orange" },
      ];
  const metricTone: Record<string, string> = {
    blue: "border-blue-100 bg-blue-50/70",
    teal: "border-teal-100 bg-teal-50/70",
    purple: "border-purple-100 bg-purple-50/70",
    orange: "border-orange-100 bg-orange-50/70",
    green: "border-green-100 bg-green-50/70",
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-800 shadow-[0_28px_80px_rgba(2,8,23,0.25)]">
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-3 py-2 sm:px-4">
        <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-rose-400" /><span className="h-2 w-2 rounded-full bg-amber-400" /><span className="h-2 w-2 rounded-full bg-emerald-400" /><span className="ml-2 text-[9px] font-semibold text-slate-500 sm:text-[10px]">school-managent.vercel.app</span></div>
        <div className="flex gap-1 rounded-lg border border-slate-200 bg-white p-0.5">
          {views.map(({ id, label, icon: Icon }) => <button key={id} onClick={() => setView(id)} type="button" aria-pressed={view === id} className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[9px] font-bold transition sm:text-[10px] ${view === id ? "bg-blue-600 text-white" : "text-slate-500 hover:bg-slate-100"}`}><Icon className="h-3 w-3" />{label}</button>)}
        </div>
      </div>
      <div className="grid min-h-[300px] grid-cols-[42px_1fr] sm:grid-cols-[54px_1fr]">
        <aside className="flex flex-col items-center gap-3 border-r border-slate-200 bg-slate-50 py-3 text-slate-400">
          {[LayoutDashboard, GraduationCap, UsersRound, CalendarCheck2, CircleDollarSign, BookOpenCheck, Settings].map((Icon, i) => <span key={i} className={`flex h-6 w-6 items-center justify-center rounded-md ${i === 0 ? "bg-blue-100 text-blue-600" : ""}`}><Icon className="h-3 w-3" /></span>)}
        </aside>
        <div className="min-w-0 p-3 sm:p-4">
          <div className="flex items-center justify-between gap-2"><div className="min-w-0"><p className="text-[8px] font-bold uppercase tracking-[0.14em] text-blue-600">{isAdmin ? "Platform workspace" : "Principal workspace"}</p><h3 className="truncate text-xs font-extrabold text-slate-900 sm:text-sm">{isAdmin ? "Hey there, Super Admin!" : "Welcome back, Principal!"}</h3></div><div className="flex items-center gap-2 text-slate-400"><Search className="h-3 w-3" /><Bell className="h-3 w-3" /><span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-[8px] font-bold text-emerald-700">{isAdmin ? "S" : "P"}</span></div></div>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">{metrics.map((metric) => <div key={metric.label} className={`rounded-xl border p-2 sm:p-2.5 ${metricTone[metric.tone]}`}><p className="truncate text-[7px] font-semibold uppercase tracking-wide text-slate-500 sm:text-[8px]">{metric.label}</p><p className="mt-1 text-base font-extrabold text-slate-800 sm:text-lg">{metric.value}</p><p className="text-[7px] font-medium text-emerald-600">↑ 8.2% active now</p></div>)}</div>
          <div className="mt-2.5 grid gap-2 sm:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-xl border border-slate-200 p-2.5"><div className="flex items-center justify-between"><p className="text-[9px] font-bold text-slate-800">{isAdmin ? "School Rankings" : "Class Distribution"}</p><span className="rounded-full bg-blue-100 px-1.5 py-0.5 text-[7px] font-bold text-blue-700">{isAdmin ? "35 SCHOOLS" : "18 ENROLLED"}</span></div><div className="mt-3 flex h-20 items-end justify-around border-b border-slate-100 px-3"><span className="h-[40%] w-[12%] rounded-t bg-blue-300" /><span className="h-[68%] w-[12%] rounded-t bg-blue-400" /><span className="h-[52%] w-[12%] rounded-t bg-blue-500" /><span className="h-[84%] w-[12%] rounded-t bg-blue-600" /><span className="h-[62%] w-[12%] rounded-t bg-sky-400" /></div><div className="mt-2 flex justify-between text-[7px] text-slate-400"><span>Class 1</span><span>Class 2</span><span>Class 3</span><span>Class 4</span><span>Class 5</span></div></div>
            <div className="rounded-xl border border-slate-200 p-2.5"><div className="flex items-center justify-between"><p className="text-[9px] font-bold text-slate-800">{isAdmin ? "Quick Overview" : "Daily Status"}</p><ChevronDown className="h-3 w-3 text-slate-400" /></div><div className="mt-2 space-y-1.5">{(isAdmin ? [["Male students", "32", "bg-sky-100 text-sky-700"], ["Female students", "12", "bg-pink-100 text-pink-700"], ["Active schools", "35", "bg-amber-100 text-amber-700"]] : [["Present today", "0 marked", "bg-emerald-50 text-emerald-700"], ["Absent students", "0", "bg-rose-50 text-rose-700"], ["Classes pending", "13", "bg-amber-50 text-amber-700"]]).map(([label, value, tone]) => <div key={label} className={`flex items-center justify-between rounded-md px-2 py-1.5 text-[8px] font-semibold ${tone}`}><span>{label}</span><span>{value}</span></div>)}</div></div>
          </div>
          <div className="mt-2.5 rounded-xl border border-slate-200 p-2.5"><div className="flex items-center justify-between"><p className="text-[9px] font-bold text-slate-800">{isAdmin ? "Recently Added Schools" : "Recently Registered Students"}</p><span className="text-[7px] font-semibold text-blue-600">View all →</span></div><div className="mt-2 grid grid-cols-3 border-b border-slate-100 pb-1 text-[7px] font-bold uppercase text-slate-400"><span>Name</span><span>{isAdmin ? "Location" : "Class"}</span><span>{isAdmin ? "Principal" : "Code"}</span></div>{(isAdmin ? [["Prometheus School", "Bengaluru", "Admin"], ["North Valley", "Pune", "Admin"]] : [["Kiara Nair", "Class C", "PR34"], ["Arjun Patel", "Class A", "PR33"]]).map(([name, a, b]) => <div key={name} className="grid grid-cols-3 border-b border-slate-50 py-1.5 text-[7px] font-medium text-slate-600"><span>{name}</span><span>{a}</span><span className="text-slate-400">{b}</span></div>)}</div>
        </div>
      </div>
    </div>
  );
}
