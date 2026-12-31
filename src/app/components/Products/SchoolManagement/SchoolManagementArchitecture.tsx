import { ArrowDown, Database, FileStack, KeyRound, LockKeyhole, School, UserRoundCheck } from "lucide-react";
import SectionHeading from "../../common/SectionHeading";

const layers = [
  { label: "01 / Platform", title: "Super Admin Control", detail: "Central dashboard for school creation, school details, and Principal credentials.", icon: KeyRound, tone: "blue" },
  { label: "02 / School Workspace", title: "Principal & Role Access", detail: "Each school operates within its own workspace with permissions applied according to user role.", icon: LockKeyhole, tone: "indigo" },
  { label: "03 / School Records", title: "People & Academic Data", detail: "Structured teacher, student, staff, class, and related school records stay associated with the school.", icon: Database, tone: "emerald" },
];

export default function SchoolManagementArchitecture() {
  return (
    <section id="architecture" className="relative w-full scroll-mt-20 overflow-hidden bg-gradient-to-br from-[#06122d] via-[#0a1b43] to-[#102c65] px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-10">
      <div aria-hidden className="pointer-events-none absolute -left-20 top-10 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl" /><div className="relative mx-auto max-w-[1280px]"><SectionHeading theme="dark" size="compact" eyebrow="Architecture & Access Model" title="Central control. Independent" highlight="school workspaces." description="A hierarchical access structure separates platform administration from day-to-day school operations and keeps each school’s information within its own boundary." />
        <div className="mt-8 grid gap-4 lg:grid-cols-[1.25fr_0.75fr]"><div className="space-y-3">{layers.map(({ label, title, detail, icon: Icon }, i) => <div key={title}><article className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-sm sm:p-5"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-300/10 text-sky-200"><Icon className="h-5 w-5" /></span><div className="min-w-0"><p className="text-[10px] font-extrabold uppercase tracking-widest text-sky-300">{label}</p><h3 className="mt-1 text-sm font-extrabold text-white sm:text-base">{title}</h3><p className="mt-1 text-xs leading-relaxed text-blue-100/70">{detail}</p></div></article>{i < layers.length - 1 && <div className="flex h-5 items-center pl-8 text-sky-300/60"><ArrowDown className="h-4 w-4" /></div>}</div>)}</div>
          <div className="rounded-2xl border border-sky-300/20 bg-slate-950/30 p-5 sm:p-6"><p className="text-[10px] font-extrabold uppercase tracking-widest text-sky-300">Data boundary</p><div className="mt-4 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-3"><School className="h-5 w-5 text-sky-200" /><div><p className="text-xs font-bold">School A</p><p className="text-[10px] text-blue-100/60">Principal • Teachers • Students • Staff</p></div></div><div className="my-2 flex justify-center"><LockKeyhole className="h-4 w-4 text-emerald-300" /></div><div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-3"><School className="h-5 w-5 text-indigo-200" /><div><p className="text-xs font-bold">School B</p><p className="text-[10px] text-blue-100/60">Separate school workspace and records</p></div></div><div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-300/15 bg-emerald-300/[0.08] p-3"><UserRoundCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" /><p className="text-[11px] leading-relaxed text-emerald-50/80">Permissions are applied on login. A Principal can access only their assigned school.</p></div><div className="mt-3 flex items-start gap-2 text-[10px] leading-relaxed text-blue-100/50"><FileStack className="mt-0.5 h-3.5 w-3.5 shrink-0" />School, teacher, student, and staff information is represented in structured tables and forms.</div></div>
        </div>
      </div>
    </section>
  );
}
