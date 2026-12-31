"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FileCheck2,
  GitBranch,
  Inbox,
  Pause,
  Play,
  RotateCcw,
  ScanText,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Webhook,
} from "lucide-react";
import { Fredoka } from "next/font/google";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";

const heroFont = Fredoka({
  subsets: ["latin"],
  weight: ["600", "700"],
});

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

type NodeCategory = "trigger" | "process" | "approval" | "branch" | "complete";
type ToneKey = NodeCategory | "fallback";

interface WorkflowNode {
  id: string;
  title: string;
  short: string;
  subtitle: string;
  category: NodeCategory;
  role: string;
  status: string;
  description: string;
  payload: { label: string; value: string }[];
  icon: typeof UserCheck;
  /** Small label shown on exception cards */
  tag?: string;
  /** Main node this branch hangs off (used for the progress rail) */
  anchor?: string;
}

/* -------------------------------------------------------------------------- */
/*                                    Data                                    */
/* -------------------------------------------------------------------------- */

const MAIN_NODES: WorkflowNode[] = [
  {
    id: "submission",
    title: "Vendor Submission",
    short: "Submit",
    subtitle: "Portal invite / email",
    category: "trigger",
    role: "External Vendor",
    status: "Triggered",
    description:
      "Vendor opens a secure invitation link or sends compliance documents to the monitored company inbox.",
    payload: [
      { label: "Vendor", value: "Acme Technologies" },
      { label: "Channel", value: "Self-Service Portal" },
    ],
    icon: UserCheck,
  },
  {
    id: "ingestion",
    title: "Document Ingestion",
    short: "Ingest",
    subtitle: "ImapFlow / upload",
    category: "process",
    role: "Ingestion Service",
    status: "Attachment Captured",
    description:
      "VendorFlow monitors IMAP inboxes or portal uploads, stores files in GridFS/R2, and assigns a sequential document ID.",
    payload: [
      { label: "Inbox", value: "vendors@company.com" },
      { label: "Document ID", value: "VF-2026-0418" },
    ],
    icon: Inbox,
  },
  {
    id: "ocr",
    title: "OCR & Data Extraction",
    short: "OCR",
    subtitle: "Structured fields",
    category: "process",
    role: "OCR Pipeline",
    status: "Fields Extracted",
    description:
      "PDFs and scanned attachments are processed with OCR to populate structured vendor, tax, and line-item fields.",
    payload: [
      { label: "Tax ID", value: "29AAACA1234F1Z5" },
      { label: "Line Items", value: "4 Rows Parsed" },
    ],
    icon: ScanText,
  },
  {
    id: "routing",
    title: "Workflow Routing",
    short: "Route",
    subtitle: "Schema & rules",
    category: "process",
    role: "Workflow Engine",
    status: "Routed to Level 1",
    description:
      "Applies dynamic schema rules, per-level field editability, and routes the packet to the first approval stage.",
    payload: [
      { label: "Workflow", value: "Domestic Vendor v2" },
      { label: "Levels", value: "3 Sequential Stages" },
    ],
    icon: GitBranch,
  },
  {
    id: "dept-review",
    title: "Department Review",
    short: "Level 1",
    subtitle: "Level 1 approval",
    category: "approval",
    role: "Procurement Lead (R. Sharma)",
    status: "Approved · L1",
    description:
      "Procurement verifies company profile and compliance attachments, logs a timestamped comment, and advances to Finance.",
    payload: [
      { label: "Reviewer", value: "R. Sharma" },
      { label: "Snapshot", value: "L1 Values Locked" },
    ],
    icon: ClipboardCheck,
  },
  {
    id: "finance-approval",
    title: "Finance Approval",
    short: "Level 2",
    subtitle: "Level 2 approval",
    category: "approval",
    role: "Finance Controller (A. Mehta)",
    status: "Verified · L2",
    description:
      "Finance reviews banking details and line-item tables. If rejected, the configurable return rule routes it back to L1.",
    payload: [
      { label: "Reviewer", value: "A. Mehta" },
      { label: "Reject Rule", value: "Return to L1 Review" },
    ],
    icon: ShieldCheck,
  },
  {
    id: "final-approval",
    title: "Final Approval",
    short: "Level 3",
    subtitle: "Level 3 sign-off",
    category: "approval",
    role: "Compliance Head (S. Kulkarni)",
    status: "Final Sign-Off",
    description:
      "Final reviewer signs off on the read-only snapshot, locking the vendor master record for downstream integration.",
    payload: [
      { label: "Reviewer", value: "S. Kulkarni" },
      { label: "Audit Trail", value: "3 Snapshots Saved" },
    ],
    icon: FileCheck2,
  },
  {
    id: "webhook",
    title: "Webhook / Notification",
    short: "Webhook",
    subtitle: "HTTP event & SMTP",
    category: "process",
    role: "Automation Dispatcher",
    status: "200 OK · Dispatched",
    description:
      "Dispatches structured HTTP webhooks to external systems and sends branded SMTP notifications. Activates fallback if delivery fails.",
    payload: [
      { label: "Endpoint", value: "POST /erp/vendors/sync" },
      { label: "Email", value: "SMTP Confirmation Sent" },
    ],
    icon: Webhook,
  },
  {
    id: "completed",
    title: "Completed",
    short: "Done",
    subtitle: "Audit & master record",
    category: "complete",
    role: "VendorFlow Core",
    status: "Completed",
    description:
      "Vendor onboarding is finalized with complete approval history, reviewer timestamps, and webhook execution logs.",
    payload: [
      { label: "Master ID", value: "VND-0248" },
      { label: "Status", value: "Active & Auditable" },
    ],
    icon: CheckCircle2,
  },
];

const REJECTION_NODE: WorkflowNode = {
  id: "rejection-branch",
  title: "Rejection Return",
  short: "Reject",
  subtitle: "Back to Level 1 review",
  category: "branch",
  role: "Rejection Rule Engine",
  status: "Returned to Department Review",
  description:
    "When Finance rejects a submission, VendorFlow logs the reason and automatically returns the document to the configured approval level.",
  payload: [
    { label: "Reason", value: "Bank Proof Mismatch" },
    { label: "Target", value: "Level 1 · Dept Review" },
  ],
  icon: RotateCcw,
  tag: "If Finance rejects",
  anchor: "dept-review",
};

const FALLBACK_NODE: WorkflowNode = {
  id: "fallback-branch",
  title: "Fallback Route",
  short: "Fallback",
  subtitle: "Webhook failure handler",
  category: "branch",
  role: "Fallback Router",
  status: "Fallback Queue Activated",
  description:
    "If an external HTTP webhook times out or fails, VendorFlow logs the error and routes an alert to the fallback queue & admin email.",
  payload: [
    { label: "Error", value: "502 Gateway Timeout" },
    { label: "Action", value: "Admin Fallback Alert" },
  ],
  icon: AlertTriangle,
  tag: "If webhook fails",
  anchor: "webhook",
};

const ALL_NODES: WorkflowNode[] = [...MAIN_NODES, REJECTION_NODE, FALLBACK_NODE];

const PHASES = [
  { id: "intake", label: "Intake", from: 0, to: 2, grad: "from-blue-500 to-sky-400" },
  { id: "routing", label: "Routing", from: 3, to: 3, grad: "from-sky-400 to-cyan-300" },
  { id: "approval", label: "Approval", from: 4, to: 6, grad: "from-emerald-500 to-teal-400" },
  { id: "delivery", label: "Delivery", from: 7, to: 8, grad: "from-teal-400 to-emerald-300" },
];

const CATEGORY_LABEL: Record<NodeCategory, string> = {
  trigger: "Trigger",
  process: "Automated",
  approval: "Approval",
  branch: "Exception path",
  complete: "Complete",
};

interface Tone {
  grad: string;
  icon: string;
  text: string;
  border: string;
  glow: string;
  soft: string;
}

const TONES: Record<ToneKey, Tone> = {
  trigger: {
    grad: "from-blue-500 to-indigo-500",
    icon: "text-white",
    text: "text-blue-300",
    border: "border-blue-400/70",
    glow: "shadow-[0_0_30px_-6px_rgba(96,165,250,0.6)]",
    soft: "border-blue-400/30 bg-blue-500/10",
  },
  process: {
    grad: "from-sky-500 to-cyan-400",
    icon: "text-white",
    text: "text-sky-300",
    border: "border-sky-400/70",
    glow: "shadow-[0_0_30px_-6px_rgba(56,189,248,0.6)]",
    soft: "border-sky-400/30 bg-sky-500/10",
  },
  approval: {
    grad: "from-emerald-500 to-teal-400",
    icon: "text-white",
    text: "text-emerald-300",
    border: "border-emerald-400/70",
    glow: "shadow-[0_0_30px_-6px_rgba(52,211,153,0.6)]",
    soft: "border-emerald-400/30 bg-emerald-500/10",
  },
  branch: {
    grad: "from-amber-500 to-orange-500",
    icon: "text-white",
    text: "text-amber-300",
    border: "border-amber-400/70",
    glow: "shadow-[0_0_30px_-6px_rgba(251,191,36,0.55)]",
    soft: "border-amber-400/35 bg-amber-500/10",
  },
  fallback: {
    grad: "from-rose-500 to-pink-500",
    icon: "text-white",
    text: "text-rose-300",
    border: "border-rose-400/70",
    glow: "shadow-[0_0_30px_-6px_rgba(251,113,133,0.55)]",
    soft: "border-rose-400/35 bg-rose-500/10",
  },
  complete: {
    grad: "from-emerald-300 to-teal-300",
    icon: "text-slate-950",
    text: "text-emerald-200",
    border: "border-emerald-300/70",
    glow: "shadow-[0_0_30px_-6px_rgba(110,231,183,0.65)]",
    soft: "border-emerald-300/30 bg-emerald-400/10",
  },
};

const toneKey = (node: WorkflowNode): ToneKey =>
  node.id === "fallback-branch" ? "fallback" : node.category;

const STEP_MS = 1600;

const ROW_GRID =
  "grid grid-cols-[minmax(0,1fr)_28px_minmax(0,1fr)_28px_minmax(0,1fr)] items-stretch";

const RAIL_MASK =
  "linear-gradient(to right, transparent, #000 16px, #000 calc(100% - 16px), transparent)";

/** Builds the playback order, inserting branch stops when simulations are armed. */
function buildSequence(reject: boolean, fail: boolean): string[] {
  const ids: string[] = [];
  MAIN_NODES.forEach((n) => {
    ids.push(n.id);
    if (reject && n.id === "finance-approval") {
      ids.push("rejection-branch", "dept-review", "finance-approval");
    }
    if (fail && n.id === "webhook") {
      ids.push("fallback-branch");
    }
  });
  return ids;
}

/* -------------------------------------------------------------------------- */
/*                               Small components                             */
/* -------------------------------------------------------------------------- */

function Link({
  dir,
  lit,
  active,
  reject,
}: {
  dir: "right" | "left" | "down";
  lit: boolean;
  active?: boolean;
  reject?: boolean;
}) {
  const color = lit ? "text-sky-300" : "text-slate-600";
  const pulse = active ? "motion-safe:animate-pulse" : "";

  if (dir === "down") {
    return (
      <div className={`flex flex-col items-center ${color} ${pulse}`}>
        <span
          className={`h-2.5 w-px ${lit ? "bg-sky-400/80" : "bg-slate-600"}`}
        />
        <ArrowDown className="h-4 w-4" />
      </div>
    );
  }

  const Icon = dir === "right" ? ArrowRight : ArrowLeft;
  return (
    <div
      className={`flex flex-col items-center justify-center gap-0.5 ${color} ${pulse}`}
    >
      <Icon className="h-4 w-4" />
      {reject && (
        <RotateCcw className="h-3 w-3 text-amber-400 motion-safe:animate-pulse" />
      )}
    </div>
  );
}

interface NodeCardProps {
  node: WorkflowNode;
  index: number;
  isSelected: boolean;
  isPassed: boolean;
  isArmed: boolean;
  onSelect: () => void;
  wide?: boolean;
  reduceMotion: boolean | null;
}

function NodeCard({
  node,
  index,
  isSelected,
  isPassed,
  isArmed,
  onSelect,
  wide = false,
  reduceMotion,
}: NodeCardProps) {
  const Icon = node.icon;
  const tone = TONES[toneKey(node)];

  const iconTile = (
    <span
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${tone.grad} ${tone.icon} shadow-md`}
    >
      <Icon className="h-[18px] w-[18px]" />
    </span>
  );

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isSelected}
      aria-label={`${node.title}, ${node.subtitle}`}
      className={[
        "group relative h-full w-full min-w-0 rounded-2xl border p-3 text-left font-sans transition-colors duration-200",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70",
        wide ? "flex items-center gap-3" : "flex flex-col gap-2.5",
        isSelected
          ? `border-transparent bg-slate-900 ${tone.glow}`
          : isPassed
          ? "border-emerald-400/30 bg-slate-900/80"
          : isArmed
          ? tone.soft
          : "border-white/10 bg-slate-900/60 hover:border-white/25 hover:bg-slate-900/80",
      ].join(" ")}
    >
      {isSelected && (
        <motion.span
          layoutId="node-ring"
          aria-hidden
          className={`pointer-events-none absolute -inset-px rounded-2xl border-2 ${tone.border}`}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 380, damping: 32 }
          }
        />
      )}

      {wide ? (
        <>
          {iconTile}
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold leading-tight text-white">
              {node.title}
            </p>
            <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
              {node.subtitle}
            </p>
          </div>
          {node.tag && (
            <span
              className={`hidden shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold sm:inline ${tone.soft} ${tone.text}`}
            >
              {node.tag}
            </span>
          )}
        </>
      ) : (
        <>
          <div className="flex items-start justify-between">
            {iconTile}
            {isPassed ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            ) : (
              <span className="font-mono text-[10px] font-semibold text-slate-500">
                {String(index + 1).padStart(2, "0")}
              </span>
            )}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold leading-tight text-white">
              {node.title}
            </p>
            <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
              {node.subtitle}
            </p>
          </div>
        </>
      )}
    </button>
  );
}

interface ChipProps {
  node: WorkflowNode;
  isSelected: boolean;
  isPassed: boolean;
  isArmed: boolean;
  onSelect: () => void;
}

function MobileChip({ node, isSelected, isPassed, isArmed, onSelect }: ChipProps) {
  const Icon = node.icon;
  const tone = TONES[toneKey(node)];
  return (
    <button
      type="button"
      data-chip={node.id}
      onClick={onSelect}
      aria-pressed={isSelected}
      aria-label={node.title}
      className="flex w-14 shrink-0 flex-col items-center gap-1.5 rounded-xl font-sans focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 sm:w-16"
    >
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 sm:h-11 sm:w-11 sm:rounded-2xl ${
          isSelected
            ? `scale-105 border-transparent bg-gradient-to-br ${tone.grad} ${tone.icon} ring-2 ring-white/25`
            : isPassed
            ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
            : isArmed
            ? `${tone.soft} ${tone.text}`
            : "border-white/10 bg-slate-900 text-slate-400"
        }`}
      >
        <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
      </span>
      <span
        className={`text-[10px] leading-none sm:text-[11px] ${
          isSelected ? "font-bold text-white" : "font-medium text-slate-400"
        }`}
      >
        {node.short}
      </span>
    </button>
  );
}

function PhaseRail({
  progressIdx,
  activePhase,
  onJump,
  reduceMotion,
}: {
  progressIdx: number;
  activePhase: number;
  onJump: (id: string) => void;
  reduceMotion: boolean | null;
}) {
  return (
    <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5">
      {PHASES.map((p, i) => {
        const count = p.to - p.from + 1;
        const fill = Math.min(1, Math.max(0, (progressIdx + 1 - p.from) / count));
        const isActive = i === activePhase;
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => onJump(MAIN_NODES[p.from].id)}
            className="group min-w-0 rounded-lg text-left font-sans focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70"
            aria-label={`Jump to ${p.label}`}
          >
            <div className="mb-1.5 flex items-center justify-between gap-1">
              <span
                className={`truncate text-[11px] font-semibold sm:text-xs ${
                  isActive
                    ? "text-white"
                    : fill >= 1
                    ? "text-emerald-300"
                    : "text-slate-500"
                }`}
              >
                {p.label}
              </span>
              <span className="hidden font-mono text-[10px] text-slate-500 sm:inline">
                {Math.round(fill * 100)}%
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className={`h-full rounded-full bg-gradient-to-r ${p.grad}`}
                initial={false}
                animate={{ width: `${fill * 100}%` }}
                transition={
                  reduceMotion ? { duration: 0 } : { duration: 0.5, ease: "easeOut" }
                }
              />
            </div>
          </button>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */

export default function VendorFlowHowItWorks() {
  const reduceMotion = useReducedMotion();
  const railRef = useRef<HTMLDivElement>(null);

  const [selectedId, setSelectedId] = useState<string>("submission");
  const [runIndex, setRunIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [simulateReject, setSimulateReject] = useState(false);
  const [simulateWebhookFail, setSimulateWebhookFail] = useState(false);

  const sequence = useMemo(
    () => buildSequence(simulateReject, simulateWebhookFail),
    [simulateReject, simulateWebhookFail]
  );
  const lastIdx = sequence.length - 1;

  const activeNode = ALL_NODES.find((n) => n.id === selectedId) ?? MAIN_NODES[0];
  const ActiveIcon = activeNode.icon;
  const activeTone = TONES[toneKey(activeNode)];
  const anchorId = activeNode.anchor ?? activeNode.id;
  const progressIdx = Math.max(
    0,
    MAIN_NODES.findIndex((n) => n.id === anchorId)
  );
  const activePhase = PHASES.findIndex(
    (p) => progressIdx >= p.from && progressIdx <= p.to
  );

  /* ---------------------------- Auto-play ticker --------------------------- */
  useEffect(() => {
    if (!isRunning) return;
    if (runIndex >= sequence.length - 1) {
      setIsRunning(false);
      return;
    }
    const timer = setTimeout(() => {
      const next = runIndex + 1;
      setRunIndex(next);
      setSelectedId(sequence[next]);
    }, STEP_MS);
    return () => clearTimeout(timer);
  }, [isRunning, runIndex, sequence]);

  /* ----------------- Keep the active chip centred on mobile ---------------- */
  useEffect(() => {
    const rail = railRef.current;
    if (!rail || rail.clientWidth === 0) return;
    const el = rail.querySelector<HTMLElement>(`[data-chip="${selectedId}"]`);
    if (!el) return;
    const left = el.offsetLeft - rail.clientWidth / 2 + el.offsetWidth / 2;
    rail.scrollTo({ left, behavior: reduceMotion ? "auto" : "smooth" });
  }, [selectedId, reduceMotion]);

  /* -------------------------------- Handlers ------------------------------- */
  const applyFlags = (reject: boolean, fail: boolean, targetId: string) => {
    const seq = buildSequence(reject, fail);
    setIsRunning(false);
    setSimulateReject(reject);
    setSimulateWebhookFail(fail);
    setSelectedId(targetId);
    setRunIndex(Math.max(0, seq.indexOf(targetId)));
  };

  const toggleReject = () => {
    const next = !simulateReject;
    const target = next
      ? "rejection-branch"
      : selectedId === "rejection-branch"
      ? "finance-approval"
      : selectedId;
    applyFlags(next, simulateWebhookFail, target);
  };

  const toggleFail = () => {
    const next = !simulateWebhookFail;
    const target = next
      ? "fallback-branch"
      : selectedId === "fallback-branch"
      ? "webhook"
      : selectedId;
    applyFlags(simulateReject, next, target);
  };

  const selectNode = (id: string) => {
    if (id === "rejection-branch" && !simulateReject) {
      applyFlags(true, simulateWebhookFail, id);
      return;
    }
    if (id === "fallback-branch" && !simulateWebhookFail) {
      applyFlags(simulateReject, true, id);
      return;
    }
    setIsRunning(false);
    setSelectedId(id);
    setRunIndex(Math.max(0, sequence.indexOf(id)));
  };

  const handlePrimary = () => {
    if (isRunning) {
      setIsRunning(false);
      return;
    }
    if (runIndex >= lastIdx) {
      setRunIndex(0);
      setSelectedId(sequence[0]);
    }
    setIsRunning(true);
  };

  const step = (delta: number) => {
    const next = Math.min(lastIdx, Math.max(0, runIndex + delta));
    setIsRunning(false);
    setRunIndex(next);
    setSelectedId(sequence[next]);
  };

  const primaryLabel = isRunning
    ? "Pause"
    : runIndex >= lastIdx
    ? "Replay"
    : runIndex === 0
    ? "Run workflow"
    : "Resume";
  const PrimaryIcon = isRunning ? Pause : runIndex >= lastIdx ? RotateCcw : Play;

  const isArmed = (id: string) =>
    (id === "rejection-branch" && simulateReject) ||
    (id === "fallback-branch" && simulateWebhookFail);

  const renderCard = (node: WorkflowNode, index: number, wide = false) => (
    <NodeCard
      key={node.id}
      node={node}
      index={index}
      wide={wide}
      isSelected={selectedId === node.id}
      isPassed={index >= 0 && index <= progressIdx}
      isArmed={isArmed(node.id)}
      onSelect={() => selectNode(node.id)}
      reduceMotion={reduceMotion}
    />
  );

  const renderChip = (node: WorkflowNode, index: number) => (
    <MobileChip
      key={node.id}
      node={node}
      isSelected={selectedId === node.id}
      isPassed={index >= 0 && index <= progressIdx}
      isArmed={isArmed(node.id)}
      onSelect={() => selectNode(node.id)}
    />
  );

  const logEntries = sequence
    .slice(Math.max(0, runIndex - 2), runIndex + 1)
    .map((id, i, arr) => ({
      node: ALL_NODES.find((n) => n.id === id) as WorkflowNode,
      n: Math.max(0, runIndex - 2) + i + 1,
      isLatest: i === arr.length - 1,
    }))
    .reverse();

  const toggleBase =
    "inline-flex min-h-[38px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border px-2.5 py-2 text-[11px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 sm:min-h-[40px] sm:px-3.5 sm:text-xs";

  /* --------------------------------- Render -------------------------------- */
  return (
    <section
      id="how-it-works"
      className="relative w-full scroll-mt-20 px-3.5 py-10 sm:px-5 sm:py-14 md:px-6 lg:px-8 lg:py-16 xl:px-10"
    >
      <div className="mx-auto w-full max-w-[1440px]">
      {/* Section heading */}
      <div className="mb-5 max-w-3xl sm:mb-7">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 sm:text-sm">
          <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          See a document move through VendorFlow
        </span>
        <h2
          className={`${heroFont.className} mt-2 font-bold tracking-tight text-slate-900`}
          style={{ fontSize: "clamp(1.45rem, 2.2vw, 2.15rem)" }}
        >
          From Vendor Submission to Final Approval.
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
          Every document follows a configurable journey, from initial submission
          and automated extraction to multi-level review and final integration.
        </p>
        <div className="mt-3.5 flex flex-wrap gap-2">
          {["9 automated stages", "3 approval levels", "2 exception paths"].map(
            (label) => (
              <span
                key={label}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600"
              >
                {label}
              </span>
            )
          )}
        </div>
      </div>

      {/* Canvas */}
      <div
        className="relative overflow-hidden rounded-[22px] border border-slate-800 bg-[#060b1a] text-white shadow-[0_24px_70px_rgba(2,6,23,0.25)] sm:rounded-[28px]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(148,163,184,0.14) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-28 right-0 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl"
        />

        <div className="relative">
          {/* Toolbar */}
          <div className="flex flex-col gap-3 border-b border-white/10 bg-slate-950/70 px-4 py-3 backdrop-blur sm:px-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-sky-400 text-white shadow-lg shadow-blue-500/30">
                <GitBranch className="h-4 w-4" />
              </span>
              <div className="min-w-0 font-sans">
                <p className="truncate text-sm font-bold text-white">
                  VendorFlow Execution Canvas
                </p>
                <p className="text-[11px] leading-snug text-slate-400">
                  Tap any stage, or run the workflow to trace a document end to end.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 font-sans sm:flex sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={handlePrimary}
                className={`${toggleBase} col-span-2 border-transparent bg-gradient-to-r from-blue-600 to-sky-500 font-bold text-white shadow-lg shadow-blue-600/25 hover:brightness-110 active:scale-[0.98] sm:col-span-1`}
              >
                <PrimaryIcon className="h-3.5 w-3.5 fill-current" />
                {primaryLabel}
              </button>

              <button
                type="button"
                onClick={toggleReject}
                aria-pressed={simulateReject}
                className={`${toggleBase} ${
                  simulateReject
                    ? "border-amber-400/60 bg-amber-500/20 text-amber-200"
                    : "border-white/15 bg-white/[0.04] text-slate-300 hover:border-white/30"
                }`}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Simulate rejection
              </button>

              <button
                type="button"
                onClick={toggleFail}
                aria-pressed={simulateWebhookFail}
                className={`${toggleBase} ${
                  simulateWebhookFail
                    ? "border-rose-400/60 bg-rose-500/20 text-rose-200"
                    : "border-white/15 bg-white/[0.04] text-slate-300 hover:border-white/30"
                }`}
              >
                <AlertTriangle className="h-3.5 w-3.5" />
                Simulate failure
              </button>
            </div>
          </div>

          {/* Phase progress */}
          <div className="px-4 pt-4 sm:px-5">
            <PhaseRail
              progressIdx={progressIdx}
              activePhase={activePhase}
              onJump={selectNode}
              reduceMotion={reduceMotion}
            />
          </div>

          {/* Body */}
          <div className="grid gap-3.5 p-3.5 sm:p-5 lg:grid-cols-[minmax(0,1fr)_310px] lg:gap-5">
            {/* Graph */}
            <div className="min-w-0">
              {/* Mobile: scrolling stage rail */}
              <div className="md:hidden">
                <div
                  ref={railRef}
                  className="relative flex items-start overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  style={{ WebkitMaskImage: RAIL_MASK, maskImage: RAIL_MASK }}
                >
                  {MAIN_NODES.map((node, i) => (
                    <Fragment key={node.id}>
                      {renderChip(node, i)}
                      {i < MAIN_NODES.length - 1 && (
                        <span
                          aria-hidden
                          className={`mt-[19px] h-0.5 w-3 shrink-0 rounded-full transition-colors ${
                            progressIdx > i ? "bg-sky-400" : "bg-white/15"
                          }`}
                        />
                      )}
                    </Fragment>
                  ))}
                  <span
                    aria-hidden
                    className="mx-2 mt-1 h-9 w-px shrink-0 bg-white/20"
                  />
                  {renderChip(REJECTION_NODE, -1)}
                  {renderChip(FALLBACK_NODE, -1)}
                </div>
                <p className="mt-1 text-center font-sans text-[11px] text-slate-500">
                  Swipe the rail · amber and rose stages are exception paths
                </p>
              </div>

              {/* Tablet / desktop: serpentine pipeline */}
              <div className="hidden md:block">
                {/* Row 1: 1 → 2 → 3 */}
                <div className={ROW_GRID}>
                  <div className="col-start-1 row-start-1">{renderCard(MAIN_NODES[0], 0)}</div>
                  <div className="col-start-2 row-start-1 flex items-center justify-center">
                    <Link dir="right" lit={progressIdx > 0} active={isRunning && progressIdx === 1} />
                  </div>
                  <div className="col-start-3 row-start-1">{renderCard(MAIN_NODES[1], 1)}</div>
                  <div className="col-start-4 row-start-1 flex items-center justify-center">
                    <Link dir="right" lit={progressIdx > 1} active={isRunning && progressIdx === 2} />
                  </div>
                  <div className="col-start-5 row-start-1">{renderCard(MAIN_NODES[2], 2)}</div>
                </div>

                {/* Drop: 3 → 4 (right edge) */}
                <div className={`${ROW_GRID} h-7`}>
                  <div className="col-start-5 row-start-1 flex items-center justify-center">
                    <Link dir="down" lit={progressIdx > 2} active={isRunning && progressIdx === 3} />
                  </div>
                </div>

                {/* Row 2 (runs right to left): 4 → 5 → 6 */}
                <div className={ROW_GRID}>
                  <div className="col-start-5 row-start-1">{renderCard(MAIN_NODES[3], 3)}</div>
                  <div className="col-start-4 row-start-1 flex items-center justify-center">
                    <Link dir="left" lit={progressIdx > 3} active={isRunning && progressIdx === 4} />
                  </div>
                  <div className="col-start-3 row-start-1">{renderCard(MAIN_NODES[4], 4)}</div>
                  <div className="col-start-2 row-start-1 flex items-center justify-center">
                    <Link
                      dir="left"
                      lit={progressIdx > 4}
                      active={isRunning && progressIdx === 5}
                      reject={simulateReject}
                    />
                  </div>
                  <div className="col-start-1 row-start-1">{renderCard(MAIN_NODES[5], 5)}</div>
                </div>

                {/* Drop: 6 → 7 (left edge) */}
                <div className={`${ROW_GRID} h-7`}>
                  <div className="col-start-1 row-start-1 flex items-center justify-center">
                    <Link dir="down" lit={progressIdx > 5} active={isRunning && progressIdx === 6} />
                  </div>
                </div>

                {/* Row 3: 7 → 8 → 9 */}
                <div className={ROW_GRID}>
                  <div className="col-start-1 row-start-1">{renderCard(MAIN_NODES[6], 6)}</div>
                  <div className="col-start-2 row-start-1 flex items-center justify-center">
                    <Link dir="right" lit={progressIdx > 6} active={isRunning && progressIdx === 7} />
                  </div>
                  <div className="col-start-3 row-start-1">{renderCard(MAIN_NODES[7], 7)}</div>
                  <div className="col-start-4 row-start-1 flex items-center justify-center">
                    <Link dir="right" lit={progressIdx > 7} active={isRunning && progressIdx === 8} />
                  </div>
                  <div className="col-start-5 row-start-1">{renderCard(MAIN_NODES[8], 8)}</div>
                </div>

                {/* Exception paths */}
                <div className="mt-4 border-t border-dashed border-white/15 pt-3">
                  <p className="mb-2 font-sans text-xs font-medium text-slate-400">
                    Exception paths
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {renderCard(REJECTION_NODE, -1, true)}
                    {renderCard(FALLBACK_NODE, -1, true)}
                  </div>
                </div>
              </div>
            </div>

            {/* Inspector */}
            <aside className="min-w-0 rounded-2xl border border-white/10 bg-slate-950/70 p-3.5 font-sans backdrop-blur sm:p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="flex items-center gap-2 text-xs font-semibold text-sky-300">
                  <span className="relative flex h-2 w-2">
                    {isRunning && (
                      <span className="absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-60 motion-safe:animate-ping" />
                    )}
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
                  </span>
                  Node inspector
                </p>
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                  Step {progressIdx + 1} of {MAIN_NODES.length}
                </span>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeNode.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                  className="mt-3.5 space-y-3.5"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${activeTone.grad} ${activeTone.icon} shadow-lg sm:h-11 sm:w-11 sm:rounded-2xl`}
                    >
                      <ActiveIcon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold leading-tight text-white sm:text-base">
                        {activeNode.title}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold sm:text-[11px] ${activeTone.soft} ${activeTone.text}`}
                        >
                          {CATEGORY_LABEL[activeNode.category]}
                        </span>
                        <span className="rounded-full border border-white/15 bg-white/[0.06] px-2 py-0.5 text-[10px] font-medium text-slate-200 sm:text-[11px]">
                          {activeNode.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-1">
                    <div className="space-y-3">
                      <p className="text-[13px] leading-relaxed text-slate-300 sm:text-sm">
                        {activeNode.description}
                      </p>
                      <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white">
                          {activeNode.role.charAt(0)}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[11px] text-slate-400">
                            Responsible role
                          </p>
                          <p className="truncate text-xs font-semibold text-white">
                            {activeNode.role}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-medium text-slate-400">
                        Stage data snapshot
                      </p>
                      {activeNode.payload.map((item) => (
                        <div
                          key={item.label}
                          className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-slate-900/90 px-3 py-2 text-xs"
                        >
                          <span className="shrink-0 text-slate-400">
                            {item.label}
                          </span>
                          <span
                            className={`break-all text-right font-mono text-[11px] font-semibold ${activeTone.text}`}
                          >
                            {item.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Step controls */}
              <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  disabled={runIndex <= 0}
                  className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1 rounded-xl border border-white/15 bg-white/[0.04] px-3 text-xs font-semibold text-slate-200 transition-colors hover:border-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  disabled={runIndex >= lastIdx}
                  className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1 rounded-xl border border-white/15 bg-white/[0.04] px-3 text-xs font-semibold text-slate-200 transition-colors hover:border-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {/* Run log (desktop only, keeps mobile compact) */}
              <div className="mt-4 hidden border-t border-white/10 pt-4 lg:block">
                <p className="text-xs font-medium text-slate-400">Run log</p>
                <ul className="mt-2 space-y-1.5">
                  {logEntries.map(({ node, n, isLatest }) => (
                    <li
                      key={`${node.id}-${n}`}
                      className={`flex items-center gap-2 text-[11px] ${
                        isLatest ? "text-slate-100" : "text-slate-500"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          node.category === "branch"
                            ? node.id === "fallback-branch"
                              ? "bg-rose-400"
                              : "bg-amber-400"
                            : "bg-emerald-400"
                        }`}
                      />
                      <span className="font-mono text-slate-500">
                        #{String(n).padStart(2, "0")}
                      </span>
                      <span className="truncate">{node.status}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}