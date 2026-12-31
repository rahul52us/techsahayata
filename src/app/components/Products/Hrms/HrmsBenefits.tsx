import {
  ArrowDown, Building2, Calculator, CircleCheck, ContactRound, FileClock,
  ListChecks, ShieldCheck, UserRound,
} from "lucide-react";

const benefits = [
  {
    icon: Building2,
    task: "Multiple companies",
    manual: "Maintain a separate set of files and access lists for each business.",
    portal: "Manage several companies in one portal, each with its own admins, employees and policies.",
  },
  {
    icon: ContactRound,
    task: "Employee records",
    manual: "Update staff lists and reporting charts separately after a transfer.",
    portal: "See an employee’s current team, office, manager and past transfers in one profile.",
  },
  {
    icon: ListChecks,
    task: "Approvals",
    manual: "Forward requests by email and chase the next approver.",
    portal: "Set the approval order once. A leave request can go to the reporting manager first, then to HR.",
  },
  {
    icon: Calculator,
    task: "Payroll preparation",
    manual: "Copy attendance totals into a payroll sheet every month.",
    portal: "Calculate pay from the locked attendance cycle and send the run to a separate reviewer.",
  },
  {
    icon: ShieldCheck,
    task: "Role-based access",
    manual: "Set up file access for each new team member by hand.",
    portal: "Set permissions by role and grant extra access to one employee without making them an admin.",
  },
  {
    icon: FileClock,
    task: "Policy audits",
    manual: "Search old emails to find the rules in effect on a past date.",
    portal: "Look up the policy in effect on any given date and check the audit log to see who changed it.",
  },
  {
    icon: UserRound,
    task: "Employee self-service",
    manual: "Ask HR for a leave balance or a copy of an old payslip.",
    portal: "Employees can check balances, track requests and download their own payslips by month.",
  },
];

export default function HrmsBenefits() {
  return (
    <section id="benefits" aria-labelledby="benefits-title" className="bg-[#0a1a3f] text-white">
      <div className="mx-auto max-w-6xl px-5 py-10 md:px-10 md:py-14">
        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
          <h2 id="benefits-title" className="text-balance text-3xl font-bold md:text-4xl">Why choose HRMS Portal?</h2>
          <a href="#architecture" className="inline-flex items-center gap-2 text-sm font-semibold text-[#72e5ef] hover:underline">
            View architecture <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
        <table aria-labelledby="benefits-title" className="mt-6 w-full text-left text-[15px] leading-6 max-md:block md:mt-9 md:table-fixed">
          <thead className="max-md:sr-only">
            <tr className="text-sm text-blue-200">
              <th scope="col" className="w-[26%] pb-3 font-medium">HR task</th>
              <th scope="col" className="w-[32%] pb-3 font-medium">Manual process</th>
              <th scope="col" className="pb-3 font-semibold text-[#72e5ef]">With HRMS Portal</th>
            </tr>
          </thead>
          <tbody className="max-md:block">
            {benefits.map(({ icon: Icon, task, manual, portal }) => (
              <tr key={task} className="border-t border-white/15 max-md:block max-md:py-5 max-md:last:pb-0">
                <th scope="row" className="font-semibold max-md:block md:py-4 md:pr-4">
                  <span className="flex items-center gap-3 text-base">
                    <Icon size={20} className="shrink-0 text-blue-300" aria-hidden="true" />
                    {task}
                  </span>
                </th>
                <td className="text-blue-100/80 max-md:mt-3 max-md:block md:py-4 md:pr-7">
                  <span className="mr-1 font-medium md:hidden" aria-hidden="true">Manual:</span>
                  {manual}
                </td>
                <td className="max-md:mt-2 max-md:block md:py-4">
                  <span className="flex gap-3">
                    <CircleCheck size={18} className="mt-1 shrink-0 text-[#72e5ef]" aria-hidden="true" />
                    <span><span className="mr-1 font-semibold text-[#72e5ef] md:hidden" aria-hidden="true">With HRMS:</span>{portal}</span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
