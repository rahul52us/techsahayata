"use client";

import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import {
  CalendarDays,
  Check,
  Gamepad2,
  Gem,
  Ghost,
  GraduationCap,
  Heart,
  MapPin,
  Play,
  Rocket,
  Search,
  Star,
  Store,
  Users,
  Workflow,
  Zap,
  type LucideIcon
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import SectionHeading from "./common/SectionHeading";

/* -------------------------------------------------------------------------- */
/*  Content: edit names, copy and order here                                  */
/* -------------------------------------------------------------------------- */

type ProductId = "workflow" | "meter" | "task" | "lms" | "hrms" | "sahayata" | "games" | "beathak";

type Product = {
  id: ProductId;
  name: string;
  tag: string;
  icon: LucideIcon;
  blurb: string;
  points: string[];
  crumb: string;
};

const PRODUCTS: Product[] = [
  {
    id: "workflow",
    name: "Workflow Automation Platform",
    tag: "Automation",
    icon: Workflow,
    blurb: "Design, run and monitor business workflows without glue code.",
    points: ["Visual workflow builder", "Approvals and routing rules", "Run history and audit trail"],
    crumb: "workflows / order-approval",
  },
  {
    id: "lms",
    name: "LMS",
    tag: "Learning management system",
    icon: GraduationCap,
    blurb: "Courses, lessons, quizzes and progress tracking for learners and instructors.",
    points: ["Course and lesson management", "Quizzes with instant feedback", "Learner progress tracking"],
    crumb: "lms / my-courses",
  },
  {
    id: "hrms",
    name: "HRMS",
    tag: "Human resource management",
    icon: Users,
    blurb: "Run people operations from one place: attendance, leave and approvals.",
    points: ["Attendance tracking", "Leave requests and approvals", "Employee records"],
    crumb: "hrms / dashboard",
  },
  {
    id: "sahayata",
    name: "BusinessSahayata",
    tag: "Local shops and accounts",
    icon: Store,
    blurb: "A platform where local shop owners sell their products and keep their accounts in order.",
    points: ["List and sell products", "Buyer and seller order tracking", "Simple accounts and ledger"],
    crumb: "businesssahayata / my-shop",
  },
  {
    id: "games",
    name: "Interactive Games",
    tag: "Games",
    icon: Gamepad2,
    blurb: "Quick, playful browser games that are easy to pick up and fun to replay.",
    points: ["Playable right in the browser", "Score tracking", "Works on any screen size"],
    crumb: "games / memory-match",
  },
  {
    id: "beathak",
    name: "Beathak",
    tag: "Events discovery",
    icon: CalendarDays,
    blurb: "Find out what's happening near you and never miss a good event.",
    points: ["Discover events by category", "See them on a map", "Save the ones you like"],
    crumb: "beathak / explore",
  },
];

const STACK = ["MongoDB", "Express", "React", "Node.js", "Next.js", "TypeScript", "Tailwind CSS", "REST APIs"];

const AUTO_SECONDS = 9;

/* -------------------------------------------------------------------------- */
/*  Hooks + small pieces                                                      */
/* -------------------------------------------------------------------------- */

function useCycle(length: number, ms: number, active: boolean) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setI((v) => (v + 1) % length), ms);
    return () => clearInterval(id);
  }, [length, ms, active]);
  return i;
}

const sleepMs = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function Window({ crumb, children }: { crumb: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl bg-gradient-to-b from-sky-400/40 to-white/5 p-px shadow-[0_30px_80px_rgba(2,8,30,0.8)]">
      <div className="overflow-hidden rounded-[inherit] bg-[#050d24]/95 backdrop-blur-xl">
        <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] px-3 py-2.5 sm:px-4">
          <div className="flex gap-1.5">
            <i className="size-2.5 rounded-full bg-rose-400/80" />
            <i className="size-2.5 rounded-full bg-amber-300/80" />
            <i className="size-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <div className="min-w-0 flex-1 truncate rounded-md bg-white/5 px-3 py-1 text-center font-mono text-[10px] text-slate-400">
            {crumb}
          </div>
          <span className="flex items-center gap-1.5 text-[10px] font-semibold text-sky-300">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-sky-400/70" />
              <span className="relative inline-flex size-2 rounded-full bg-sky-400" />
            </span>
            <span className="hidden sm:inline">Live preview</span>
          </span>
        </div>
        <div className="min-h-[360px] p-3 sm:min-h-[430px] sm:p-5">{children}</div>
      </div>
    </div>
  );
}

function StatusChip({ tone, children }: { tone: "sky" | "emerald" | "rose" | "amber"; children: ReactNode }) {
  const tones = {
    sky: "border-sky-400/40 bg-sky-400/10 text-sky-200",
    emerald: "border-emerald-400/40 bg-emerald-400/10 text-emerald-200",
    rose: "border-rose-400/40 bg-rose-400/10 text-rose-200",
    amber: "border-amber-300/40 bg-amber-300/10 text-amber-200",
  } as const;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${tones[tone]}`}>
      {children}
    </span>
  );
}

function DemoHeader({ title, sub, chip }: { title: string; sub: string; chip: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        <p className="text-sm font-bold text-white">{title}</p>
        <p className="text-[11px] text-slate-400">{sub}</p>
      </div>
      {chip}
    </div>
  );
}

function Tile({ label, value, tone = "text-white" }: { label: string; value: ReactNode; tone?: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/5 p-2.5">
      <p className="text-[10px] text-slate-400">{label}</p>
      <p className={`text-base font-black tabular-nums sm:text-lg ${tone}`}>{value}</p>
    </div>
  );
}

function Panel({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-white/10 bg-[#030a1f]/60 p-3 ${className}`}>
      <p className="mb-2 text-[11px] font-bold text-slate-300">{title}</p>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Demo: workflow automation                                                 */
/* -------------------------------------------------------------------------- */

const NW = 104;
const NH = 52;

const WF_NODES = [
  { id: "a", x: 16, y: 114, level: 0, label: "New request", sub: "Webhook trigger" },
  { id: "b", x: 144, y: 42, level: 1, label: "Validate data", sub: "Schema + rules" },
  { id: "c", x: 144, y: 186, level: 1, label: "Manager approval", sub: "Assigned: Ops" },
  { id: "d", x: 272, y: 114, level: 2, label: "Update ERP", sub: "REST connector" },
  { id: "e", x: 400, y: 114, level: 3, label: "Notify team", sub: "Email + chat" },
] as const;

const WF_EDGES = [
  ["a", "b"],
  ["a", "c"],
  ["b", "d"],
  ["c", "d"],
  ["d", "e"],
] as const;

const WF_STATUS = ["Request received", "Validating and routing", "Syncing with ERP", "Notifying the team", "Completed"];

const wfById = Object.fromEntries(WF_NODES.map((n) => [n.id, n])) as Record<string, (typeof WF_NODES)[number]>;

const edgePath = (a: (typeof WF_NODES)[number], b: (typeof WF_NODES)[number]) => {
  const x1 = a.x + NW;
  const y1 = a.y + NH / 2;
  const x2 = b.x;
  const y2 = b.y + NH / 2;
  const mx = (x1 + x2) / 2;
  return `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
};

function Packet({ d }: { d: string }) {
  const pathRef = useRef<SVGPathElement>(null);
  const x = useMotionValue(-20);
  const y = useMotionValue(-20);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const len = path.getTotalLength();
    const controls = animate(0, 1, {
      duration: 1.1,
      ease: "easeInOut",
      onUpdate: (v) => {
        const p = path.getPointAtLength(v * len);
        x.set(p.x);
        y.set(p.y);
      },
    });
    return () => controls.stop();
  }, [d, x, y]);

  return (
    <>
      <path ref={pathRef} d={d} fill="none" stroke="none" />
      <motion.circle cx={x} cy={y} r={4} fill="#bae6fd" style={{ filter: "drop-shadow(0 0 6px #38bdf8)" }} />
    </>
  );
}

function WorkflowDemo({ live }: { live: boolean }) {
  const step = useCycle(5, 1500, live);
  const finished = step === 4;

  return (
    <div className="space-y-3">
      <DemoHeader
        title="Order approval flow"
        sub={`Run #4821 · ${WF_STATUS[step]}`}
        chip={
          finished ? (
            <StatusChip tone="emerald">
              <Check className="size-3" /> Completed in 2.4s
            </StatusChip>
          ) : (
            <StatusChip tone="sky">Running</StatusChip>
          )
        }
      />

      <div className="rounded-xl border border-white/10 bg-[#030a1f]/70 p-2">
        <svg viewBox="0 0 520 252" className="w-full" role="img" aria-label="Workflow diagram">
          <defs>
            <pattern id="wf-dots" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="rgba(125,211,252,0.15)" />
            </pattern>
          </defs>
          <rect width="520" height="252" fill="url(#wf-dots)" />

          {WF_EDGES.map(([s, t]) => {
            const a = wfById[s];
            const b = wfById[t];
            const d = edgePath(a, b);
            const done = a.level < step;
            const flowing = live && b.level === step;
            return (
              <g key={s + t}>
                <path
                  d={d}
                  fill="none"
                  strokeWidth={2}
                  stroke={done ? "rgba(56,189,248,0.85)" : "rgba(148,163,184,0.28)"}
                  strokeDasharray={done ? undefined : "4 5"}
                />
                {flowing && <Packet key={`${step}-${s}-${t}`} d={d} />}
              </g>
            );
          })}

          {WF_NODES.map((n) => {
            const state = n.level < step ? "done" : n.level === step ? "running" : "pending";
            return (
              <g key={n.id} transform={`translate(${n.x} ${n.y})`}>
                <rect
                  width={NW}
                  height={NH}
                  rx={10}
                  fill={state === "pending" ? "#081634" : "#0b2150"}
                  stroke={state === "pending" ? "rgba(148,163,184,0.25)" : "#38bdf8"}
                  strokeWidth={state === "running" ? 2 : 1.2}
                  style={state === "running" ? { filter: "drop-shadow(0 0 10px rgba(56,189,248,0.7))" } : undefined}
                />
                <text x={10} y={22} fontSize={11} fontWeight={700} fill="#e0f2fe">
                  {n.label}
                </text>
                <text x={10} y={37} fontSize={9} fill="#94a3b8">
                  {n.sub}
                </text>
                <g transform={`translate(${NW - 12} 12)`}>
                  {state === "done" && (
                    <>
                      <circle r={6} fill="#10b981" />
                      <path d="M-2.5 0 L-0.8 2 L2.8 -2" stroke="white" strokeWidth={1.6} fill="none" strokeLinecap="round" />
                    </>
                  )}
                  {state === "running" && (
                    <motion.circle
                      r={4}
                      fill="#38bdf8"
                      animate={{ r: [3, 5.5, 3], opacity: [1, 0.5, 1] }}
                      transition={{ duration: 0.9, repeat: Infinity }}
                    />
                  )}
                  {state === "pending" && <circle r={5} fill="none" stroke="rgba(148,163,184,0.4)" strokeWidth={1.2} />}
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        {[
          ["Steps", `${Math.min(step + 1, 5)}/5`],
          ["Branches", "2 parallel"],
          ["Audit log", "On"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-lg border border-white/10 bg-white/5 p-2">
            <p className="text-[10px] text-slate-400">{k}</p>
            <p className="text-xs font-bold text-white">{v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Demo: smart meter reading validation                                      */
/* -------------------------------------------------------------------------- */

const MAX_PTS = 36;
type Reading = { v: number; bad: boolean };
const toReading = (v: number): Reading => ({ v, bad: v < 30 || v > 75 });
const SEED: Reading[] = Array.from({ length: MAX_PTS }, (_, i) => toReading(52 + 11 * Math.sin(i / 5)));

/* -------------------------------------------------------------------------- */
/*  Demo: SequelTask board                                                    */
/* -------------------------------------------------------------------------- */

type Col = "todo" | "doing" | "done";

const COLS: { id: Col; label: string }[] = [
  { id: "todo", label: "To do" },
  { id: "doing", label: "In progress" },
  { id: "done", label: "Done" },
];

const TASKS = [
  { id: "t1", title: "Fix login redirect", tag: "Bug", who: "AK" },
  { id: "t2", title: "Role permissions", tag: "Feature", who: "SR" },
  { id: "t3", title: "Export reports", tag: "Feature", who: "MP" },
  { id: "t4", title: "Update API docs", tag: "Docs", who: "JD" },
  { id: "t5", title: "Set up CI checks", tag: "Infra", who: "AK" },
] as const;

const TAG_STYLE: Record<string, string> = {
  Bug: "bg-rose-400/15 text-rose-300",
  Feature: "bg-sky-400/15 text-sky-300",
  Docs: "bg-violet-400/15 text-violet-300",
  Infra: "bg-emerald-400/15 text-emerald-300",
};

const INITIAL_COLS: Record<string, Col> = { t1: "todo", t2: "todo", t3: "todo", t4: "doing", t5: "done" };
const MOVES: [string, Col][] = [
  ["t1", "doing"],
  ["t4", "done"],
  ["t2", "doing"],
  ["t1", "done"],
  ["t3", "doing"],
  ["t2", "done"],
  ["t3", "done"],
];



/* -------------------------------------------------------------------------- */
/*  Demo: LMS                                                                 */
/* -------------------------------------------------------------------------- */

const LMS_MODULES = ["Arrays and strings", "Stacks and queues", "Trees", "Graphs"];
const LMS_QUIZ = [
  { q: "What is the index of the first array element?", o: ["0", "1", "-1"], a: 0 },
  { q: "Which structure follows LIFO?", o: ["Queue", "Stack", "Heap"], a: 1 },
  { q: "Search cost in a balanced BST?", o: ["O(log n)", "O(n)", "O(1)"], a: 0 },
  { q: "BFS uses which structure?", o: ["Stack", "Queue", "Tree"], a: 1 },
];
const LMS_PCT = [30, 48, 66, 84];

function LmsDemo({ live }: { live: boolean }) {
  const n = useCycle(12, 700, live);
  const tick = Math.floor(n / 3);
  const phase = n % 3;
  const quiz = LMS_QUIZ[tick];
  const pct = LMS_PCT[tick];

  return (
    <div className="space-y-3">
      <DemoHeader
        title="Intro to Data Structures"
        sub={`Lesson ${tick + 1} of ${LMS_MODULES.length}`}
        chip={<StatusChip tone="sky">In progress</StatusChip>}
      />

      <div className="grid gap-3 sm:grid-cols-5">
        <div className="space-y-3 sm:col-span-3">
          <div className="relative aspect-[16/8] overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-blue-600/40 via-[#0b2150] to-sky-500/30">
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(125,211,252,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(125,211,252,0.5) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
            <div className="absolute inset-0 grid place-items-center">
              <span className="grid size-11 place-items-center rounded-full bg-sky-400 text-slate-950 shadow-[0_0_28px_rgba(56,189,248,0.6)]">
                <Play className="size-4 fill-current" />
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#030a1f]/90 to-transparent px-3 pt-6 pb-2">
              <p className="text-[11px] font-bold text-white">
                Lesson {tick + 1} · {LMS_MODULES[tick]}
              </p>
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/15">
                <motion.div
                  key={tick}
                  className="h-full rounded-full bg-sky-400"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2.1, ease: "linear" }}
                />
              </div>
            </div>
          </div>

          <Panel title="Quick check">
            <AnimatePresence mode="wait">
              <motion.div
                key={tick}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-2"
              >
                <p className="text-xs font-semibold text-white">{quiz.q}</p>
                <div className="grid grid-cols-3 gap-2">
                  {quiz.o.map((opt, i) => {
                    const picked = phase >= 1 && i === quiz.a;
                    const correct = phase === 2 && i === quiz.a;
                    return (
                      <span
                        key={opt}
                        className={`flex items-center justify-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-bold transition-colors duration-200 ${
                          correct
                            ? "border-emerald-400/70 bg-emerald-400/15 text-emerald-200"
                            : picked
                              ? "border-sky-400/70 bg-sky-400/15 text-sky-100"
                              : "border-white/10 bg-white/5 text-slate-300"
                        }`}
                      >
                        {correct && <Check className="size-3" />}
                        {opt}
                      </span>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </Panel>
        </div>

        <div className="space-y-3 sm:col-span-2">
          <Panel title="Course progress">
            <div className="flex items-center gap-3">
              <div className="relative size-16 shrink-0">
                <svg viewBox="0 0 36 36" className="size-full -rotate-90">
                  <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(148,163,184,0.2)" strokeWidth="3" />
                  <motion.circle
                    cx="18"
                    cy="18"
                    r="15"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0.3 }}
                    animate={{ pathLength: pct / 100 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                </svg>
                <span className="absolute inset-0 grid place-items-center text-xs font-black text-white">{pct}%</span>
              </div>
              <div className="space-y-1 text-[11px] text-slate-300">
                <p>
                  <span className="font-bold text-white">{tick + 3}</span> day streak
                </p>
                <p>
                  <span className="font-bold text-white">{tick + 5}</span> quizzes passed
                </p>
              </div>
            </div>
          </Panel>

          <Panel title="Modules">
            <ul className="space-y-1.5">
              {LMS_MODULES.map((m, i) => {
                const done = i < tick;
                const now = i === tick;
                return (
                  <li
                    key={m}
                    className={`flex items-center gap-2 rounded-lg border px-2 py-1.5 text-[11px] font-semibold transition-colors ${
                      now ? "border-sky-400/50 bg-sky-400/10 text-white" : "border-white/10 bg-white/[0.03] text-slate-300"
                    }`}
                  >
                    <span
                      className={`grid size-4 shrink-0 place-items-center rounded-full ${
                        done ? "bg-emerald-500 text-white" : now ? "bg-sky-400" : "border border-slate-500"
                      }`}
                    >
                      {done && <Check className="size-2.5" />}
                    </span>
                    <span className="truncate">{m}</span>
                  </li>
                );
              })}
            </ul>
          </Panel>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Demo: HRMS                                                                */
/* -------------------------------------------------------------------------- */

const HR_POOL = [
  { name: "Priya S.", type: "Casual leave", days: "2 days" },
  { name: "Arjun M.", type: "Sick leave", days: "1 day" },
  { name: "Neha K.", type: "Work from home", days: "3 days" },
  { name: "Rohan P.", type: "Casual leave", days: "1 day" },
  { name: "Sana A.", type: "Comp off", days: "1 day" },
  { name: "Vikram D.", type: "Sick leave", days: "2 days" },
];
type LeaveReq = { id: number; idx: number; status: "pending" | "approved" };
const HEADCOUNT = 248;
const WEEK = [
  ["Mon", 93],
  ["Tue", 89],
  ["Wed", 95],
  ["Thu", 91],
] as const;

function HrmsDemo({ live }: { live: boolean }) {
  const [reqs, setReqs] = useState<LeaveReq[]>([
    { id: 2, idx: 2, status: "pending" },
    { id: 1, idx: 1, status: "pending" },
    { id: 0, idx: 0, status: "approved" },
  ]);
  const [present, setPresent] = useState(218);
  const idRef = useRef(3);

  useEffect(() => {
    if (!live) return;
    const a = setInterval(() => {
      const id = idRef.current++;
      setReqs((r) => {
        const target = [...r.keys()].reverse().find((i) => r[i].status === "pending");
        const updated = r.map((x, i) => (i === target ? { ...x, status: "approved" as const } : x));
        const pending = updated.filter((x) => x.status === "pending").length;
        const next = pending < 3 ? [{ id, idx: id % HR_POOL.length, status: "pending" as const }, ...updated] : updated;
        return next.slice(0, 4);
      });
    }, 1800);
    const b = setInterval(() => {
      const inc = 1 + (Math.random() < 0.4 ? 1 : 0);
      setPresent((p) => (p >= 238 ? 212 : p + inc));
    }, 1100);
    return () => {
      clearInterval(a);
      clearInterval(b);
    };
  }, [live]);

  const pending = reqs.filter((r) => r.status === "pending").length;
  const todayPct = Math.round((present / HEADCOUNT) * 100);
  const bars: [string, number][] = [...WEEK.map(([d, v]) => [d, v] as [string, number]), ["Fri", todayPct]];

  return (
    <div className="space-y-3">
      <DemoHeader title="People overview" sub="Attendance and leave" chip={<StatusChip tone="sky">Today</StatusChip>} />

      <div className="grid grid-cols-3 gap-2">
        <Tile label="Headcount" value={HEADCOUNT} />
        <Tile label="Present today" value={present} tone="text-emerald-300" />
        <Tile label="Pending leave" value={pending} tone="text-amber-300" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Panel title="Attendance this week">
          <div className="flex h-28 items-end gap-2">
            {bars.map(([d, v], i) => (
              <div key={d} className="flex h-full flex-1 flex-col items-center gap-1.5">
                <div className="flex w-full flex-1 items-end">
                  <motion.div
                    className={`w-full rounded-t-md ${i === 4 ? "bg-gradient-to-t from-blue-500 to-sky-300" : "bg-sky-400/30"}`}
                    initial={{ height: "0%" }}
                    animate={{ height: `${v}%` }}
                    transition={{ type: "spring", stiffness: 120, damping: 18 }}
                  />
                </div>
                <span className={`text-[9px] font-bold ${i === 4 ? "text-sky-200" : "text-slate-400"}`}>{d}</span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[10px] text-slate-400">Friday so far: {todayPct}% checked in</p>
        </Panel>

        <Panel title="Leave requests">
          <ul className="space-y-1.5">
            <AnimatePresence initial={false} mode="popLayout">
              {reqs.map((r) => {
                const p = HR_POOL[r.idx];
                const initials = p.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("");
                return (
                  <motion.li
                    key={r.id}
                    layout
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 300, damping: 28 }}
                    className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1.5"
                  >
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-blue-500 to-sky-400 text-[9px] font-black text-white">
                      {initials}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[11px] font-bold text-white">{p.name}</span>
                      <span className="block truncate text-[9px] text-slate-400">
                        {p.type} · {p.days}
                      </span>
                    </span>
                    {r.status === "approved" ? <StatusChip tone="emerald">Approved</StatusChip> : <StatusChip tone="amber">Pending</StatusChip>}
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
        </Panel>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Demo: BusinessSahayata                                                    */
/* -------------------------------------------------------------------------- */

const SHOP_ITEMS = [
  { name: "Basmati rice 5kg", price: 620 },
  { name: "Toor dal 1kg", price: 165 },
  { name: "Sunflower oil 1L", price: 140 },
  { name: "Tea 500g", price: 210 },
];
const SHOP_EVENTS = [
  { kind: "sale", who: "Sunita", item: 0, qty: 1 },
  { kind: "credit", who: "Ramesh", item: 1, qty: 3 },
  { kind: "sale", who: "Kiran", item: 2, qty: 2 },
  { kind: "payment", who: "Ramesh", amount: 300 },
  { kind: "credit", who: "Meena", item: 3, qty: 2 },
  { kind: "sale", who: "Asha", item: 1, qty: 2 },
] as const;
type FeedItem = { id: number; text: string; amount: number; kind: "sale" | "credit" | "payment" };

function SahayataDemo({ live }: { live: boolean }) {
  const [totals, setTotals] = useState({ sales: 18450, dues: 6200, orders: 23 });
  const [stock, setStock] = useState([24, 40, 18, 32]);
  const [feed, setFeed] = useState<FeedItem[]>([
    { id: -2, text: "Asha bought 1 × Tea 500g", amount: 210, kind: "sale" },
    { id: -1, text: "Ramesh took 2 × Toor dal 1kg on credit", amount: 330, kind: "credit" },
  ]);
  const stepRef = useRef(0);
  const idRef = useRef(0);

  useEffect(() => {
    if (!live) return;
    const timer = setInterval(() => {
      const ev = SHOP_EVENTS[stepRef.current % SHOP_EVENTS.length];
      stepRef.current += 1;
      const id = idRef.current++;

      if (ev.kind === "payment") {
        setTotals((t) => ({ ...t, dues: Math.max(0, t.dues - ev.amount) }));
        setFeed((f) => [{ id, text: `${ev.who} paid pending dues`, amount: ev.amount, kind: "payment" as const }, ...f].slice(0, 3));
        return;
      }

      const item = SHOP_ITEMS[ev.item];
      const amount = item.price * ev.qty;
      setTotals((t) => ({
        sales: t.sales + amount,
        dues: t.dues + (ev.kind === "credit" ? amount : 0),
        orders: t.orders + 1,
      }));
      setStock((s) => s.map((v, i) => (i === ev.item ? (v - ev.qty < 6 ? v - ev.qty + 30 : v - ev.qty) : v)));
      setFeed((f) =>
        [
          {
            id,
            text: `${ev.who} ${ev.kind === "credit" ? "took" : "bought"} ${ev.qty} × ${item.name}${ev.kind === "credit" ? " on credit" : ""}`,
            amount,
            kind: ev.kind,
          },
          ...f,
        ].slice(0, 3),
      );
    }, 1800);
    return () => clearInterval(timer);
  }, [live]);

  return (
    <div className="space-y-3">
      <DemoHeader title="My shop" sub="Sales and accounts" chip={<StatusChip tone="emerald">Shop open</StatusChip>} />

      <div className="grid grid-cols-3 gap-2">
        <Tile label="Today's sales" value={inr(totals.sales)} tone="text-emerald-300" />
        <Tile label="Pending dues" value={inr(totals.dues)} tone="text-amber-300" />
        <Tile label="Orders" value={totals.orders} tone="text-sky-300" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Panel title="Products in stock">
          <ul className="space-y-2.5">
            {SHOP_ITEMS.map((it, i) => (
              <li key={it.name}>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="truncate font-semibold text-white">{it.name}</span>
                  <span className="font-mono text-slate-300">{inr(it.price)}</span>
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className={`h-full rounded-full ${stock[i] < 14 ? "bg-amber-400" : "bg-sky-400"}`}
                      animate={{ width: `${Math.min(100, (stock[i] / 40) * 100)}%` }}
                      transition={{ type: "spring", stiffness: 120, damping: 20 }}
                    />
                  </div>
                  <span className="w-12 text-right text-[10px] text-slate-400">{stock[i]} left</span>
                </div>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Orders and ledger">
          <ul className="space-y-1.5">
            <AnimatePresence initial={false} mode="popLayout">
              {feed.map((f) => (
                <motion.li
                  key={f.id}
                  layout
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300, damping: 28 }}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2"
                >
                  <p className="text-[11px] leading-snug font-semibold text-white">{f.text}</p>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold text-slate-200">{inr(f.amount)}</span>
                    {f.kind === "sale" && <StatusChip tone="emerald">Paid</StatusChip>}
                    {f.kind === "credit" && <StatusChip tone="amber">On credit</StatusChip>}
                    {f.kind === "payment" && <StatusChip tone="sky">Received</StatusChip>}
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </Panel>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Demo: interactive games (memory match)                                    */
/* -------------------------------------------------------------------------- */

const GAME_ICONS = [Rocket, Star, Heart, Zap, Ghost, Gem];
const BASE_DECK = [0, 3, 1, 5, 2, 0, 4, 1, 5, 3, 2, 4];
const shuffle = (a: number[]) => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};

function GamesDemo({ live }: { live: boolean }) {
  const [deck, setDeck] = useState<number[]>(BASE_DECK);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (!live) return;
    let alive = true;

    (async () => {
      let first = true;
      while (alive) {
        const d = first ? BASE_DECK : shuffle(BASE_DECK);
        first = false;
        setDeck(d);
        setMatched([]);
        setFlipped([]);
        setMoves(0);
        setScore(0);
        await sleepMs(700);

        const done: number[] = [];
        while (done.length < d.length && alive) {
          const left = d.map((_, i) => i).filter((i) => !done.includes(i));
          const a = left[Math.floor(Math.random() * left.length)];
          setFlipped([a]);
          await sleepMs(650);
          if (!alive) return;

          const partner = left.find((i) => i !== a && d[i] === d[a]) as number;
          const others = left.filter((i) => i !== a && i !== partner);
          const b = Math.random() < 0.65 || !others.length ? partner : others[Math.floor(Math.random() * others.length)];
          setFlipped([a, b]);
          setMoves((m) => m + 1);
          await sleepMs(850);
          if (!alive) return;

          if (d[a] === d[b]) {
            done.push(a, b);
            setMatched([...done]);
            setScore((s) => s + 100);
          }
          setFlipped([]);
          await sleepMs(350);
        }
        await sleepMs(2000);
      }
    })();

    return () => {
      alive = false;
    };
  }, [live]);

  const cleared = matched.length === deck.length;
  const board = [
    ["Aarav", 1240],
    ["Diya", 1080],
  ] as const;

  return (
    <div className="space-y-3">
      <DemoHeader
        title="Memory match"
        sub="Find all the pairs"
        chip={cleared ? <StatusChip tone="emerald">Cleared!</StatusChip> : <StatusChip tone="sky">Round in progress</StatusChip>}
      />

      <div className="grid gap-4 sm:grid-cols-5">
        <div className="mx-auto grid w-full max-w-[300px] grid-cols-4 gap-2 sm:col-span-3">
          {deck.map((v, i) => {
            const isMatched = matched.includes(i);
            const up = isMatched || flipped.includes(i);
            const Icon = GAME_ICONS[v];
            return (
              <div key={i} className="relative aspect-square [perspective:600px]">
                <motion.div
                  className="absolute inset-0"
                  style={{ transformStyle: "preserve-3d" }}
                  animate={{ rotateY: up ? 180 : 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                  <div className="absolute inset-0 grid place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-blue-600 to-sky-500 shadow-lg [backface-visibility:hidden]">
                    <Gamepad2 className="size-4 text-white/60" />
                  </div>
                  <div
                    className={`absolute inset-0 grid place-items-center rounded-xl border [backface-visibility:hidden] [transform:rotateY(180deg)] ${
                      isMatched
                        ? "border-emerald-400/60 bg-emerald-400/15 text-emerald-300 shadow-[0_0_18px_rgba(52,211,153,0.35)]"
                        : "border-sky-300/50 bg-[#0b2150] text-sky-200"
                    }`}
                  >
                    <Icon className="size-5 sm:size-6" />
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

        <div className="space-y-3 sm:col-span-2">
          <div className="grid grid-cols-2 gap-2">
            <Tile label="Moves" value={moves} />
            <Tile label="Score" value={score} tone="text-sky-300" />
          </div>
          <Panel title="Leaderboard">
            <ul className="space-y-1.5">
              {[...board.map(([n, s]) => ({ n: n as string, s: s as number, me: false })), { n: "You", s: score, me: true }]
                .sort((x, y) => y.s - x.s)
                .map((r, i) => (
                  <li
                    key={r.n}
                    className={`flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-[11px] font-bold ${
                      r.me ? "border-sky-400/50 bg-sky-400/10 text-white" : "border-white/10 bg-white/[0.03] text-slate-300"
                    }`}
                  >
                    <span>
                      {i + 1}. {r.n}
                    </span>
                    <span className="font-mono tabular-nums">{r.s}</span>
                  </li>
                ))}
            </ul>
          </Panel>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Demo: Beathak (events finder)                                             */
/* -------------------------------------------------------------------------- */

type EventCat = "Music" | "Tech" | "Food" | "Sports";
const CAT_COLOR: Record<EventCat, string> = {
  Music: "#a78bfa",
  Tech: "#38bdf8",
  Food: "#fb923c",
  Sports: "#34d399",
};
const EVENTS: { id: string; title: string; cat: EventCat; when: string; price: string; dist: string; x: number; y: number }[] = [
  { id: "e1", title: "Open-mic night", cat: "Music", when: "Sat, 7:30 PM", price: "₹299", dist: "1.2 km", x: 62, y: 52 },
  { id: "e2", title: "Startup meetup", cat: "Tech", when: "Sun, 11:00 AM", price: "Free", dist: "2.4 km", x: 238, y: 44 },
  { id: "e3", title: "Street food festival", cat: "Food", when: "Fri, 6:00 PM", price: "₹150", dist: "0.8 km", x: 168, y: 150 },
  { id: "e4", title: "Sunday cycling ride", cat: "Sports", when: "Sun, 6:30 AM", price: "Free", dist: "3.1 km", x: 256, y: 150 },
  { id: "e5", title: "Design workshop", cat: "Tech", when: "Wed, 5:00 PM", price: "₹499", dist: "1.9 km", x: 52, y: 152 },
  { id: "e6", title: "Live acoustic set", cat: "Music", when: "Thu, 8:00 PM", price: "₹199", dist: "1.5 km", x: 196, y: 70 },
];
const USER = { x: 118, y: 104 };

function BeathakDemo({ live }: { live: boolean }) {
  const sel = useCycle(EVENTS.length, 2400, live);
  const current = EVENTS[sel];
  const visible = [0, 1, 2, 3].map((k) => EVENTS[(sel + k) % EVENTS.length]);
  const cats = Object.keys(CAT_COLOR) as EventCat[];

  return (
    <div className="space-y-3">
      <DemoHeader title="Explore events" sub="6 events near you" chip={<StatusChip tone="sky">This week</StatusChip>} />

      <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-400">
        <Search className="size-3.5 text-sky-400" />
        Search events, places, artists
      </div>

      <div className="flex flex-wrap gap-2">
        {cats.map((c) => {
          const on = current.cat === c;
          return (
            <span
              key={c}
              className={`rounded-full border px-3 py-1 text-[11px] font-bold transition-colors duration-300 ${
                on ? "border-transparent text-slate-950" : "border-white/10 bg-white/5 text-slate-300"
              }`}
              style={on ? { background: CAT_COLOR[c] } : undefined}
            >
              {c}
            </span>
          );
        })}
      </div>

      <div className="grid gap-3 sm:grid-cols-5">
        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#030a1f]/70 sm:col-span-3">
          <svg viewBox="0 0 300 200" className="w-full" role="img" aria-label="Events map">
            <rect width="300" height="200" fill="#071230" />
            {[
              [10, 12, 70, 50],
              [100, 12, 60, 30],
              [190, 12, 100, 60],
              [10, 90, 70, 40],
              [100, 120, 50, 30],
              [180, 100, 110, 30],
              [10, 150, 80, 40],
              [110, 170, 90, 24],
              [220, 150, 70, 40],
            ].map(([x, y, w, h], i) => (
              <rect key={i} x={x} y={y} width={w} height={h} rx={6} fill="rgba(56,189,248,0.06)" />
            ))}
            {[84, 168].map((x) => (
              <line key={x} x1={x} x2={x} y1="0" y2="200" stroke="rgba(148,163,184,0.18)" strokeWidth="5" />
            ))}
            {[84, 134].map((y) => (
              <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="rgba(148,163,184,0.18)" strokeWidth="5" />
            ))}

            <motion.path
              key={current.id}
              d={`M${USER.x} ${USER.y} H${current.x} V${current.y}`}
              fill="none"
              stroke="#7dd3fc"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1 5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
            />

            {EVENTS.map((e) => {
              const on = e.id === current.id;
              return (
                <g key={e.id}>
                  {on && (
                    <motion.circle
                      key={`ping-${sel}`}
                      cx={e.x}
                      cy={e.y}
                      fill="none"
                      stroke={CAT_COLOR[e.cat]}
                      strokeWidth={2}
                      initial={{ r: 8, opacity: 0.8 }}
                      animate={{ r: 22, opacity: 0 }}
                      transition={{ duration: 1.4, repeat: Infinity }}
                    />
                  )}
                  <motion.circle
                    cx={e.x}
                    cy={e.y}
                    fill={CAT_COLOR[e.cat]}
                    stroke="#030a1f"
                    strokeWidth={2}
                    animate={{ r: on ? 8 : 5.5 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  />
                </g>
              );
            })}

            <circle cx={USER.x} cy={USER.y} r={14} fill="rgba(56,189,248,0.18)" />
            <circle cx={USER.x} cy={USER.y} r={5} fill="#e0f2fe" stroke="#38bdf8" strokeWidth={2} />
          </svg>
        </div>

        <ul className="space-y-2 sm:col-span-2">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((e, k) => (
              <motion.li
                key={e.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: k === 0 ? 1 : 0.75, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className={`rounded-xl border p-2.5 ${
                  k === 0 ? "border-sky-400/50 bg-sky-400/10 shadow-[0_0_24px_rgba(56,189,248,0.12)]" : "border-white/10 bg-white/[0.04]"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 truncate text-xs font-bold text-white">
                      <span className="size-2 shrink-0 rounded-full" style={{ background: CAT_COLOR[e.cat] }} />
                      <span className="truncate">{e.title}</span>
                    </p>
                    <p className="mt-0.5 text-[10px] text-slate-400">{e.when}</p>
                  </div>
                  <span className="shrink-0 rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-bold text-sky-100">{e.price}</span>
                </div>
                {k === 0 && (
                  <p className="mt-1.5 flex items-center gap-1 text-[10px] font-semibold text-sky-200">
                    <MapPin className="size-3" /> {e.dist} away
                  </p>
                )}
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
}

function ProductDemo({ id, live }: { id: ProductId; live: boolean }) {
  switch (id) {
    case "workflow":
      return <WorkflowDemo live={live} />;
    // case "meter":
    //   return <MeterDemo live={live} />;
    // case "task":
    //   return <TaskDemo live={live} />;
    case "lms":
      return <LmsDemo live={live} />;
    case "hrms":
      return <HrmsDemo live={live} />;
    case "sahayata":
      return <SahayataDemo live={live} />;
    case "games":
      return <GamesDemo live={live} />;
    case "beathak":
      return <BeathakDemo live={live} />;
  }
}

/* -------------------------------------------------------------------------- */
/*  Background: circuit traces                                                */
/* -------------------------------------------------------------------------- */

const TRACES = [
  "M0 120 H220 V220 H480",
  "M1200 300 H980 V420 H760",
  "M0 620 H160 V540 H400",
  "M1200 700 H1000 V610 H820",
  "M300 0 V90 H520",
];

function CircuitTraces({ reduce }: { reduce: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 800"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_at_center,transparent_28%,black_75%)]"
    >
      {TRACES.map((d, i) => (
        <g key={d}>
          <path d={d} fill="none" stroke="rgba(56,189,248,0.14)" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
          {!reduce && (
            <motion.path
              d={d}
              fill="none"
              stroke="#38bdf8"
              strokeWidth={2}
              strokeLinecap="round"
              strokeDasharray="70 1500"
              vectorEffect="non-scaling-stroke"
              initial={{ strokeDashoffset: 70 }}
              animate={{ strokeDashoffset: -1500 }}
              transition={{ duration: 6 + i, repeat: Infinity, ease: "linear", delay: i * 0.8 }}
              style={{ filter: "drop-shadow(0 0 4px #38bdf8)" }}
            />
          )}
        </g>
      ))}
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section                                                                   */
/* -------------------------------------------------------------------------- */

export default function TechShowcase() {
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.15 });
  const reduce = !!useReducedMotion();
  const live = inView && !reduce;

  const [activeId, setActiveId] = useState<ProductId>(PRODUCTS[0].id);
  const [hover, setHover] = useState(false);
  const active = PRODUCTS.find((p) => p.id === activeId) ?? PRODUCTS[0];

  // Auto-advance progress (0 to 1) without re-rendering the whole tree
  const prog = useMotionValue(0);
  const progWidth = useTransform(prog, (v) => `${v * 100}%`);

  useEffect(() => {
    if (!live || hover) return;
    const id = setInterval(() => prog.set(Math.min(1, prog.get() + 0.1 / AUTO_SECONDS)), 100);
    return () => clearInterval(id);
  }, [live, hover, prog]);

  useMotionValueEvent(prog, "change", (v) => {
    if (v < 1) return;
    const i = PRODUCTS.findIndex((p) => p.id === active.id);
    setActiveId(PRODUCTS[(i + 1) % PRODUCTS.length].id);
    prog.set(0);
  });

  const select = (id: ProductId) => {
    setActiveId(id);
    prog.set(0);
  };

  return (
    <div
      ref={rootRef}
      className="relative w-full overflow-x-clip bg-gradient-to-b from-[#030a1f] via-[#051030] to-[#030a1f] font-sans antialiased"
    >
      {/* Backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: "radial-gradient(rgba(125,211,252,0.35) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(80% 55% at 50% 20%, black, transparent)",
          WebkitMaskImage: "radial-gradient(80% 55% at 50% 20%, black, transparent)",
        }}
      />
      <CircuitTraces reduce={reduce} />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 h-[560px] max-w-[100%] -translate-x-1/2 rounded-full bg-sky-500/10 blur-[150px]"
        animate={reduce ? undefined : { opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div aria-hidden className="pointer-events-none absolute top-1/2 -left-32 size-96 rounded-full bg-blue-600/15 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -right-32 bottom-24 size-96 rounded-full bg-indigo-500/15 blur-[120px]" />

      <section className="relative w-full px-3 py-12 sm:px-6 sm:py-20 lg:px-8">
        <div className="relative z-10 mx-auto max-w-6xl space-y-8 sm:space-y-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <SectionHeading
              title="Platforms and products"
              highlight="built to scale"
              description="Software for enterprise teams and everyday users, engineered end to end."
              theme="dark"
              align="center"
              className="max-w-3xl"
            />
          </motion.div>

          {/* Console */}
          <div
            className="grid items-start gap-4 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:gap-6"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            {/* Product list */}
            <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
              {PRODUCTS.map((p) => {
                const on = p.id === active.id;
                const Icon = p.icon;
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => select(p.id)}
                    className={`block shrink-0 rounded-2xl border p-3 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 lg:shrink ${
                      on
                        ? "border-sky-400/50 bg-sky-400/[0.08] shadow-[0_0_30px_rgba(56,189,248,0.12)]"
                        : "border-white/10 bg-white/[0.03] hover:border-sky-300/30 hover:bg-white/[0.06]"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`grid size-9 shrink-0 place-items-center rounded-lg ring-1 transition-colors ${
                          on ? "bg-sky-400 text-slate-950 ring-sky-300" : "bg-white/5 text-sky-300 ring-white/10"
                        }`}
                      >
                        <Icon className="size-4" />
                      </span>
                      <span className="block min-w-0">
                        <span className="block truncate text-sm font-bold text-white">{p.name}</span>
                        <span className="mt-0.5 block truncate text-[11px] text-slate-400">{p.tag}</span>
                      </span>
                    </span>

                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.span
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="hidden overflow-hidden lg:block"
                        >
                          <span className="mt-3 block text-xs leading-relaxed text-slate-300/85">{p.blurb}</span>
                          <span className="mt-3 block space-y-1.5">
                            {p.points.map((pt) => (
                              <span key={pt} className="flex items-center gap-2 text-xs font-medium text-sky-100">
                                <Check className="size-3.5 shrink-0 text-sky-400" />
                                {pt}
                              </span>
                            ))}
                          </span>
                          <span className="mt-4 block h-0.5 overflow-hidden rounded-full bg-white/10">
                            <motion.span className="block h-full bg-sky-400" style={{ width: progWidth }} />
                          </span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>

            {/* Live window */}
            <div className="min-w-0 space-y-3 lg:sticky lg:top-24">
              <p className="text-xs leading-relaxed text-slate-300/85 lg:hidden">{active.blurb}</p>
              <Window crumb={active.crumb}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ProductDemo id={active.id} live={live} />
                  </motion.div>
                </AnimatePresence>
              </Window>
            </div>
          </div>

          {/* Stack */}
          <div className="space-y-3 text-center">
            <p className="text-xs font-semibold text-slate-400">Built on a modern full-stack toolchain</p>
            <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
              <motion.div
                className="flex w-max gap-3 pr-3"
                animate={live ? { x: ["0%", "-50%"] } : undefined}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              >
                {[...STACK, ...STACK].map((s, i) => (
                  <span
                    key={i}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-bold text-slate-200 backdrop-blur"
                  >
                    <span className="size-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
                    {s}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}