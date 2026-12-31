"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, Copy, Mail } from "lucide-react";
import Link from "next/link";
import { demoOptions, salesEmail } from "./demoOptions";
import styles from "./demo.module.css";

const initialValues = {
  name: "", email: "", company: "", phone: "", interest: "", size: "", time: "", message: "",
};
type Values = typeof initialValues;

function validate(values: Values) {
  const errors: Partial<Record<keyof Values, string>> = {};
  if (!values.name.trim()) errors.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (!values.company.trim()) errors.company = "Enter your company name.";
  if (values.phone.trim() && (!/^\+?[\d ().-]+$/.test(values.phone.trim()) || !/^\d{7,15}$/.test(values.phone.replace(/\D/g, "")))) {
    errors.phone = "Enter a phone number with 7 to 15 digits.";
  }
  return errors;
}

function prepareDraft(values: Values) {
  const product = demoOptions.find(({ value }) => value === values.interest)?.label;
  const hrms = values.interest === "hrms-portal";
  const subject = (product || "TechSahayata") + " demo request";
  const lines = [
    "Hello TechSahayata,",
    "",
    "I'd like to arrange a demo" + (product ? " of " + product : "") + ".",
    "",
    "Name: " + values.name.trim(),
    "Work email: " + values.email.trim(),
    "Company: " + values.company.trim(),
  ];
  if (values.phone.trim()) lines.push("Phone: " + values.phone.trim());
  if (hrms && values.size) lines.push("Team size: " + values.size);
  if (hrms && values.time.trim()) lines.push("Preferred time: " + values.time.trim());
  if (values.message.trim()) lines.push("", values.message.trim());
  const body = lines.join("\n");
  return {
    subject, body,
    href: "mailto:" + salesEmail + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body.replace(/\n/g, "\r\n")),
  };
}

function Draft({ values, edit }: { values: Values; edit: () => void }) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "manual">("idle");
  const message = useRef<HTMLTextAreaElement>(null);
  const { subject, body, href } = prepareDraft(values);

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(body);
      setCopyStatus("copied");
    } catch {
      message.current?.select();
      setCopyStatus("manual");
    }
  }

  return (
    <div className={styles.panel}>
      <h2 className="text-2xl font-semibold">Review your email</h2>
      <p className="mt-2 text-[15px] leading-6 text-slate-600">
        Nothing has been sent yet. Send this draft from your email app or copy the message into your webmail.
      </p>
      <dl className={styles.recipient}>
        <dt className="text-slate-500">To</dt><dd className="break-all font-medium">{salesEmail}</dd>
        <dt className="text-slate-500">Subject</dt><dd className="font-medium">{subject}</dd>
      </dl>
      <textarea ref={message} aria-label="Email message" readOnly value={body} rows={10} />
      <div className="mt-4 flex flex-wrap gap-3">
        <a className={styles.primary} href={href}>Open email app <Mail size={17} aria-hidden="true" /></a>
        <button type="button" onClick={copyMessage} className={styles.secondary}>
          {copyStatus === "copied" ? <Check size={16} /> : <Copy size={16} />} Copy message
        </button>
      </div>
      <p role="status" className="mt-2 text-sm text-slate-600">
        {copyStatus === "copied" && "Message copied."}
        {copyStatus === "manual" && "Select Copy on your device to copy the highlighted message."}
      </p>
      <button type="button" onClick={edit} className="mt-3 flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
        <ArrowLeft size={16} aria-hidden="true" /> Edit details
      </button>
    </div>
  );
}

export default function DemoRequestForm({ initialInterest }: { initialInterest: string }) {
  const [values, setValues] = useState({ ...initialValues, interest: initialInterest });
  const [review, setReview] = useState(false);
  const [checked, setChecked] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const errors = checked ? validate(values) : {};
  const hrms = values.interest === "hrms-portal";

  function field(name: keyof Values) {
    return {
      id: name,
      value: values[name],
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
        setValues({ ...values, [name]: event.target.value }),
      "aria-invalid": Boolean(errors[name]),
      "aria-describedby": errors[name] ? name + "-error" : undefined,
    };
  }

  function error(name: keyof Values) {
    return errors[name] && <span className={styles.error} id={name + "-error"}>{errors[name]}</span>;
  }

  function showReview(open: boolean) {
    setReview(open);
    panel.current?.focus({ preventScroll: true });
    panel.current?.scrollIntoView({ block: "start" });
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setChecked(true);
    const invalid = Object.keys(validate(values))[0];
    if (invalid) {
      document.getElementById(invalid)?.focus();
      return;
    }
    showReview(true);
  }

  return (
    <div className="bg-blue-50">
      <div className={styles.layout}>
        <div>
          <Link href={initialInterest === "hrms-portal" ? "/platforms/hrms-portal" : "/platforms"}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            <ArrowLeft size={16} aria-hidden="true" /> {initialInterest === "hrms-portal" ? "HRMS Portal" : "All platforms"}
          </Link>
          <h1 className="mt-5 text-balance text-4xl font-bold leading-tight md:text-5xl">
            {hrms ? "Request an HRMS demo" : "Request a demo"}
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600">
            {hrms ? "Tell us which parts of your HR process you’d like to see, from a new hire’s first day to the monthly payroll run."
              : "Share what you’d like to explore in the live walkthrough."}
          </p>
          {hrms && <img src="/assets/hrms/dashboard.webp" width={1800} height={1128} loading="lazy"
            alt="HRMS Portal dashboard with sample employee totals and reporting lines"
            className="mt-8 hidden w-full rounded-lg border border-slate-200 shadow-sm lg:block" />}
          <a href={"mailto:" + salesEmail} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            <Mail size={16} aria-hidden="true" /> {salesEmail}
          </a>
        </div>
        <div ref={panel} tabIndex={-1} className="min-w-0 scroll-mt-6 outline-none">
          {review ? <Draft values={values} edit={() => showReview(false)} /> : (
            <form className={styles.panel} onSubmit={submit} noValidate>
              <h2 className="mb-5 text-2xl font-semibold">Demo details</h2>
              <div className={styles.fields}>
                <label className="sm:col-span-2">Product or area of interest
                  <select {...field("interest")}>
                    <option value="">Not sure yet</option>
                    {demoOptions.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                  </select>
                </label>
                <label>Full name *
                  <input {...field("name")} autoComplete="name" maxLength={80} required />
                  {error("name")}
                </label>
                <label>Work email *
                  <input {...field("email")} type="email" autoComplete="email" maxLength={254} required />
                  {error("email")}
                </label>
                <label>Company name *
                  <input {...field("company")} autoComplete="organization" maxLength={100} required />
                  {error("company")}
                </label>
                <label>Phone number
                  <input {...field("phone")} type="tel" autoComplete="tel" maxLength={25} placeholder="Optional" />
                  {error("phone")}
                </label>
                {hrms && <>
                  <label>Team size
                    <select {...field("size")}>
                      <option value="">Select a range</option>
                      {["1-50", "51-200", "201-500", "501-1,000", "1,001+"].map((range) => <option key={range}>{range}</option>)}
                    </select>
                  </label>
                  <label>Preferred demo time
                    <input {...field("time")} maxLength={80} placeholder="e.g. Tue, 3 PM IST" />
                  </label>
                </>}
                <label className="sm:col-span-2">What would you like to see?
                  <textarea {...field("message")} rows={3} maxLength={500}
                    placeholder={hrms ? "e.g. Shift planning across offices and leave approvals" : "Tell us about your goals"} />
                </label>
              </div>
              <p className="mb-4 mt-5 text-sm text-slate-600">Review your request before sending it from your email app.</p>
              <button type="submit" className={styles.primary}>Review email <ArrowRight size={17} aria-hidden="true" /></button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
