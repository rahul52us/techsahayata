"use client";

import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ArrowRight, Check, Play, RotateCcw } from "lucide-react";
import Walkthrough, { clips, type Workflow } from "./Walkthrough";
import styles from "./workflows.module.css";

const employee = { role: "Employee", name: "Aditi Sharma" };
const manager = { role: "Reporting manager", name: "Mira Rao" };
const hr = { role: "HR admin", name: "Meera Patel" };
const reviewer = { role: "Payroll reviewer", name: "Dev Patel" };

type Scenario = Workflow | "punch";
type Step = {
  actor: typeof employee;
  title: string;
  status: string;
  action?: string;
  alternative?: { label: string; next: number };
};

const steps: Record<Scenario, Step[]> = {
  onboarding: [
    { actor: hr, title: "New employee", status: "Draft", action: "Create employee" },
    { actor: hr, title: "Assign a checklist", status: "Created", action: "Assign checklist" },
    { actor: employee, title: "My onboarding", status: "Assigned", action: "Submit for review" },
    { actor: hr, title: "Verify the document", status: "In review", action: "Approve documents",
      alternative: { label: "Return for correction", next: 2 } },
    { actor: hr, title: "Joining checklist", status: "Complete" },
  ],
  leave: [
    { actor: employee, title: "Request time off", status: "Draft", action: "Submit request" },
    { actor: manager, title: "Review leave request", status: "Pending", action: "Approve",
      alternative: { label: "Reject", next: 2 } },
    { actor: hr, title: "Daily register", status: "Approved" },
  ],
  attendance: [
    { actor: employee, title: "Today's shift", status: "Scheduled", action: "Punch in" },
    { actor: employee, title: "Record the end of the shift", status: "Punched in", action: "Punch out" },
    { actor: hr, title: "Daily register", status: "Present" },
  ],
  punch: [
    { actor: employee, title: "Correct a missed punch-out", status: "Draft", action: "Submit correction" },
    { actor: manager, title: "Review correction", status: "Pending", action: "Approve",
      alternative: { label: "Reject", next: 2 } },
    { actor: hr, title: "Daily register", status: "Approved" },
  ],
  payroll: [
    { actor: hr, title: "Close attendance", status: "Ready", action: "Lock cycle" },
    { actor: hr, title: "Calculate June pay", status: "Locked", action: "Calculate payroll" },
    { actor: hr, title: "Check payroll inputs", status: "Draft", action: "Submit for review" },
    { actor: reviewer, title: "Review payroll", status: "In review", action: "Approve payroll",
      alternative: { label: "Return to draft", next: 2 } },
    { actor: hr, title: "Finalize payroll", status: "Approved", action: "Finalize payroll" },
    { actor: hr, title: "Release payslips", status: "Finalized", action: "Issue payslips" },
    { actor: employee, title: "My payslip", status: "Issued" },
  ],
};

const leaveTypes = { "Casual leave": 8, "Sick leave": 5 };
const durations = { "Full day": 1, "First half": 0.5, "Second half": 0.5 };
const dates = ["Mon, 13 Jul 2026", "Tue, 14 Jul 2026", "Wed, 15 Jul 2026"];

function Details({ rows }: { rows: [string, string][] }) {
  return (
    <dl className={styles.details}>
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Onboarding({ step, returned }: { step: number; returned: boolean }) {
  const [checklist, setChecklist] = useState("New employee induction");
  const [document, setDocument] = useState("Signed offer.pdf");
  const rows: [string, string][] = [["Employee", "Aditi Sharma · NS-112"]];
  if (step === 0) return <Details rows={[...rows, ["Department", "Design"], ["Location", "Mumbai"], ["Reporting manager", manager.name]]} />;

  if (step === 1) return (
    <>
      <Details rows={rows} />
      <div className={styles.fields}>
        <label className="col-span-full">Checklist template
          <select value={checklist} onChange={(e) => setChecklist(e.target.value)}>
            <option>New employee induction</option>
            <option>Design team induction</option>
          </select>
        </label>
      </div>
    </>
  );

  rows.push(["Checklist", checklist], ["Required task", "Submit signed offer"]);
  if (step === 2) return (
    <>
      <Details rows={rows} />
      <div className={styles.fields}>
        {returned && <p className={styles.note}>HR returned the document. Choose the corrected sample for review.</p>}
        <label className="col-span-full">Supporting document (sample)
          <select value={document} required onChange={(e) => setDocument(e.target.value)}>
            <option>Signed offer.pdf</option>
            <option>Signed offer (corrected).pdf</option>
          </select>
        </label>
      </div>
    </>
  );
  return (
    <>
      <Details rows={[...rows, ["Submitted document", document]]} />
      <p className={styles.note}>{step === 3 ? "Aditi submitted her signed offer for HR review." : "HR verified the signed offer. All required tasks are complete."}</p>
    </>
  );
}

function Attendance({ step }: { step: number }) {
  const [end, setEnd] = useState("18:30");
  const [hours, minutes] = end.split(":").map(Number);
  const worked = hours * 60 + minutes - (9 * 60 + 30) - 60;
  const rows: [string, string][] = [
    ["Employee", employee.name], ["Shift", "09:30 to 18:30"], ["Unpaid break", "1 hour"],
  ];
  if (step > 0) rows.push(["First punch", "09:30"]);
  if (step === 2) rows.push(["Final punch", end]);
  return (
    <>
      <p className={styles.context}>Fri, 3 Jul 2026 &middot; Mumbai</p>
      <Details rows={rows} />
      <div className={styles.fields}>
        {step === 1 && <label className="col-span-full">Punch-out time
          <select value={end} onChange={(e) => setEnd(e.target.value)}>
            <option>18:30</option><option>18:45</option><option>19:00</option>
          </select>
        </label>}
        <p className={styles.note}>{step === 0 ? "The sample workday starts at 09:30." :
          "Worked time: " + Math.floor(worked / 60) + "h " + (worked % 60) + "m after the break."}</p>
      </div>
    </>
  );
}

function Payroll({ step, returned }: { step: number; returned: boolean }) {
  const gross = 86000;
  const deductions = 6500;
  const reimbursements = 1250;
  const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });
  const updates = [
    "All attendance records are final. No corrections are pending.",
    "June attendance is locked. HR can now calculate net pay.",
    returned ? "The reviewer returned this run to draft. No payslips were issued." : "A separate reviewer checks the pay run.",
    "Meera Patel submitted this run for review.",
    "Dev Patel approved this run. Finalizing locks the payroll figures.",
    "Payroll is final. Employees can see their payslips once HR issues them.",
    "Payslip NS-202606-112 was issued on 28 Jun 2026.",
  ];
  const rows: [string, string][] = step === 0
    ? [["Cycle", "26 May to 25 Jun 2026"], ["Days processed", "31 / 31"], ["Pending corrections", "0"]]
    : [["Gross pay", currency.format(gross)], ["Deductions", currency.format(-deductions)], ["Reimbursements", currency.format(reimbursements)]];
  if (step >= 2) rows.push(["Net pay", currency.format(gross - deductions + reimbursements)]);
  return (
    <>
      <p className={styles.context}>Aditi Sharma &middot; June 2026</p>
      <Details rows={rows} />
      <p className={styles.note}>{updates[step]}</p>
    </>
  );
}

function Request({ punch, step, rejected }: { punch: boolean; step: number; rejected: boolean }) {
  const [type, setType] = useState<keyof typeof leaveTypes>("Casual leave");
  const [duration, setDuration] = useState<keyof typeof durations>("Full day");
  const [date, setDate] = useState(dates[0]);
  const [end, setEnd] = useState("18:30");
  const [reason, setReason] = useState(punch ? "I missed my punch-out after a client meeting." : "Personal appointment");
  const balance = leaveTypes[type];
  const remaining = balance - durations[duration];

  if (step === 0) {
    return (
      <div className={styles.fields}>
        {punch ? (
          <>
            <p className={styles.note}>Missing punch-out on Fri, 3 Jul 2026. First punch: 09:30.</p>
            <label className="col-span-full">Correct punch-out
              <input type="time" required min="09:31" max="23:59" value={end} onChange={(e) => setEnd(e.target.value)} />
            </label>
          </>
        ) : (
          <>
            <label>Leave type
              <select value={type} onChange={(e) => setType(e.target.value as keyof typeof leaveTypes)}>
                {Object.keys(leaveTypes).map((name) => <option key={name}>{name}</option>)}
              </select>
            </label>
            <label>Day duration
              <select value={duration} onChange={(e) => setDuration(e.target.value as keyof typeof durations)}>
                {Object.keys(durations).map((name) => <option key={name}>{name}</option>)}
              </select>
            </label>
            <label>Date
              <select value={date} onChange={(e) => setDate(e.target.value)}>
                {dates.map((day) => <option key={day}>{day}</option>)}
              </select>
            </label>
          </>
        )}
        <label className={punch ? "col-span-full" : undefined}>Reason
          <input required pattern=".*\S.*" maxLength={100} value={reason} onChange={(e) => setReason(e.target.value)} />
        </label>
        {!punch && <p className={styles.note}>{balance} days available &middot; {remaining} days after approval</p>}
      </div>
    );
  }

  const reviewing = step === 1;
  const rows: [string, string][] = [
    ["Employee", employee.name],
    ["Date", punch ? "Fri, 3 Jul 2026" : date],
  ];
  if (punch) {
    rows.push(["First punch", "09:30"], [reviewing ? "Requested punch-out" : "Final punch-out", rejected ? "Missing" : end]);
  } else {
    rows.push(["Leave type", type], ["Duration", duration]);
  }
  if (reviewing) rows.push(["Reason", reason]);
  else if (!punch) rows.push(["Leave balance", (rejected ? balance : remaining) + " days"]);

  return (
    <>
      <Details rows={rows} />
      {!punch && !reviewing && (
        <ol aria-label="Leave calendar, July 2026" className={styles.calendar}>
          {dates.map((day) => (
            <li key={day} data-leave={!rejected && day === date}>
              {day.slice(0, 11)}
              <strong>{!rejected && day === date ? (duration === "Full day" ? "On leave" : duration) : "Working"}</strong>
            </li>
          ))}
        </ol>
      )}
      {reviewing ? (
        <p className={styles.note}>{punch ? "The original record has no punch-out." : remaining + " days will remain after approval."}</p>
      ) : (
        <p className={styles.note}>
          {punch
            ? rejected ? "The missing punch is still flagged for review." : "HR can now see the corrected punch-out in the daily register."
            : rejected ? "No leave was recorded. The balance is unchanged." : "The register shows paid leave for the approved time."}
        </p>
      )}
    </>
  );
}

function Simulation({ scenario, onReset }: { scenario: Scenario; onReset: () => void }) {
  const [step, setStep] = useState(0);
  const [returned, setReturned] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const flow = steps[scenario];
  const current = flow[step];
  const final = step === flow.length - 1;
  const status = returned ? (final ? "Rejected" : "Returned") : current.status;
  const tone = returned ? "red" : current.alternative ? "amber" : final ? "green" : "blue";

  function advance(back = false) {
    setReturned(back);
    setStep(back && current.alternative ? current.alternative.next : step + 1);
    title.current?.focus({ preventScroll: true });
    title.current?.scrollIntoView({ block: "nearest" });
  }

  return (
    <div className={styles.simulation}>
      <ol className={styles.timeline} aria-label="Workflow progress">
        {flow.map(({ actor, title }, index) => (
          <li key={title} aria-current={index === step ? "step" : undefined}>
            <span>{index < step ? <Check size={16} aria-label="Completed" /> : index + 1}</span>
            <div><strong>{actor.role}</strong>{title}</div>
          </li>
        ))}
      </ol>

      <form className={styles.workspace} onSubmit={(event) => {
        event.preventDefault();
        if (current.action) advance();
      }}>
        <div className={styles.toolbar} key={step}>
          <span className={styles.avatar} aria-hidden="true">{current.actor.name.split(" ").map((word) => word[0]).join("")}</span>
          <div className="flex-1"><strong>{current.actor.name}</strong><br />{current.actor.role}</div>
          <span className={styles.badge} data-tone={tone}>{status}</span>
        </div>
        <div className={styles.content}>
          <h3 tabIndex={-1} ref={title} aria-live="polite">
            {current.title}
            <span className="sr-only">, {current.actor.role}, {status}, step {step + 1} of {flow.length}</span>
          </h3>
          {scenario === "onboarding" && <Onboarding step={step} returned={returned} />}
          {scenario === "payroll" && <Payroll step={step} returned={returned} />}
          {scenario === "attendance" && <Attendance step={step} />}
          {(scenario === "leave" || scenario === "punch") &&
            <Request punch={scenario === "punch"} step={step} rejected={returned} />}
        </div>
        <div className={styles.footer}>
          {current.action ? (
            <>
              {current.alternative && <button type="button" className={styles.reject} onClick={() => advance(true)}>
                {current.alternative.label}
              </button>}
              <button type="submit" className={styles.primary}>{current.action} <ArrowRight size={16} /></button>
            </>
          ) : (
            <button type="button" className={styles.primary} onClick={onReset}><RotateCcw size={15} /> Try again</button>
          )}
        </div>
      </form>
    </div>
  );
}

export default function HrmsWorkflows() {
  const choices = useRef<HTMLDivElement>(null);
  const showCovers = useInView(choices, { once: true, margin: "300px 0px" });
  const [scenario, setScenario] = useState<Scenario>("leave");
  const [video, setVideo] = useState<Workflow | null>(null);
  const controls = useRef<HTMLDivElement>(null);
  const [attempt, setAttempt] = useState(0);
  const reset = () => setAttempt((value) => value + 1);
  const selected = scenario === "punch" ? "attendance" : scenario;

  function chooseWorkflow(id: Workflow) {
    setScenario(id);
    const target = controls.current;
    if (target && target.getBoundingClientRect().top > window.innerHeight * 0.55) {
      target.scrollIntoView({ block: "start" });
    }
  }

  return (
    <section id="teams" aria-labelledby="teams-title" className="bg-blue-50">
      <div className="mx-auto max-w-6xl px-5 py-10 md:px-10 md:py-14">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="teams-title" className="text-3xl font-bold md:text-4xl">Try an HR workflow</h2>
          <span className="text-sm text-slate-600">Northwind Studio &middot; Sample data</span>
        </div>
        <div ref={choices} className={styles.choices} role="group" aria-label="Choose a workflow">
          {(Object.keys(clips) as Workflow[]).map((id) => (
            <div key={id} className={styles.choice} data-active={selected === id}>
              <button type="button" aria-pressed={selected === id} onClick={() => chooseWorkflow(id)}>
                <span className={styles.cover} data-cover={id} aria-hidden="true">
                  {showCovers && <img src="/assets/hrms/workflows.webp" width={1536} height={1024} alt="" decoding="async" />}
                </span>
                <span className={styles.label}>{clips[id].name}</span>
              </button>
              <button type="button" className={styles.watch} aria-haspopup="dialog"
                aria-label={"Watch " + clips[id].name + " video"} onClick={() => setVideo(id)}>
                <Play size={13} fill="currentColor" aria-hidden="true" />{clips[id].duration}
              </button>
            </div>
          ))}
        </div>
        <div ref={controls} className="mb-4 flex scroll-mt-20 flex-wrap items-center justify-between gap-1 text-sm">
          {selected === "attendance" ? (
            <div className="flex gap-2" role="group" aria-label="Attendance scenario">
              <button type="button" aria-pressed={scenario === "attendance"} className={styles.mode} onClick={() => setScenario("attendance")}>Workday</button>
              <button type="button" aria-pressed={scenario === "punch"} className={styles.mode} onClick={() => setScenario("punch")}>Missed punch</button>
            </div>
          ) : <strong className="text-lg">{clips[selected].name}</strong>}
          <button type="button" onClick={reset} aria-label="Restart workflow" title="Restart workflow"
            className="flex items-center justify-center gap-2 font-medium text-slate-600 hover:text-primary">
            <RotateCcw size={16} aria-hidden="true" /><span className="hidden sm:inline">Restart</span>
          </button>
        </div>
        <Simulation key={scenario + attempt} scenario={scenario} onReset={reset} />
        {video && <Walkthrough clip={video} onTry={chooseWorkflow} onClose={() => setVideo(null)} />}
      </div>
    </section>
  );
}
