"use client";

import { ArrowLeft, ArrowRight, ArrowUp } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "preview", label: "Preview" },
  { id: "modules", label: "Modules" },
  { id: "teams", label: "Workflows" },
  { id: "benefits", label: "Benefits" },
  { id: "faq", label: "FAQs" },
];

export default function HrmsNav({ demoHref }: { demoHref: string }) {
  const [current, setCurrent] = useState("overview");

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id));
    const update = () => {
      const line = Math.max(88, window.innerHeight * 0.25);
      const visible = targets.filter((target) => target && target.getBoundingClientRect().top <= line);
      setCurrent(visible.at(-1)?.id ?? "overview");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav aria-label="HRMS Portal sections" className="sticky top-0 z-50 border-y border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-2 py-2 text-sm font-semibold md:px-4 lg:px-10">
        <Link href="/platforms" aria-label="All platforms" title="All platforms" className="hidden items-center gap-2 hover:text-primary sm:flex">
          <ArrowLeft size={16} aria-hidden="true" /> All products
        </Link>
        <div className="flex w-full justify-between sm:w-auto sm:gap-1">
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={current === id ? "location" : undefined}
              title={id === "overview" ? label : undefined}
              className="inline-flex min-h-10 items-center justify-center rounded-full px-1 text-[13px] text-slate-600 hover:text-primary aria-[current]:bg-blue-50 aria-[current]:text-primary max-[420px]:px-0.5 max-[420px]:text-xs sm:px-2 sm:text-sm lg:px-3">
              {id === "overview" && <ArrowUp size={17} className="min-[420px]:hidden" aria-hidden="true" />}
              <span className={id === "overview" ? "max-[420px]:sr-only" : undefined}>{label}</span>
            </a>
          ))}
        </div>
        <Link href={demoHref} prefetch={false} className="hidden items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-white hover:bg-primary-hover md:flex">
          Request a demo <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </nav>
  );
}
