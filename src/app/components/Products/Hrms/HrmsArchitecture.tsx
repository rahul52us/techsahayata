import { ArrowLeftRight, BriefcaseBusiness, Cloud, Database, Monitor, Server, UserRound, UsersRound } from "lucide-react";

const roles = [
  { icon: UserRound, label: "Employees", detail: "Requests, punches and payslips" },
  { icon: UsersRound, label: "Managers", detail: "Team schedules and approvals" },
  { icon: BriefcaseBusiness, label: "HR and payroll", detail: "Policies, records and pay runs" },
];

const storage = [
  { icon: Database, label: "MongoDB", detail: "Employee records, HR policies, transactions and audit history" },
  { icon: Cloud, label: "Cloudflare R2", detail: "Private files such as onboarding documents, when configured" },
];

function Connection() {
  return <ArrowLeftRight className="mx-auto rotate-90 text-blue-500 lg:rotate-0" size={28} aria-hidden="true" />;
}

function Nodes({ items }: { items: typeof roles }) {
  return (
    <ul className="grid gap-5">
      {items.map(({ icon: Icon, label, detail }) => (
        <li key={label} className="flex items-start gap-3">
          <Icon className="mt-1 shrink-0 text-primary" size={22} aria-hidden="true" />
          <div>
            <strong className="text-base">{label}</strong>
            <p className="mt-1 text-sm leading-5 text-slate-600">{detail}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function HrmsArchitecture() {
  return (
    <figure id="architecture" aria-labelledby="architecture-title" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-12 md:px-10 md:py-16">
      <figcaption>
        <h2 id="architecture-title" className="text-3xl font-bold md:text-4xl">How HRMS connects your teams</h2>
        <p className="mt-3 text-base text-slate-600">The portal uses each company’s permissions and policies to decide who can view, change or approve a record.</p>
      </figcaption>
      <div className="mx-auto mt-8 grid max-w-sm items-center gap-5 lg:max-w-none lg:grid-cols-[1fr_auto_1.2fr_auto_1fr]">
        <Nodes items={roles} />
        <Connection />
        <div className="rounded-lg bg-[#102a64] px-6 py-5 text-white">
          <div className="flex items-center gap-3 font-semibold">
            <Monitor size={21} className="text-cyan-200" aria-hidden="true" /> HRMS web portal
          </div>
          <p className="ml-[33px] mt-1 text-sm text-blue-100">Role-based dashboards</p>
          <div className="my-4 border-t border-white/20" />
          <div className="flex items-center gap-3 font-semibold">
            <Server size={21} className="text-cyan-200" aria-hidden="true" /> HRMS API
          </div>
          <p className="ml-[33px] mt-1 text-sm leading-6 text-blue-100">Company access checks, approval routing and scheduled jobs</p>
        </div>
        <Connection />
        <Nodes items={storage} />
      </div>
    </figure>
  );
}
