import { ChevronDown } from "lucide-react";

export const hrmsFaqs = [
  {
    question: "Can we manage more than one company?",
    answer: "Yes. Each company has its own administrators, employees and policies. Within a company, HR can group employees by office, department and team.",
  },
  {
    question: "Can different offices follow different schedules and holidays?",
    answer: "Yes. Set company defaults, then assign a work schedule or holiday calendar to a location, department, team or individual. Effective dates preserve which rules applied in the past.",
  },
  {
    question: "Who approves leave and work-from-home requests?",
    answer: "HR sets the approval steps for each request type. A request can go to a reporting manager, a department head, HR or named reviewers. HR can also configure automatic approval.",
  },
  {
    question: "What happens if someone forgets to punch out?",
    answer: "When the attendance policy allows corrections, the employee submits the missing time and a reason. The daily register changes only after the final approval.",
  },
  {
    question: "How does attendance affect payroll?",
    answer: "HR reviews attendance and locks the cycle. Payroll uses the locked records and salary rules to calculate pay. A separate reviewer checks the run before HR finalizes it and issues payslips.",
  },
  {
    question: "Can we give someone payroll access without making them an admin?",
    answer: "Yes. Set permissions by role, then grant an individual the payroll permissions they need. Their job title and reporting manager stay the same.",
  },
  {
    question: "What can employees do themselves?",
    answer: "Employees can submit onboarding documents, check leave balances, request time off, log project hours, track approvals and download their issued payslips.",
  },
];

export default function HrmsFaq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-blue-50">
      <div className="mx-auto max-w-6xl px-5 py-10 md:px-10 md:py-14">
        <h2 id="faq-title" className="text-balance text-3xl font-bold md:text-4xl">HRMS Portal FAQs</h2>
        <div className="mt-6 divide-y divide-blue-200 border-y border-blue-200">
          {hrmsFaqs.map(({ question, answer }, index) => (
            <details key={question} name="hrms-faq" open={index === 0} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-base font-semibold hover:text-primary group-open:text-primary-hover [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown size={20} aria-hidden="true" className="shrink-0 group-open:rotate-180" />
              </summary>
              <p className="max-w-3xl pb-5 text-[15px] leading-6 text-slate-700">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
