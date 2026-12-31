"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarCheck, FileText, LayoutDashboard, Maximize2, Play } from "lucide-react";
import styles from "@/app/platforms/hrms-portal/hrms.module.css";
import Walkthrough from "./Walkthrough";
import { Screenshot, ScreenTour } from "./ScreenTour";

const screens = [
  {
    id: "dashboard", name: "Dashboard", icon: LayoutDashboard,
    alt: "HR dashboard with employee status, profile readiness, teams and offices",
    description: "Find incomplete profiles and see how many employees are active across the company.",
  },
  {
    id: "attendance", name: "Attendance", icon: CalendarCheck,
    alt: "Daily attendance register with employee totals, leave and attendance exceptions",
    description: "Compare scheduled shifts with recorded punches and spot exceptions for HR to review.",
  },
  {
    id: "payslips", name: "Payslips", icon: FileText,
    alt: "Employee payslip history with monthly gross pay, deductions, reimbursements and net pay",
    description: "Employees can check how their net pay was calculated and download a PDF for each month.",
  },
];

export default function HrmsPreview({ demoHref }: { demoHref: string }) {
  const [selected, setSelected] = useState(0);
  const [viewer, setViewer] = useState<"video" | "screens" | null>(null);

  return (
    <>
      <div className={styles.intro}>
        <h1 id="hrms-title">HRMS <span>Portal</span></h1>
        <p>From employee onboarding to payroll, all in one place.</p>
        <div className={styles.actions}>
          <Link href={demoHref} prefetch={false}>Request a demo <ArrowRight size={18} aria-hidden="true" /></Link>
          <button type="button" onClick={() => setViewer("video")} aria-haspopup="dialog">
            <Play size={16} fill="currentColor" aria-hidden="true" /> Watch demo
          </button>
        </div>
      </div>

      <div className={styles.preview} id="preview">
        <div className={styles.toolbar}>
          <div className={styles.tabs} role="group" aria-label="Choose a product screen">
            {screens.map(({ name, id, icon: Icon }, index) => (
              <button type="button" key={id} aria-pressed={index === selected} onClick={() => setSelected(index)}>
                <Icon size={16} aria-hidden="true" />{name}
              </button>
            ))}
          </div>
          <button type="button" className={styles.iconButton} aria-label="Expand preview" title="Expand preview"
            aria-haspopup="dialog" onClick={() => setViewer("screens")}>
            <Maximize2 size={17} />
          </button>
        </div>
        <Screenshot screen={screens[selected]} priority />
      </div>

      {viewer === "video" && <Walkthrough onClose={() => setViewer(null)} />}
      {viewer === "screens" && <ScreenTour screens={screens} startIndex={selected} onClose={() => setViewer(null)} />}
    </>
  );
}
