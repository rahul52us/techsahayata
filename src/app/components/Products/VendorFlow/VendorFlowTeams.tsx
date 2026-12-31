"use client";

import { VENDORFLOW_TEAMS } from "@/app/platforms/productsData";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  Check,
  Landmark,
  Settings2,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useState } from "react";
import SectionHeading from "../../common/SectionHeading";

const teamIcons: Record<string, typeof Briefcase> = {
  procurement: Briefcase,
  finance: Landmark,
  admins: Settings2,
  vendors: Users,
};

const teamPreviews: Record<
  string,
  {
    workspace: string;
    metric: string;
    metricLabel: string;
    rows: { label: string; detail: string; status: string }[];
  }
> = {
  procurement: {
    workspace: "Onboarding Pipeline",
    metric: "24",
    metricLabel: "Active Vendors",
    rows: [
      {
        label: "Acme Technologies",
        detail: "Level 1 Review",
        status: "In Review",
      },
      {
        label: "Northstar Logistics",
        detail: "Master Record",
        status: "Verified",
      },
    ],
  },
  finance: {
    workspace: "Financial Verification",
    metric: "98%",
    metricLabel: "Verified Records",
    rows: [
      {
        label: "Banking Details",
        detail: "Account Verification",
        status: "Verified",
      },
      {
        label: "GST & Tax Records",
        detail: "Document Review",
        status: "Verified",
      },
    ],
  },
  admins: {
    workspace: "Organization Controls",
    metric: "12",
    metricLabel: "Active Integrations",
    rows: [
      {
        label: "SMTP / IMAP",
        detail: "Email Ingestion",
        status: "Connected",
      },
      {
        label: "Cloud Storage",
        detail: "Storage Backend",
        status: "Active",
      },
    ],
  },
  vendors: {
    workspace: "Self-Service Portal",
    metric: "85%",
    metricLabel: "Profile Complete",
    rows: [
      {
        label: "Company & Tax Form",
        detail: "Registration Details",
        status: "Submitted",
      },
      {
        label: "Approval Status",
        detail: "Finance Review",
        status: "In Review",
      },
    ],
  },
};

export default function VendorFlowTeams() {
  const [selectedId, setSelectedId] = useState(VENDORFLOW_TEAMS[0].id);
  const reduceMotion = useReducedMotion();

  const selectedTeam =
    VENDORFLOW_TEAMS.find((team) => team.id === selectedId) ||
    VENDORFLOW_TEAMS[0];

  const SelectedIcon = teamIcons[selectedTeam.id] || Briefcase;
  const preview = teamPreviews[selectedTeam.id] || teamPreviews.procurement;

  return (
    <section
      id="teams"
      className="relative w-full scroll-mt-20 overflow-hidden bg-gradient-to-b from-[#fffdfa] via-[#f8fbff] to-[#fffdfa] px-3.5 py-10 sm:px-5 sm:py-14 md:px-6 lg:px-8 lg:py-16 xl:px-10"
    >
      {/* Subtle background accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -right-24 top-10 h-64 w-64 rounded-full bg-blue-100/50 blur-[90px]" />
        <div className="absolute -left-24 bottom-8 h-60 w-60 rounded-full border-[34px] border-amber-100/50" />
      </div>

      <div className="relative z-10 mx-auto w-full">
        {/* Section Header */}
        <div className="mx-auto mb-7 max-w-3xl sm:mb-9">
          <SectionHeading
            size="compact"
            eyebrow="Built for Every Stakeholder"
            title="One Platform. Every Team."
            highlight="Connected Operations."
            description="Select a role below to see what each team gets inside VendorFlow."
          />
        </div>

        {/* Role Selector Tabs (2x2 on mobile, 4-across on sm+) */}
        <div className="mx-auto mb-5 grid max-w-4xl grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5">
          {VENDORFLOW_TEAMS.map((team) => {
            const Icon = teamIcons[team.id] || Briefcase;
            const active = selectedId === team.id;

            return (
              <button
                key={team.id}
                type="button"
                onClick={() => setSelectedId(team.id)}
                aria-pressed={active}
                className={`relative flex items-center justify-center gap-2 rounded-2xl border px-3 py-2.5 text-left text-xs font-bold transition-all duration-200 sm:px-4 sm:py-3 ${
                  active
                    ? "border-transparent text-white shadow-[0_10px_24px_-8px_rgba(37,99,235,0.45)]"
                    : "border-slate-200/90 bg-white text-slate-600 hover:border-blue-200 hover:text-slate-900"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="vendorflowTeamTab"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 30 }
                    }
                    className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-600 to-sky-500"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4 shrink-0" />
                <span className="relative z-10 truncate">{team.role}</span>
              </button>
            );
          })}
        </div>

        {/* Clean Focused Role Card */}
        <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_18px_45px_-20px_rgba(37,99,235,0.16)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedTeam.id}
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="grid grid-cols-1 items-center gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:gap-8 lg:p-8"
            >
              {/* Left: Simple Role Summary & Key Actions */}
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  <SelectedIcon className="h-3.5 w-3.5" />
                  <span>{selectedTeam.role}</span>
                </div>

                <h3 className="mt-3 text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                  {selectedTeam.summary}
                </h3>

                <ul className="mt-4 space-y-2.5">
                  {selectedTeam.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  <span>Role-based access keeps every team focused on their steps</span>
                </div>
              </div>

              {/* Right: Clean Workspace Snapshot */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 sm:p-5">
                  {/* Snapshot Header + Key Metric */}
                  <div className="flex items-center justify-between gap-3 border-b border-slate-200/80 pb-3.5">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                        Workspace View
                      </p>
                      <h4 className="mt-0.5 text-sm font-bold text-slate-900 sm:text-base">
                        {preview.workspace}
                      </h4>
                    </div>

                    <div className="rounded-xl border border-blue-100 bg-white px-3.5 py-2 text-right shadow-xs">
                      <p className="text-lg font-extrabold leading-none text-slate-900 sm:text-xl">
                        {preview.metric}
                      </p>
                      <p className="mt-1 text-[10px] font-medium text-slate-500">
                        {preview.metricLabel}
                      </p>
                    </div>
                  </div>

                  {/* 2 Clean Sample Rows */}
                  <div className="mt-3.5 space-y-2.5">
                    {preview.rows.map((row) => {
                      const isDone = ["Verified", "Active", "Connected"].includes(
                        row.status
                      );

                      return (
                        <div
                          key={row.label}
                          className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/70 bg-white px-3.5 py-3 shadow-2xs"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-slate-800 sm:text-sm">
                              {row.label}
                            </p>
                            <p className="mt-0.5 text-[11px] text-slate-500">
                              {row.detail}
                            </p>
                          </div>

                          <span
                            className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold ${
                              isDone
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-amber-50 text-amber-700"
                            }`}
                          >
                            {row.status}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
