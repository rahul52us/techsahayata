import { ArrowRight, CheckCircle2, CircleAlert, ShieldCheck, TableProperties, UsersRound } from "lucide-react";
import SectionHeading from "../../common/SectionHeading";

const pairs = [
  { problem: "School setup is handled in separate places", solution: "Create each school from a central Super Admin dashboard and keep its details together.", icon: ShieldCheck },
  { problem: "Student, teacher, and staff records get mixed", solution: "Manage each group with dedicated forms and consistent tables for review and updates.", icon: TableProperties },
  { problem: "Users need different levels of access", solution: "Give Principals access to their school and apply role-based permissions to other accounts.", icon: UsersRound },
];

export default function SchoolManagementProblemSolution() {
  return (
    <section id="school-challenges" className="relative w-full scroll-mt-20 overflow-hidden bg-gradient-to-b from-[#fffdfa] via-[#f5f8ff] to-[#fffdfa] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
      <div aria-hidden className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-sky-200/30 blur-3xl" />
      <div className="relative mx-auto max-w-[1200px]">
        <SectionHeading size="compact" eyebrow="School Administration" title="Bring structure to" highlight="everyday school operations." description="From creating a school to managing its people and academic records, keep ownership and information clear at each step." />
        <div className="mt-9 grid gap-4 lg:grid-cols-3">{pairs.map(({ problem, solution, icon: Icon }, index) => <article key={problem} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="border-b border-rose-100 bg-rose-50/70 p-4"><div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-rose-700"><CircleAlert className="h-3.5 w-3.5" /> Common challenge 0{index + 1}</div><p className="mt-2 text-sm font-bold leading-relaxed text-slate-800">{problem}</p></div><div className="p-4"><div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700"><CheckCircle2 className="h-3.5 w-3.5" /> Connected workflow</div><div className="mt-2 flex items-start gap-2.5"><span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600"><Icon className="h-4 w-4" /></span><p className="text-xs leading-relaxed text-slate-600">{solution}</p></div></div></article>)}</div>
        <div className="mt-5 flex items-center justify-center gap-2 text-xs font-bold text-blue-700">One platform, clear responsibilities <ArrowRight className="h-3.5 w-3.5" /></div>
      </div>
    </section>
  );
}
