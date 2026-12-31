"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import styles from "@/app/platforms/hrms-portal/hrms.module.css";

export const clips = {
  onboarding: {
    name: "Onboarding",
    duration: "0:20",
    text: "HR creates Aditi Sharma's employee record and assigns a joining checklist. Aditi submits a sample document. HR can return it for correction or approve it to finish the checklist.",
  },
  leave: {
    name: "Leave request",
    duration: "0:12",
    text: "Aditi requests one day of casual leave. Mira, her manager, approves. HR sees paid leave in the register and calendar, with seven days remaining.",
  },
  attendance: {
    name: "Attendance",
    duration: "0:12",
    text: "Aditi punches in at 09:30 and out at 18:30. After a one-hour break, the daily register shows eight hours worked.",
  },
  payroll: {
    name: "Payroll",
    duration: "0:28",
    text: "HR locks June attendance and calculates payroll. A separate reviewer can approve the run or return it to draft. After approval, HR finalizes the run and issues payslips. Aditi can check her net pay and download her PDF.",
  },
};

export type Workflow = keyof typeof clips;

type WalkthroughProps = { onClose: () => void } & (
  | { clip: Workflow; onTry: (clip: Workflow) => void }
  | { clip?: never; onTry?: never }
);

export default function Walkthrough({ clip, onClose, onTry }: WalkthroughProps) {
  const title = clip ? clips[clip].name : "HRMS Portal";
  const dialog = useRef<HTMLDialogElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog ref={dialog} className={styles.film} aria-label={title + " walkthrough"} onClose={onClose}>
      <div className={styles.tourHeader}>
        <strong>{title}</strong>
        <span>{clip ? clips[clip].duration : "1:20"}</span>
        <button type="button" className={styles.iconButton} aria-label="Close video" title="Close video"
          onClick={() => dialog.current?.close()}>
          <X size={20} />
        </button>
      </div>
      {failed ? (
        <p role="alert" className="px-5 py-8">The video could not load. You can still try the workflows below.</p>
      ) : (
        <video src={"/assets/hrms/" + (clip ?? "walkthrough") + ".mp4"} width={1600} height={900} autoPlay muted playsInline controls
          aria-label={title + " demo"} aria-describedby="walkthrough-summary"
          onError={() => setFailed(true)} />
      )}
      <div className={styles.tourFooter}>
        <details className="min-w-0 flex-1">
          <summary className="cursor-pointer font-semibold">Video summary</summary>
          <div className="mt-2 space-y-2" id="walkthrough-summary">
            {(clip ? [clips[clip]] : Object.values(clips)).map(({ name, text }) => (
              <p key={name}><strong>{name}:</strong> {text}</p>
            ))}
          </div>
        </details>
        {clip ? (
          <button type="button" className="inline-flex items-center gap-2 font-semibold text-primary" onClick={() => {
            dialog.current?.close();
            onTry(clip);
          }}>
            Try workflow <ArrowRight size={16} aria-hidden="true" />
          </button>
        ) : (
          <a href="#teams" className="inline-flex items-center gap-2 font-semibold text-primary"
            onClick={() => dialog.current?.close()}>
            Try the workflows <ArrowRight size={16} aria-hidden="true" />
          </a>
        )}
      </div>
    </dialog>
  );
}
