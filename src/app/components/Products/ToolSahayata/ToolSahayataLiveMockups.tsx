"use client";

import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  FileImage,
  FileText,
  FolderKanban,
  Layers,
  Paperclip,
  Play,
  Plus,
  QrCode,
  Sparkles,
  Zap,
} from "lucide-react";
import { useState } from "react";
import type { ToolSahayataImageItem } from "./toolsahayataData";

export function WorkflowBuilderMockup() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: "01",
      name: "PDF to JPG",
      input: "PDF",
      output: "IMAGE",
      setting: "300 DPI · All pages",
      icon: FileText,
      color: "from-blue-600 to-sky-500",
    },
    {
      num: "02",
      name: "Image Compress",
      input: "IMAGE",
      output: "IMAGE",
      setting: "Auto 70% · Balanced",
      icon: Layers,
      color: "from-sky-500 to-cyan-500",
    },
    {
      num: "03",
      name: "Images to PDF",
      input: "IMAGE",
      output: "PDF",
      setting: "Merge · A4 Fit",
      icon: FileImage,
      color: "from-indigo-500 to-blue-600",
    },
    {
      num: "04",
      name: "QR File Share",
      input: "ANY",
      output: "QR LINK",
      setting: "24h Expiry · Auto-clean",
      icon: QrCode,
      color: "from-emerald-500 to-teal-500",
    },
  ];

  return (
    <div className="flex aspect-[16/10] w-full flex-col overflow-hidden bg-gradient-to-br from-slate-50 via-white to-sky-50/70 text-slate-900">
      {/* App Navbar */}
      <div className="flex items-center justify-between bg-[#0B69C7] px-3.5 py-2 text-white sm:px-5 sm:py-2.5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-black tracking-tight sm:text-sm">
            Tool<span className="text-sky-200">sahayata</span>
          </span>
          <span className="hidden rounded-full bg-white/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-sky-100 sm:inline-block">
            Workflow Studio
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 text-[9px] font-bold text-emerald-100 sm:text-[10px]">
            4 Steps Compatible
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[9px] font-extrabold text-[#0B69C7] shadow-xs sm:text-[10px]">
            <Play className="h-2.5 w-2.5 fill-current" />
            Run Pipeline
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 flex-col justify-between p-3 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-wider text-blue-600 sm:text-[10px]">
              Saved Automation · MongoDB Synced
            </p>
            <h4 className="text-xs font-extrabold text-slate-900 sm:text-base">
              Invoice Compress &amp; Client QR Pipeline
            </h4>
          </div>
          <span className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2 py-1 text-[9px] font-bold text-blue-700 sm:text-[10px]">
            <Zap className="h-3 w-3" />
            Carry-Forward Active
          </span>
        </div>

        {/* Pipeline Cards */}
        <div className="my-2 grid grid-cols-2 items-stretch gap-2 sm:my-3 sm:grid-cols-4 sm:gap-2.5">
          {steps.map((st, idx) => {
            const Icon = st.icon;
            const isSelected = activeStep === idx;
            return (
              <button
                key={st.num}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`group relative flex flex-col justify-between rounded-xl border p-2.5 text-left transition-all sm:p-3 ${
                  isSelected
                    ? "border-blue-500 bg-white shadow-[0_10px_25px_-12px_rgba(37,99,235,0.45)] ring-2 ring-blue-100"
                    : "border-slate-200 bg-white/90 hover:border-blue-300"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br text-white shadow-xs sm:h-7 sm:w-7 ${st.color}`}
                  >
                    <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  </span>
                  <span className="font-mono text-[9px] font-bold text-slate-400">
                    #{st.num}
                  </span>
                </div>

                <div className="mt-2">
                  <p className="truncate text-[10px] font-extrabold text-slate-900 sm:text-xs">
                    {st.name}
                  </p>
                  <p className="mt-0.5 truncate text-[8.5px] text-slate-500 sm:text-[10px]">
                    {st.setting}
                  </p>
                </div>

                <div className="mt-2 flex items-center justify-between gap-1 border-t border-slate-100 pt-1.5">
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[8px] font-bold text-slate-600">
                    {st.input}→{st.output}
                  </span>
                  <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-500" />
                </div>

                {idx < steps.length - 1 && (
                  <span className="pointer-events-none absolute -right-2.5 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-600 shadow-xs sm:flex">
                    <ArrowRight className="h-2.5 w-2.5" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom Status Strip */}
        <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-[9px] sm:text-[11px]">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="truncate font-semibold text-slate-700">
              Step {steps[activeStep].num}: {steps[activeStep].name}
            </span>
          </div>
          <div className="flex items-center justify-center gap-1 text-slate-500">
            <Sparkles className="h-3 w-3 text-amber-500" />
            <span className="truncate font-medium">Auto-Advance On</span>
          </div>
          <div className="text-right font-mono font-bold text-blue-600">
            0 Re-Uploads
          </div>
        </div>
      </div>
    </div>
  );
}

export function TaskManagerMockup() {
  const [bucket, setBucket] = useState("All Buckets");
  const buckets = ["All Buckets", "Work", "Personal", "Launch"];

  const columns = [
    {
      title: "Future",
      badge: "00:01 UTC Cron",
      color: "bg-slate-100 text-slate-700",
      dot: "bg-slate-400",
      cards: [
        {
          title: "Renew Compliance PDF",
          priority: "Low",
          pColor: "bg-sky-50 text-sky-700",
          date: "Jan 08",
          files: 1,
          bucket: "Work",
        },
        {
          title: "Archive Q4 Tax Sheets",
          priority: "Medium",
          pColor: "bg-amber-50 text-amber-700",
          date: "Jan 12",
          files: 3,
          bucket: "Work",
        },
      ],
    },
    {
      title: "To Do",
      badge: "2 Tasks",
      color: "bg-blue-50 text-blue-700",
      dot: "bg-blue-500",
      cards: [
        {
          title: "Review Client Invoice",
          priority: "High",
          pColor: "bg-rose-50 text-rose-700",
          date: "Today",
          files: 2,
          bucket: "Work",
        },
        {
          title: "Update Resume Draft",
          priority: "Medium",
          pColor: "bg-amber-50 text-amber-700",
          date: "Dec 26",
          files: 1,
          bucket: "Personal",
        },
      ],
    },
    {
      title: "In Progress",
      badge: "2 Tasks",
      color: "bg-amber-50 text-amber-700",
      dot: "bg-amber-500",
      cards: [
        {
          title: "Compress Hero Banners",
          priority: "High",
          pColor: "bg-rose-50 text-rose-700",
          date: "Today",
          files: 4,
          bucket: "Launch",
        },
        {
          title: "Test Regex Rules",
          priority: "Low",
          pColor: "bg-sky-50 text-sky-700",
          date: "Dec 25",
          files: 0,
          bucket: "Launch",
        },
      ],
    },
    {
      title: "Completed",
      badge: "2 Done",
      color: "bg-emerald-50 text-emerald-700",
      dot: "bg-emerald-500",
      cards: [
        {
          title: "Share Deck via QR",
          priority: "High",
          pColor: "bg-rose-50 text-rose-700",
          date: "Done",
          files: 1,
          bucket: "Launch",
        },
        {
          title: "OCR Scanned Contract",
          priority: "Medium",
          pColor: "bg-amber-50 text-amber-700",
          date: "Done",
          files: 2,
          bucket: "Work",
        },
      ],
    },
  ];

  return (
    <div className="flex aspect-[16/10] w-full flex-col overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/50 text-slate-900">
      {/* Top Navbar */}
      <div className="flex items-center justify-between bg-[#0B69C7] px-3.5 py-2 text-white sm:px-5 sm:py-2.5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-black tracking-tight sm:text-sm">
            Tool<span className="text-sky-200">sahayata</span>
          </span>
          <span className="hidden rounded-full bg-white/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-sky-100 sm:inline-block">
            Task Board
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[9px] font-extrabold text-[#0B69C7] sm:text-[10px]">
          <Plus className="h-2.5 w-2.5" />
          New Task
        </span>
      </div>

      {/* Header & Buckets */}
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <FolderKanban className="h-3.5 w-3.5 text-blue-600 sm:h-4 sm:w-4" />
            <div className="flex flex-wrap gap-1">
              {buckets.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBucket(b)}
                  className={`rounded-full px-2 py-0.5 text-[9px] font-bold transition-colors sm:px-2.5 sm:text-[10px] ${
                    bucket === b
                      ? "bg-[#0B69C7] text-white"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300"
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
          <span className="hidden items-center gap-1 text-[9px] font-semibold text-slate-500 sm:inline-flex">
            <CalendarClock className="h-3 w-3 text-blue-500" />
            Cloudinary Attachments + Cron
          </span>
        </div>

        {/* 4 Kanban Columns */}
        <div className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5">
          {columns.map((col) => {
            const visibleCards =
              bucket === "All Buckets"
                ? col.cards
                : col.cards.filter((c) => c.bucket === bucket);

            return (
              <div
                key={col.title}
                className="flex flex-col rounded-xl border border-slate-200/80 bg-slate-100/60 p-2"
              >
                <div className="mb-2 flex items-center justify-between gap-1">
                  <span className="flex items-center gap-1.5 text-[10px] font-extrabold text-slate-800 sm:text-[11px]">
                    <span className={`h-2 w-2 rounded-full ${col.dot}`} />
                    {col.title}
                  </span>
                  <span
                    className={`hidden rounded-full px-1.5 py-0.5 text-[8px] font-bold xl:inline-block ${col.color}`}
                  >
                    {col.badge}
                  </span>
                </div>

                <div className="space-y-1.5">
                  {visibleCards.length > 0 ? (
                    visibleCards.map((card) => (
                      <div
                        key={card.title}
                        className="rounded-lg border border-slate-200/90 bg-white p-2 shadow-2xs"
                      >
                        <p className="line-clamp-2 text-[9.5px] font-bold leading-snug text-slate-800 sm:text-[10.5px]">
                          {card.title}
                        </p>
                        <div className="mt-1.5 flex items-center justify-between gap-1">
                          <span
                            className={`rounded px-1.5 py-0.5 text-[8px] font-bold ${card.pColor}`}
                          >
                            {card.priority}
                          </span>
                          <span className="flex items-center gap-1 text-[8px] font-semibold text-slate-400">
                            {card.files > 0 && (
                              <span className="inline-flex items-center gap-0.5">
                                <Paperclip className="h-2.5 w-2.5" />
                                {card.files}
                              </span>
                            )}
                            {card.date}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="rounded-lg border border-dashed border-slate-300 bg-white/50 p-2 text-center text-[8.5px] font-medium text-slate-400">
                      No tasks in {bucket}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function ToolSahayataMediaFrame({
  item,
}: {
  item: ToolSahayataImageItem;
}) {
  if (item.mockType === "workflow") {
    return <WorkflowBuilderMockup />;
  }
  if (item.mockType === "task-manager") {
    return <TaskManagerMockup />;
  }
  return (
    <div className="aspect-[16/10] w-full overflow-hidden bg-white">
      <img
        src={item.src}
        alt={item.alt}
        loading="lazy"
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}
