import { ArrowDown, ArrowRight, Building2, KeyRound, LayoutDashboard, School, UsersRound } from "lucide-react";
import SectionHeading from "../../common/SectionHeading";

const steps = [
  { title: "Super Admin signs in", text: "A secure account opens the platform-level dashboard.", icon: KeyRound },
  { title: "Create a school", text: "Add school identity, contact, Principal, and address details.", icon: Building2 },
  { title: "Provision Principal access", text: "Create the email login and password for the school Principal.", icon: School },
  { title: "Principal opens dashboard", text: "The Principal enters the school workspace with school-specific access.", icon: LayoutDashboard },
  { title: "Manage people and records", text: "Add and update teachers, students, and staff using structured tables and forms.", icon: UsersRound },
];

export default function SchoolManagementFlow() {
  return (
    <section id="onboarding-flow" className="relative w-full scroll-mt-20 overflow-hidden bg-gradient-to-b from-white via-blue-50/40 to-white px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
      <div className="mx-auto max-w-[1280px]"><SectionHeading size="compact" eyebrow="School Onboarding Flow" title="Five clear steps from" highlight="school setup to daily operations." description="Start with central school creation, then hand school-level operations to the Principal with the right credentials and access." />
        <div className="mt-9 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">{steps.map(({ title, text, icon: Icon }, i) => <article key={title} className="relative rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm"><div className="flex items-center justify-between"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><Icon className="h-4 w-4" /></span><span className="font-mono text-[11px] font-bold text-slate-400">STEP 0{i + 1}</span></div><h3 className="mt-4 text-sm font-extrabold text-slate-900">{title}</h3><p className="mt-2 text-xs leading-relaxed text-slate-600">{text}</p>{i < steps.length - 1 && <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 rounded-full bg-white p-0.5 text-blue-500 lg:block" />}</article>)}</div>
        <div className="mt-5 grid gap-4 rounded-2xl border border-blue-100 bg-blue-50/70 p-5 md:grid-cols-3"><div><p className="text-[11px] font-extrabold uppercase tracking-wider text-blue-700">School information</p><p className="mt-1 text-xs leading-relaxed text-slate-700">School name, domain, email, phone, Principal, optional website and founded year.</p></div><div><p className="text-[11px] font-extrabold uppercase tracking-wider text-blue-700">Principal login</p><p className="mt-1 text-xs leading-relaxed text-slate-700">Email username, password, and confirmation to set up school-level access.</p></div><div><p className="text-[11px] font-extrabold uppercase tracking-wider text-blue-700">School address</p><p className="mt-1 text-xs leading-relaxed text-slate-700">Street, city, state, ZIP code, and country stored with the school record.</p></div></div>
        <div className="mt-4 flex items-center justify-center gap-2 text-[11px] font-bold text-slate-500"><span className="h-px flex-1 bg-slate-200" /><ArrowDown className="h-3.5 w-3.5 text-blue-500" /><span>School records stay scoped to the school</span><span className="h-px flex-1 bg-slate-200" /></div>
      </div>
    </section>
  );
}
