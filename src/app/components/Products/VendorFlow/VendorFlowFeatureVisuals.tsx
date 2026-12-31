"use client";

import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  GitBranch,
  Globe,
  Inbox,
  Mail,
  MessageSquare,
  Palette,
  Paperclip,
  ScanText,
  Send,
  Server,
  ShieldCheck,
  UserCheck,
  Webhook,
} from "lucide-react";
import { useState } from "react";

function WorkflowBuilderPreview() {
  const [selectedStage, setSelectedStage] = useState(0);
  const stages = [
    {
      stage: "Level 1 · Procurement",
      editability: "All vendor & tax fields editable",
      rejectRule: "Return to Vendor Portal",
      actions: "Bulk Approve · Fast-Forward Enabled",
    },
    {
      stage: "Level 2 · Finance",
      editability: "Line-item table & banking editable",
      rejectRule: "Return to Level 1 Procurement",
      actions: "Value Snapshot Captured",
    },
    {
      stage: "Level 3 · Legal",
      editability: "Read-only review + final sign-off",
      rejectRule: "Return to Level 2 Finance",
      actions: "Triggers Final Webhook",
    },
  ];
  const current = stages[selectedStage];

  return (
    <div className="font-sans space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <GitBranch className="h-4 w-4 text-sky-400" />
          <span className="text-xs font-semibold text-white">
            Interactive Workflow & Schema Designer
          </span>
        </div>
        <span className="text-[10px] text-sky-300">Click stage to inspect</span>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {stages.map((node, i) => (
          <button
            key={node.stage}
            type="button"
            onClick={() => setSelectedStage(i)}
            className={`rounded-xl border p-3 text-left transition-all ${
              selectedStage === i
                ? "border-sky-400 bg-blue-500/20 shadow-md"
                : "border-white/10 bg-white/[0.03] hover:border-white/25"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-sky-300">
                Stage 0{i + 1}
              </span>
              <span
                className={`h-2 w-2 rounded-full ${
                  selectedStage === i ? "bg-emerald-400" : "bg-slate-600"
                }`}
              />
            </div>
            <p className="mt-1 text-xs font-semibold text-white">{node.stage}</p>
            <p className="mt-1 text-[10px] text-slate-400">{node.actions}</p>
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-sky-400/25 bg-slate-900/80 p-3.5 text-[11px]">
        <p className="font-semibold text-white">{current.stage} Rules</p>
        <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
            <span className="text-[10px] text-slate-400">Field Editability</span>
            <p className="mt-0.5 font-medium text-sky-200">{current.editability}</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
            <span className="text-[10px] text-slate-400">Rejection Return Rule</span>
            <p className="mt-0.5 font-medium text-emerald-300">{current.rejectRule}</p>
          </div>
        </div>
        <div className="mt-2 flex items-center gap-1.5 text-[10px] text-slate-300">
          <FileSpreadsheet className="h-3.5 w-3.5 text-sky-400" />
          <span>Structured Line-Item Table attached to schema</span>
        </div>
      </div>
    </div>
  );
}

function VendorOnboardingPreview() {
  const [view, setView] = useState<"portal" | "tracker">("portal");

  return (
    <div className="font-sans space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <UserCheck className="h-4 w-4 text-sky-400" />
          <span className="text-xs font-semibold text-white">
            Vendor Self-Service Portal
          </span>
        </div>
        <div className="flex rounded-lg border border-white/10 bg-white/[0.04] p-0.5 text-[10px]">
          <button
            type="button"
            onClick={() => setView("portal")}
            className={`rounded-md px-2.5 py-1 font-medium ${
              view === "portal" ? "bg-blue-600 text-white" : "text-slate-400"
            }`}
          >
            Vendor Form
          </button>
          <button
            type="button"
            onClick={() => setView("tracker")}
            className={`rounded-md px-2.5 py-1 font-medium ${
              view === "tracker" ? "bg-blue-600 text-white" : "text-slate-400"
            }`}
          >
            Status Tracker
          </button>
        </div>
      </div>

      {view === "portal" ? (
        <div className="space-y-2.5 rounded-xl border border-white/10 bg-white/[0.04] p-3 text-[11px] sm:p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="font-semibold text-white">
              Secure Invite: Acme Technologies
            </span>
            <span className="shrink-0 rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">
              Link Valid
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2 text-[10px] sm:grid-cols-2">
            <div className="rounded-lg border border-white/10 bg-slate-900/70 p-2">
              <span className="text-slate-400">Company Information</span>
              <p className="mt-0.5 font-semibold text-white">Completed</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-slate-900/70 p-2">
              <span className="text-slate-400">Finance & Banking Form</span>
              <p className="mt-0.5 font-semibold text-sky-300">Verified</p>
            </div>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-lg border border-white/5 bg-slate-950/60 px-2.5 py-1.5 text-[10px] text-slate-300">
            <span className="flex min-w-0 items-center gap-1.5">
              <FileText className="h-3 w-3 shrink-0 text-sky-400" />
              <span className="truncate">Compliance_Tax_Certificate.pdf</span>
            </span>
            <span className="shrink-0 text-emerald-300">Uploaded</span>
          </div>
        </div>
      ) : (
        <div className="space-y-2 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 text-[11px]">
          {[
            { name: "Acme Technologies", step: "Finance Review", pct: "75%" },
            { name: "Northstar Logistics", step: "Master Record Active", pct: "100%" },
          ].map((row) => (
            <div
              key={row.name}
              className="rounded-lg border border-white/10 bg-slate-900/70 p-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-white">{row.name}</span>
                <span className="font-mono text-[10px] text-sky-300">{row.pct}</span>
              </div>
              <p className="mt-1 text-[10px] text-slate-400">{row.step}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function EmailOcrPreview() {
  const [step, setStep] = useState<"email" | "ocr" | "routed">("ocr");

  return (
    <div className="font-sans space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Inbox className="h-4 w-4 text-sky-400" />
          <span className="text-xs font-semibold text-white">
            Email-to-Workflow & OCR
          </span>
        </div>
        <div className="flex gap-1 text-[10px]">
          {(
            [
              { id: "email", label: "1. Inbox" },
              { id: "ocr", label: "2. OCR" },
              { id: "routed", label: "3. Routed" },
            ] as const
          ).map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setStep(b.id)}
              className={`rounded-md px-2 py-1 font-medium ${
                step === b.id
                  ? "bg-blue-600 text-white"
                  : "bg-white/[0.05] text-slate-400 hover:text-white"
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      {step === "email" && (
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5 text-[11px]">
          <div className="flex items-center gap-2 font-semibold text-white">
            <Mail className="h-4 w-4 text-sky-400" />
            <span>Monitored Inbox: vendors@company.com</span>
          </div>
          <p className="mt-1.5 text-slate-300">
            ImapFlow detected new attachment:{" "}
            <span className="font-mono text-sky-300">Vendor_Packet_2026.pdf</span>
          </p>
        </div>
      )}

      {step === "ocr" && (
        <div className="rounded-xl border border-sky-400/25 bg-blue-500/10 p-3.5 text-[11px]">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-semibold text-white">
              <ScanText className="h-4 w-4 text-sky-300" />
              Structured OCR Extraction
            </span>
            <span className="font-mono text-[10px] text-sky-200">VF-2026-0419</span>
          </div>
          <div className="mt-2.5 grid grid-cols-1 gap-2 text-[10px] sm:grid-cols-2">
            <div className="rounded bg-slate-950/70 px-2.5 py-1.5 text-slate-300">
              Vendor: <span className="text-white">Acme Technologies</span>
            </div>
            <div className="rounded bg-slate-950/70 px-2.5 py-1.5 text-slate-300">
              Tax ID: <span className="text-white">29AAACA1234F1Z5</span>
            </div>
          </div>
        </div>
      )}

      {step === "routed" && (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-emerald-400/25 bg-emerald-500/10 p-3 text-xs sm:p-3.5">
          <span className="flex min-w-0 items-center gap-2 font-medium text-emerald-200">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>Assigned ID VF-2026-0419 & routed to Level 1 Procurement</span>
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-emerald-300" />
        </div>
      )}
    </div>
  );
}

function MultiLevelApprovalPreview() {
  const [activeLevel, setActiveLevel] = useState(0);
  const levels = [
    {
      level: "Level 1 · Procurement",
      actor: "R. Sharma",
      status: "Approved",
      comment: "Vendor registration & compliance docs verified.",
      snapshot: "Snapshot v1 · 12 fields locked",
    },
    {
      level: "Level 2 · Finance",
      actor: "A. Mehta",
      status: "Pending Review",
      comment: "Reviewing banking details & line-item totals.",
      snapshot: "Snapshot v2 · Line items verified",
    },
  ];

  return (
    <div className="font-sans space-y-3">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="flex items-center gap-2 text-xs font-semibold text-white">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          Approval Timeline & Snapshots
        </span>
        <span className="font-mono text-[10px] text-sky-300">VF-2026-0418</span>
      </div>

      {levels.map((item, i) => (
        <button
          key={item.level}
          type="button"
          onClick={() => setActiveLevel(i)}
          className={`w-full rounded-xl border p-3 text-left transition-all ${
            activeLevel === i
              ? "border-sky-400/50 bg-blue-500/15"
              : "border-white/10 bg-white/[0.03]"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="text-xs font-semibold text-white">{item.level}</span>
            <span
              className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                item.status === "Approved"
                  ? "bg-emerald-500/15 text-emerald-300"
                  : "bg-sky-500/15 text-sky-300"
              }`}
            >
              {item.status}
            </span>
          </div>
          <p className="mt-1.5 flex items-start gap-1.5 text-[10px] text-slate-300">
            <MessageSquare className="mt-0.5 h-3 w-3 shrink-0 text-sky-400" />
            <span>{item.comment}</span>
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-1 text-[9px] text-slate-400">
            <span>Approver: {item.actor}</span>
            <span className="flex items-center gap-1 text-sky-300">
              <Paperclip className="h-2.5 w-2.5 shrink-0" />
              {item.snapshot}
            </span>
          </div>
        </button>
      ))}
    </div>
  );
}

function WebhooksPreview() {
  const [simulateFail, setSimulateFail] = useState(false);

  return (
    <div className="font-sans space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Webhook className="h-4 w-4 text-sky-400" />
          <span className="text-xs font-semibold text-white">
            Webhook & Fallback Simulator
          </span>
        </div>
        <button
          type="button"
          onClick={() => setSimulateFail((p) => !p)}
          className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[10px] font-semibold text-sky-200 hover:bg-white/[0.12]"
        >
          {simulateFail ? "Test: Fallback Active" : "Simulate Webhook Failure"}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-slate-900/75 p-3 text-[11px]">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-semibold text-white">
              <Send className="h-3.5 w-3.5 text-sky-400" />
              HTTP Webhook
            </span>
            <span
              className={`rounded px-1.5 py-0.5 font-mono text-[9px] ${
                simulateFail
                  ? "bg-rose-500/20 text-rose-300"
                  : "bg-emerald-500/20 text-emerald-300"
              }`}
            >
              {simulateFail ? "502 Timeout" : "200 OK"}
            </span>
          </div>
          <p className="mt-1.5 font-mono text-[10px] text-slate-400">
            POST /erp/vendors/sync
          </p>
        </div>

        <div
          className={`rounded-xl border p-3 text-[11px] transition-colors ${
            simulateFail
              ? "border-amber-400/40 bg-amber-500/10"
              : "border-white/10 bg-slate-900/75"
          }`}
        >
          <div className="flex items-center gap-1.5 font-semibold text-white">
            {simulateFail ? (
              <AlertTriangle className="h-3.5 w-3.5 text-amber-300" />
            ) : (
              <Mail className="h-3.5 w-3.5 text-sky-400" />
            )}
            <span>{simulateFail ? "Fallback Route Triggered" : "Email & Log"}</span>
          </div>
          <p className="mt-1.5 text-[10px] text-slate-300">
            {simulateFail
              ? "Routed to admin fallback queue & alert email sent."
              : "Trigger execution history recorded cleanly."}
          </p>
        </div>
      </div>
    </div>
  );
}

function MultiTenancyPreview() {
  const [tenantIdx, setTenantIdx] = useState(0);
  const tenants = [
    {
      name: "Apex Manufacturing",
      theme: "Blue Enterprise Theme",
      mail: "IMAP/SMTP: mail.apex.com",
      storage: "Cloudflare R2",
      accent: "border-sky-400/40 bg-blue-500/15",
    },
    {
      name: "Vertex Retail Group",
      theme: "Emerald Workspace Theme",
      mail: "IMAP/SMTP: ops.vertex.io",
      storage: "MongoDB GridFS",
      accent: "border-emerald-400/40 bg-emerald-500/15",
    },
  ];
  const active = tenants[tenantIdx];

  return (
    <div className="font-sans space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-sky-400" />
          <span className="text-xs font-semibold text-white">
            Isolated Tenant Switcher
          </span>
        </div>
        <div className="flex gap-1 text-[10px]">
          {tenants.map((t, i) => (
            <button
              key={t.name}
              type="button"
              onClick={() => setTenantIdx(i)}
              className={`rounded-md px-2 py-1 font-medium ${
                tenantIdx === i
                  ? "bg-blue-600 text-white"
                  : "bg-white/[0.05] text-slate-400 hover:text-white"
              }`}
            >
              {t.name.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>

      <div className={`rounded-xl border p-4 transition-all ${active.accent}`}>
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-white" />
          <p className="text-sm font-bold text-white">{active.name}</p>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2 text-[11px] text-slate-200 sm:grid-cols-3">
          <div className="rounded-lg bg-slate-950/60 p-2">
            <Palette className="mb-1 h-3.5 w-3.5 text-sky-300" />
            {active.theme}
          </div>
          <div className="rounded-lg bg-slate-950/60 p-2">
            <Globe className="mb-1 h-3.5 w-3.5 text-sky-300" />
            {active.mail}
          </div>
          <div className="rounded-lg bg-slate-950/60 p-2">
            <Server className="mb-1 h-3.5 w-3.5 text-sky-300" />
            {active.storage}
          </div>
        </div>
      </div>
    </div>
  );
}

export function VendorFlowFeatureVisual({ tabId }: { tabId: string }) {
  switch (tabId) {
    case "workflow-builder":
      return <WorkflowBuilderPreview />;
    case "vendor-onboarding":
      return <VendorOnboardingPreview />;
    case "email-ocr":
      return <EmailOcrPreview />;
    case "multi-level-approvals":
      return <MultiLevelApprovalPreview />;
    case "webhooks-automation":
      return <WebhooksPreview />;
    case "multi-tenancy":
    default:
      return <MultiTenancyPreview />;
  }
}
